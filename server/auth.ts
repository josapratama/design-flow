import { db, genId } from "./db";

export interface AuthUser {
  userId: string;
  username: string;
}

export function registerUser(username: string): {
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
  if (existing) {
    // Return existing credentials so the user can seamlessly resume
    return {
      token: existing.token,
      userId: existing.id,
      username: existing.username,
    };
  }
  const userId = genId("user");
  const token = genId("tok");
  db.prepare("INSERT INTO users (id, username, token) VALUES (?, ?, ?)").run(
    userId,
    clean,
    token,
  );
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
