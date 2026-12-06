import { db, genId } from "./db";

export interface AuthUser {
  userId: string;
  username: string;
}

export function registerUser(
  username: string,
  password?: string,
): {
  token: string;
  userId: string;
  username: string;
} {
  if (!username || typeof username !== "string" || username.trim().length < 2) {
    throw new Error("Nama pengguna minimal 2 karakter.");
  }
  if (password !== undefined && password !== "" && password.length < 4) {
    throw new Error("Kata sandi minimal 4 karakter.");
  }
  const clean = username.trim().slice(0, 32);
  const existing = db
    .prepare("SELECT * FROM users WHERE username = ?")
    .get(clean) as any;

  const now = Math.floor(Date.now() / 1000);

  if (existing) {
    // If account has password protection, verify password
    if (existing.password_hash) {
      if (!password) {
        throw new Error("Kata sandi diperlukan untuk akun ini.");
      }
      const isValid = Bun.password.verifySync(password, existing.password_hash);
      if (!isValid) {
        throw new Error("Kata sandi salah. Silakan periksa kembali.");
      }
    } else if (password && password.length >= 4) {
      // Upgrade existing passwordless account with a new password hash
      const hash = Bun.password.hashSync(password);
      db.prepare("UPDATE users SET password_hash = ? WHERE id = ?").run(hash, existing.id);
    }

    db.prepare("UPDATE users SET last_login_at = ? WHERE id = ?").run(now, existing.id);

    return {
      token: existing.token,
      userId: existing.id,
      username: existing.username,
    };
  }

  const userId = genId("user");
  const token = genId("tok");
  const passwordHash = password && password.length >= 4 ? Bun.password.hashSync(password) : null;

  db.prepare(
    "INSERT INTO users (id, username, token, password_hash, last_login_at) VALUES (?, ?, ?, ?, ?)",
  ).run(userId, clean, token, passwordHash, now);

  return { token, userId, username: clean };
}

export function verifyToken(token: string | null): AuthUser | null {
  if (!token) return null;
  const user = db
    .prepare("SELECT id, username FROM users WHERE token = ?")
    .get(token) as any;
  if (!user) return null;
  return { userId: user.id, username: user.username };
}

export function getUserIdFromToken(token: string | null): string | null {
  return verifyToken(token)?.userId ?? null;
}

const AUTH_HUB_URL = process.env.AUTH_HUB_URL || "https://auth.josapratama.com";
const AUTH_CLIENT_ID =
  process.env.AUTH_HUB_CLIENT_ID || "ah_client_designflow_2026";
const AUTH_CLIENT_SECRET =
  process.env.AUTH_HUB_CLIENT_SECRET || "ah_secret_designflow_1a2b3c4d5e6f7a8b9c0d";

/**
 * Verify an AuthHub SSO bearer token or exchange an OAuth2 authorization_code
 * and provision/link a local user record.
 */
export async function loginWithAuthHub(
  ssoToken?: string,
  code?: string,
): Promise<{
  token: string;
  userId: string;
  username: string;
  provider: "authhub";
}> {
  if (!ssoToken && !code) {
    throw new Error("Kode atau token AuthHub tidak valid.");
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  let res: Response;
  try {
    if (code) {
      res = await fetch(`${AUTH_HUB_URL}/api/v1/auth/token`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          code,
          clientId: AUTH_CLIENT_ID,
          clientSecret: AUTH_CLIENT_SECRET,
          grantType: "authorization_code",
        }),
      });
    } else {
      res = await fetch(`${AUTH_HUB_URL}/api/v1/auth/verify`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${ssoToken}`,
        },
        signal: controller.signal,
        body: JSON.stringify({ token: ssoToken }),
      });
    }
  } finally {
    clearTimeout(timer);
  }

  if (!res.ok) {
    throw new Error("Verifikasi AuthHub gagal atau token kedaluwarsa.");
  }

  const profile = (await res.json()) as {
    user?: { username?: string; email?: string; name?: string };
    username?: string;
    email?: string;
    name?: string;
  };
  const rawName =
    profile.user?.username ||
    profile.username ||
    profile.user?.email?.split("@")[0] ||
    profile.email?.split("@")[0] ||
    profile.user?.name ||
    profile.name;

  if (!rawName) {
    throw new Error("Profil pengguna AuthHub tidak lengkap.");
  }

  const clean = String(rawName).trim().slice(0, 32);
  const now = Math.floor(Date.now() / 1000);
  const existing = db
    .prepare("SELECT * FROM users WHERE username = ?")
    .get(clean) as any;

  if (existing) {
    db.prepare("UPDATE users SET last_login_at = ? WHERE id = ?").run(now, existing.id);
    return {
      token: existing.token,
      userId: existing.id,
      username: existing.username,
      provider: "authhub",
    };
  }

  const userId = genId("user");
  const token = genId("tok");
  db.prepare(
    "INSERT INTO users (id, username, token, password_hash, last_login_at) VALUES (?, ?, ?, ?, ?)",
  ).run(userId, clean, token, null, now);

  return { token, userId, username: clean, provider: "authhub" };
}
