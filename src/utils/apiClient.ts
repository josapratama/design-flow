/**
 * DesignFlow Backend API Client
 * Connects to the backend at VITE_API_URL (default: http://localhost:4000).
 */

export const API_BASE: string =
  (typeof import.meta !== "undefined" &&
    (import.meta as any).env?.VITE_API_URL) ||
  "http://localhost:4000";

// ── Storage helpers ──────────────────────────────────────────────────────────

function storedGet(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function storedSet(key: string, val: string) {
  try {
    localStorage.setItem(key, val);
  } catch {}
}
function storedDel(key: string) {
  try {
    localStorage.removeItem(key);
  } catch {}
}

export function getToken(): string | null {
  return storedGet("designflow_auth_token");
}
export function setToken(t: string) {
  storedSet("designflow_auth_token", t);
}
export function getUsername(): string | null {
  return storedGet("designflow_username");
}
export function setUsername(u: string) {
  storedSet("designflow_username", u);
}

// ── Generic fetch wrapper ────────────────────────────────────────────────────

async function api<T = unknown>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const token = getToken();
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers ?? {}),
    },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => res.statusText);
    throw new Error(`API ${res.status}: ${text}`);
  }
  return res.json();
}

// ── Auth ─────────────────────────────────────────────────────────────────────

/**
 * Converts raw browser network errors ("Failed to fetch", ERR_CONNECTION_REFUSED)
 * into a human-readable Indonesian message so the UI never shows a bare
 * "Failed to fetch" string to the user.
 */
export function normNetworkError(err: unknown): Error {
  const msg = err instanceof Error ? err.message : String(err);
  if (
    msg === "Failed to fetch" ||
    msg.includes("ERR_CONNECTION_REFUSED") ||
    msg.includes("NetworkError") ||
    msg.includes("ECONNREFUSED") ||
    msg.includes("network")
  ) {
    return new Error(
      "Server backend tidak dapat dihubungi. " +
        "Jalankan `bun run server` untuk mengaktifkan Cloud Sync.",
    );
  }
  return err instanceof Error ? err : new Error(msg);
}

export async function loginOrRegister(
  username: string,
): Promise<{ token: string; userId: string; username: string }> {
  try {
    const data = await api<{ token: string; userId: string; username: string }>(
      "/api/auth/register",
      { method: "POST", body: JSON.stringify({ username }) },
    );
    setToken(data.token);
    setUsername(data.username);
    return data;
  } catch (err) {
    throw normNetworkError(err);
  }
}

export function isLoggedIn(): boolean {
  return Boolean(getToken());
}

export function logout() {
  storedDel("designflow_auth_token");
  storedDel("designflow_username");
}

export async function verifySession(): Promise<{
  userId: string;
  username: string;
} | null> {
  try {
    return await api("/api/auth/verify");
  } catch {
    logout();
    return null;
  }
}

// ── Projects ─────────────────────────────────────────────────────────────────

export interface CloudProject {
  id: string;
  title: string;
  share_id?: string;
  shareId?: string;
  created_at?: number;
  updated_at?: number;
}

export async function listProjects(): Promise<{ projects: CloudProject[] }> {
  try {
    return await api("/api/projects");
  } catch (e) {
    throw normNetworkError(e);
  }
}

export async function createProject(
  project: unknown,
): Promise<{ id: string; shareId: string; title: string }> {
  try {
    return await api("/api/projects", {
      method: "POST",
      body: JSON.stringify(project),
    });
  } catch (e) {
    throw normNetworkError(e);
  }
}

export async function getProject(id: string): Promise<unknown> {
  try {
    return await api(`/api/projects/${id}`);
  } catch (e) {
    throw normNetworkError(e);
  }
}

export async function updateProject(
  id: string,
  project: unknown,
): Promise<void> {
  try {
    await api(`/api/projects/${id}`, {
      method: "PUT",
      body: JSON.stringify(project),
    });
  } catch (e) {
    throw normNetworkError(e);
  }
}

export async function deleteProject(id: string): Promise<void> {
  try {
    await api(`/api/projects/${id}`, { method: "DELETE" });
  } catch (e) {
    throw normNetworkError(e);
  }
}

export async function getSharedProject(shareId: string): Promise<unknown> {
  try {
    return await api(`/api/shared/${shareId}`);
  } catch (e) {
    throw normNetworkError(e);
  }
}

// ── Templates marketplace ─────────────────────────────────────────────────────

export interface MarketplaceTemplate {
  id: string;
  name: string;
  category: string;
  description?: string;
  downloads?: number;
}

export async function listTemplates(): Promise<{
  templates: MarketplaceTemplate[];
}> {
  try {
    return await api("/api/templates");
  } catch (e) {
    throw normNetworkError(e);
  }
}

export async function getTemplate(id: string): Promise<unknown> {
  try {
    return await api(`/api/templates/${id}`);
  } catch (e) {
    throw normNetworkError(e);
  }
}

export async function uploadTemplate(
  template: unknown,
): Promise<{ id: string; name: string }> {
  try {
    return await api("/api/templates", {
      method: "POST",
      body: JSON.stringify(template),
    });
  } catch (e) {
    throw normNetworkError(e);
  }
}

// ── Helpers ───────────────────────────────────────────────────────────────────

export function getShareUrl(shareId: string): string {
  const origin =
    typeof window !== "undefined"
      ? window.location.origin
      : "http://localhost:5173";
  return `${origin}/?shareId=${shareId}`;
}
