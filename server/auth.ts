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
