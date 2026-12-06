/**
 * DesignFlow Backend API Client
 * Connects to the backend at VITE_API_URL (default: http://localhost:4000).
 */

export const API_BASE: string =
  (typeof import.meta !== "undefined" &&
    (import.meta as any).env?.VITE_API_URL) ||
  (typeof window !== "undefined" &&
  window.location.hostname !== "localhost" &&
  window.location.hostname !== "127.0.0.1"
    ? ""
    : "http://localhost:4000");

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
  } catch { }
}
function storedDel(key: string) {
  try {
    localStorage.removeItem(key);
  } catch { }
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
  const controller = options.signal ? null : new AbortController();
  const timer = controller ? setTimeout(() => controller.abort(), 15000) : null;
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      signal: options.signal ?? controller?.signal,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers ?? {}),
      },
    });
    if (!res.ok) {
      const text = await res.text().catch(() => res.statusText);
      let message = text;
      try {
        const parsed = JSON.parse(text) as { error?: string; message?: string };
        if (parsed?.error) message = parsed.error;
        else if (parsed?.message) message = parsed.message;
      } catch {}
      throw new Error(message || `API ${res.status}`);
    }
    return res.json();
  } finally {
    if (timer) clearTimeout(timer);
  }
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
  password?: string,
): Promise<{ token: string; userId: string; username: string }> {
  try {
    const data = await api<{ token: string; userId: string; username: string }>(
      "/api/auth/register",
      { method: "POST", body: JSON.stringify({ username, password }) },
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

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CloudProject {
  id: string;
  title: string;
  thumbnail_url?: string | null;
  share_id?: string;
  shareId?: string;
  has_password?: boolean | number;
  share_expires_at?: number | null;
  created_at?: number;
  updated_at?: number;
  deleted_at?: number;
}

export interface ProjectListParams {
  q?: string;
  sort?: "updated_desc" | "updated_asc" | "created_desc" | "created_asc" | "title_asc" | "title_desc";
  page?: number;
  limit?: number;
}

export async function listProjects(params?: ProjectListParams): Promise<{
  projects: CloudProject[];
  pagination?: PaginationMeta;
}> {
  try {
    const query = new URLSearchParams();
    if (params?.q) query.set("q", params.q);
    if (params?.sort) query.set("sort", params.sort);
    if (params?.page) query.set("page", String(params.page));
    if (params?.limit) query.set("limit", String(params.limit));

    const qs = query.toString();
    return await api(`/api/projects${qs ? `?${qs}` : ""}`);
  } catch (e) {
    throw normNetworkError(e);
  }
}

export async function createProject(
  project: unknown,
): Promise<{ id: string; shareId: string; title: string; thumbnailUrl?: string; versionId?: string }> {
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
): Promise<{ ok: boolean; id: string; title: string }> {
  try {
    return await api(`/api/projects/${id}`, {
      method: "PUT",
      body: JSON.stringify(project),
    });
  } catch (e) {
    throw normNetworkError(e);
  }
}

export async function patchProjectElement(
  projectId: string,
  elementId: string,
  patch: Record<string, any>,
): Promise<{ ok: boolean; elementId: string; patch: Record<string, any> }> {
  try {
    return await api(`/api/projects/${projectId}/element/${elementId}`, {
      method: "PATCH",
      body: JSON.stringify({ patch }),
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

export async function listTrashProjects(): Promise<{ projects: CloudProject[] }> {
  try {
    return await api("/api/projects/trash");
  } catch (e) {
    throw normNetworkError(e);
  }
}

export async function restoreProject(id: string): Promise<void> {
  try {
    await api(`/api/projects/${id}/restore`, { method: "POST" });
  } catch (e) {
    throw normNetworkError(e);
  }
}

export async function permanentDeleteProject(id: string): Promise<void> {
  try {
    await api(`/api/projects/${id}/permanent`, { method: "DELETE" });
  } catch (e) {
    throw normNetworkError(e);
  }
}

export async function emptyTrash(): Promise<void> {
  try {
    await api("/api/projects/trash/empty", { method: "POST" });
  } catch (e) {
    throw normNetworkError(e);
  }
}

// ── Portable Project Bundle (.dflow) ─────────────────────────────────────────

export interface ProjectBundleData {
  version: string;
  exportedAt: number;
  project: any;
  assets: Record<string, string>;
}

export async function exportProjectBundle(projectId: string): Promise<ProjectBundleData> {
  try {
    return await api(`/api/projects/${projectId}/bundle`);
  } catch (e) {
    throw normNetworkError(e);
  }
}

export async function importProjectBundle(
  bundleData: { project: any; assets?: Record<string, string> },
): Promise<{ ok: boolean; id: string; shareId: string; title: string; assetsImported: number }> {
  try {
    return await api("/api/projects/import-bundle", {
      method: "POST",
      body: JSON.stringify(bundleData),
    });
  } catch (e) {
    throw normNetworkError(e);
  }
}

// ── Project Versioning (History & Rollback) ──────────────────────────────────

export interface ProjectVersionItem {
  id: string;
  version_num: number;
  title: string;
  created_at: number;
  size?: number;
}

export async function listProjectVersions(
  projectId: string,
): Promise<{ versions: ProjectVersionItem[] }> {
  try {
    return await api(`/api/projects/${projectId}/versions`);
  } catch (e) {
    throw normNetworkError(e);
  }
}

export async function createProjectVersion(
  projectId: string,
  title?: string,
  data?: unknown,
): Promise<{ ok: boolean; version: ProjectVersionItem }> {
  try {
    return await api(`/api/projects/${projectId}/versions`, {
      method: "POST",
      body: JSON.stringify({ title, data }),
    });
  } catch (e) {
    throw normNetworkError(e);
  }
}

export async function getProjectVersion(
  projectId: string,
  versionId: string,
): Promise<{ id: string; version_num: number; title: string; created_at: number; data: unknown }> {
  try {
    return await api(`/api/projects/${projectId}/versions/${versionId}`);
  } catch (e) {
    throw normNetworkError(e);
  }
}

export async function restoreProjectVersion(
  projectId: string,
  versionId: string,
): Promise<{ ok: boolean; message: string; newVersionId?: string }> {
  try {
    return await api(`/api/projects/${projectId}/versions/${versionId}/restore`, {
      method: "POST",
    });
  } catch (e) {
    throw normNetworkError(e);
  }
}

// ── Activity Logs (Audit Trail) ──────────────────────────────────────────────

export interface ProjectActivityItem {
  id: string;
  project_id: string;
  user_id: string;
  username: string;
  action: string;
  details: string | null;
  created_at: number;
}

export async function listProjectActivities(
  projectId: string,
): Promise<{ activities: ProjectActivityItem[] }> {
  try {
    return await api(`/api/projects/${projectId}/activities`);
  } catch (e) {
    throw normNetworkError(e);
  }
}

// ── Media Upload ─────────────────────────────────────────────────────────────

export async function uploadMediaFile(
  file: File | Blob,
  filename?: string,
): Promise<{ ok: boolean; url: string; filename: string; size: number }> {
  try {
    const token = getToken();
    const formData = new FormData();
    formData.append("file", file, filename || (file instanceof File ? file.name : "upload.png"));

    const res = await fetch(`${API_BASE}/api/upload`, {
      method: "POST",
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: formData,
    });

    if (!res.ok) {
      const text = await res.text().catch(() => res.statusText);
      throw new Error(`Upload gagal (${res.status}): ${text}`);
    }

    const data = await res.json();
    return {
      ...data,
      url: data.url.startsWith("http") ? data.url : `${API_BASE}${data.url}`,
    };
  } catch (err) {
    throw normNetworkError(err);
  }
}

export async function getUploadStorageStats(
  adminSecret?: string,
): Promise<{ ok: boolean; stats: any }> {
  try {
    const headers: Record<string, string> = {};
    if (adminSecret) headers["X-Admin-Secret"] = adminSecret;
    return await api("/api/admin/uploads/stats", { headers });
  } catch (e) {
    throw normNetworkError(e);
  }
}

export async function cleanupOrphanUploadsApi(
  dryRun = false,
  adminSecret?: string,
): Promise<{ ok: boolean; dryRun: boolean; deletedFiles: string[]; freedBytes: number; remainingFiles: number }> {
  try {
    const headers: Record<string, string> = {};
    if (adminSecret) headers["X-Admin-Secret"] = adminSecret;
    return await api("/api/admin/uploads/cleanup", {
      method: "POST",
      headers,
      body: JSON.stringify({ dryRun }),
    });
  } catch (e) {
    throw normNetworkError(e);
  }
}

// ── Shared Projects & Password Protection ────────────────────────────────────

export async function getSharedProject(shareId: string, password?: string): Promise<unknown> {
  try {
    const headers: Record<string, string> = {};
    if (password) {
      headers["X-Share-Password"] = password;
    }
    return await api(`/api/shared/${shareId}`, { headers });
  } catch (e) {
    throw normNetworkError(e);
  }
}

export async function unlockSharedProject(
  shareId: string,
  password: string,
): Promise<{ ok: boolean; project: unknown }> {
  try {
    return await api(`/api/shared/${shareId}/unlock`, {
      method: "POST",
      body: JSON.stringify({ password }),
    });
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
  created_at?: number;
}

export interface TemplateListParams {
  q?: string;
  category?: string;
  page?: number;
  limit?: number;
}

export async function listTemplates(params?: TemplateListParams): Promise<{
  templates: MarketplaceTemplate[];
  pagination?: PaginationMeta;
}> {
  try {
    const query = new URLSearchParams();
    if (params?.q) query.set("q", params.q);
    if (params?.category) query.set("category", params.category);
    if (params?.page) query.set("page", String(params.page));
    if (params?.limit) query.set("limit", String(params.limit));

    const qs = query.toString();
    return await api(`/api/templates${qs ? `?${qs}` : ""}`);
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

// ── Database Backup & Administration ──────────────────────────────────────────

export interface DatabaseBackupItem {
  filename: string;
  size: number;
  createdAt: number;
}

export async function triggerDatabaseBackup(
  adminSecret?: string,
): Promise<{ ok: boolean; backup: DatabaseBackupItem }> {
  try {
    const headers: Record<string, string> = {};
    if (adminSecret) headers["X-Admin-Secret"] = adminSecret;
    return await api("/api/admin/backup", { method: "POST", headers });
  } catch (e) {
    throw normNetworkError(e);
  }
}

export async function listDatabaseBackups(
  adminSecret?: string,
): Promise<{ ok: boolean; backups: DatabaseBackupItem[] }> {
  try {
    const headers: Record<string, string> = {};
    if (adminSecret) headers["X-Admin-Secret"] = adminSecret;
    return await api("/api/admin/backups", { headers });
  } catch (e) {
    throw normNetworkError(e);
  }
}

export async function deleteDatabaseBackup(
  filename: string,
  adminSecret?: string,
): Promise<{ ok: boolean; message: string }> {
  try {
    const headers: Record<string, string> = {};
    if (adminSecret) headers["X-Admin-Secret"] = adminSecret;
    return await api(`/api/admin/backups/${filename}`, { method: "DELETE", headers });
  } catch (e) {
    throw normNetworkError(e);
  }
}

export async function pruneDatabaseBackups(
  params?: { retentionDays?: number; minKeep?: number },
  adminSecret?: string,
): Promise<{ ok: boolean; deletedCount: number; remainingCount: number }> {
  try {
    const headers: Record<string, string> = {};
    if (adminSecret) headers["X-Admin-Secret"] = adminSecret;
    return await api("/api/admin/backups/prune", {
      method: "POST",
      headers,
      body: JSON.stringify(params ?? {}),
    });
  } catch (e) {
    throw normNetworkError(e);
  }
}

export interface DatabaseDetailedStatus {
  engine: "postgresql" | "sqlite";
  isPostgresActive: boolean;
  latencyMs: number;
  stats: {
    userCount: number;
    projectCount: number;
    trashCount: number;
    templateCount: number;
    versionCount: number;
    activityCount: number;
    engine: string;
  };
}

export async function getDatabaseDetailedStatus(): Promise<DatabaseDetailedStatus> {
  try {
    return await api("/api/admin/db/status");
  } catch (e) {
    throw normNetworkError(e);
  }
}

export async function duplicateProject(id: string): Promise<{ ok: boolean; id: string; title: string; share_id: string }> {
  try {
    return await api(`/api/projects/${id}/duplicate`, { method: "POST" });
  } catch (e) {
    throw normNetworkError(e);
  }
}

// ── TikTok Automator AI Bridge ────────────────────────────────────────────────

export interface AutomatorStatus {
  online: boolean;
  url: string;
  message?: string;
  voices?: { id: string; name: string; code: string }[];
  config?: any;
}

export async function getAutomatorStatus(): Promise<AutomatorStatus> {
  try {
    return await api("/api/automator/status");
  } catch {
    return {
      online: false,
      url: "http://localhost:5050",
      message: "Server TikTok Automator tidak terjangkau.",
      voices: [
        { id: "gadis", name: "Gadis (Wanita Natural ID)", code: "id-ID-GadisNeural" },
        { id: "ardi", name: "Ardi (Pria Tegas ID)", code: "id-ID-ArdiNeural" },
      ],
    };
  }
}

export async function getAutomatorBackgrounds(): Promise<{ backgrounds: { id: string; name: string; category?: string }[] }> {
  try {
    return await api("/api/automator/backgrounds");
  } catch {
    return {
      backgrounds: [
        { id: "gameplay", name: "Gameplay Dinamis (GTA/Subway/Minecraft)" },
        { id: "subway_surfers", name: "Subway Surfers Loop" },
        { id: "minecraft", name: "Minecraft Parkour" },
        { id: "tech", name: "Cyber Tech Grid" },
        { id: "nature", name: "Nature 4K Drone" },
      ],
    };
  }
}

export async function generateAutomatorVideo(params: {
  projectId?: string;
  topic?: string;
  custom_script?: string;
  voice?: string;
  aspect_ratio?: "9:16" | "16:9" | "1:1";
  background?: string;
  bgm_track?: string;
  watermark?: string;
  headline_banner_text?: string;
  enable_waveform?: boolean;
  voice_eq?: string;
  subtitle_style?: string;
}): Promise<{
  ok: boolean;
  video_url: string;
  srt_url?: string;
  audio_url?: string;
  cover_url?: string;
  srt_filename?: string;
  audio_filename?: string;
  video_path?: string;
  caption?: string;
  hashtags?: string;
  captions_all?: Record<string, string>;
  duration?: number;
  filename?: string;
}> {
  try {
    return await api("/api/automator/generate", {
      method: "POST",
      body: JSON.stringify(params),
    });
  } catch (e) {
    throw normNetworkError(e);
  }
}

export async function polishAutomatorScript(params: {
  script: string;
  niche?: string;
  language?: string;
}): Promise<{
  success: boolean;
  hook: string;
  body: string;
  outro: string;
  full_text: string;
}> {
  try {
    return await api("/api/automator/polish-script", {
      method: "POST",
      body: JSON.stringify(params),
    });
  } catch (e) {
    throw normNetworkError(e);
  }
}

export interface HookScoreResult {
  success: boolean;
  score: number;
  grade: string;
  analysis: string[];
  improved_hooks: { type: string; text: string }[];
}

export async function scoreAutomatorHook(params: {
  hook: string;
  niche?: string;
  language?: string;
}): Promise<HookScoreResult> {
  try {
    return await api("/api/automator/hook-score", {
      method: "POST",
      body: JSON.stringify(params),
    });
  } catch (e) {
    throw normNetworkError(e);
  }
}

/** Fetch a short audition clip (audio/mpeg) for the chosen narrator voice. */
export async function previewAutomatorVoice(params: {
  voice: string;
  text?: string;
}): Promise<Blob> {
  const token = getToken();
  try {
    const res = await fetch(`${API_BASE}/api/automator/preview-voice`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(params),
    });
    if (!res.ok) {
      const text = await res.text().catch(() => res.statusText);
      throw new Error(`API ${res.status}: ${text}`);
    }
    return await res.blob();
  } catch (e) {
    throw normNetworkError(e);
  }
}

export interface AutomatorStreamEvent {
  step?: number;
  percent?: number;
  status?: string;
  detail?: string;
  complete?: boolean;
  error?: string;
  video?: {
    video_url: string;
    srt_url?: string;
    audio_url?: string;
    cover_url?: string;
    srt_filename?: string;
    audio_filename?: string;
    filename?: string;
    caption?: string;
    duration?: number;
  };
}

/**
 * Render a video via SSE so the UI can show live progress.
 * Resolves with the final `video` payload; rejects on `error` events, network
 * failures, or when `signal` aborts (which also cancels the render upstream).
 */
export async function streamAutomatorVideo(
  params: Record<string, unknown>,
  onEvent: (evt: AutomatorStreamEvent) => void,
  signal?: AbortSignal,
): Promise<NonNullable<AutomatorStreamEvent["video"]>> {
  const token = getToken();
  let res: Response;
  try {
    res = await fetch(`${API_BASE}/api/automator/generate-stream`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(params),
      signal,
    });
  } catch (e) {
    if ((e as any)?.name === "AbortError") throw e;
    throw normNetworkError(e);
  }

  if (!res.ok || !res.body) {
    const text = await res.text().catch(() => res.statusText);
    let message = text;
    try {
      message = JSON.parse(text).error || text;
    } catch { }
    throw new Error(message);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let finalVideo: AutomatorStreamEvent["video"] | null = null;

  const handleChunk = (raw: string) => {
    const line = raw.trim();
    if (!line.startsWith("data:")) return;
    let evt: AutomatorStreamEvent;
    try {
      evt = JSON.parse(line.slice(5).trim());
    } catch {
      return;
    }
    if (evt.error) throw new Error(evt.error);
    onEvent(evt);
    if (evt.complete && evt.video) finalVideo = evt.video;
  };

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true }).replace(/\r\n/g, "\n");
    let idx: number;
    while ((idx = buffer.indexOf("\n\n")) !== -1) {
      const evt = buffer.slice(0, idx);
      buffer = buffer.slice(idx + 2);
      handleChunk(evt);
    }
  }
  if (buffer.trim()) handleChunk(buffer);

  if (!finalVideo) {
    throw new Error("Render berakhir tanpa menghasilkan video. Coba lagi.");
  }
  return finalVideo;
}

export async function queueAutomatorSeries(params: {
  topics: string[];
  niche?: string;
  target_duration?: string;
}): Promise<{
  ok: boolean;
  message?: string;
  count?: number;
}> {
  try {
    return await api("/api/automator/generate-series", {
      method: "POST",
      body: JSON.stringify(params),
    });
  } catch (e) {
    throw normNetworkError(e);
  }
}

export interface AutomatorSchedulerConfig {
  enabled: boolean;
  is_worker_running: boolean;
  next_trigger_text?: string | null;
  next_trigger_minutes?: number;
  next_trigger_hours?: number;
  schedule_times?: string[];
  niche?: string;
  offline?: boolean;
}

export interface AutomatorVideoItem {
  id: string;
  title: string;
  url: string;
  coverUrl?: string;
  duration?: number;
  sizeMb?: number;
  createdAt?: string;
  caption?: string;
  hashtags?: string;
  status?: "draft" | "uploaded" | "viral";
  tiktokUrl?: string;
  viewsCount?: number;
}

export async function getAutomatorScheduler(): Promise<AutomatorSchedulerConfig> {
  try {
    return await api("/api/automator/scheduler");
  } catch {
    return {
      enabled: false,
      is_worker_running: false,
      next_trigger_text: null,
      next_trigger_minutes: 0,
      offline: true,
    };
  }
}

export async function triggerAutomatorSchedulerNow(): Promise<{ success: boolean; message?: string }> {
  try {
    return await api("/api/automator/scheduler/trigger-now", {
      method: "POST",
    });
  } catch (e) {
    throw normNetworkError(e);
  }
}

export async function reburnAutomatorSubtitles(
  filename: string,
  options: {
    subtitle_style?: string;
    subtitle_position?: string;
    font_name?: string;
    font_size?: number;
    watermark?: string;
    headline_banner_text?: string;
    enable_progress_bar?: boolean;
    progress_bar_color?: string;
  },
): Promise<{ success: boolean; video_url: string; filename?: string; message?: string }> {
  try {
    return await api(`/api/automator/videos/${encodeURIComponent(filename)}/reburn`, {
      method: "POST",
      body: JSON.stringify(options),
    });
  } catch (e) {
    throw normNetworkError(e);
  }
}

export async function updateAutomatorVideoStatus(
  filename: string,
  params: {
    status: "draft" | "uploaded" | "viral";
    tiktok_url?: string;
    views_count?: number;
  },
): Promise<{ success: boolean; status: string; message?: string }> {
  try {
    return await api(`/api/automator/videos/${encodeURIComponent(filename)}/status`, {
      method: "POST",
      body: JSON.stringify(params),
    });
  } catch (e) {
    throw normNetworkError(e);
  }
}

export async function getAutomatorBgm(): Promise<{ tracks: { id: string; name: string }[] }> {
  try {
    return await api("/api/automator/bgm");
  } catch {
    return {
      tracks: [
        { id: "lofi_chill.mp3", name: "Lofi Hip Hop Chill" },
        { id: "cinematic_epic.mp3", name: "Cinematic Motivational" },
        { id: "upbeat_vibes.mp3", name: "Upbeat Modern Pop" },
        { id: "ambient_focus.mp3", name: "Ambient Piano Focus" },
        { id: "none", name: "Mute (Tanpa Musik)" },
      ],
    };
  }
}

export function getAutomatorDownloadAllZipUrl(): string {
  return `${API_BASE}/api/automator/videos/download-all.zip`;
}

export async function getAutomatorVideos(): Promise<{ videos: AutomatorVideoItem[] }> {
  try {
    return await api("/api/automator/videos");
  } catch {
    return { videos: [] };
  }
}

export async function deleteAutomatorVideo(filename: string): Promise<{ success: boolean; message?: string }> {
  try {
    return await api(`/api/automator/videos/${encodeURIComponent(filename)}`, {
      method: "DELETE",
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

export const AUTH_HUB_URL: string =
  (typeof import.meta !== "undefined" &&
    (import.meta as any).env?.VITE_AUTH_HUB_URL) ||
  "https://auth.josapratama.com";

export async function loginWithAuthHubSso(
  ssoTokenOrCode: string,
  isCode = false,
): Promise<{
  token: string;
  userId: string;
  username: string;
}> {
  const res = await api<{ token: string; userId: string; username: string }>(
    "/api/auth/sso",
    {
      method: "POST",
      body: JSON.stringify(isCode ? { code: ssoTokenOrCode } : { ssoToken: ssoTokenOrCode }),
    },
  );
  setToken(res.token);
  setUsername(res.username);
  return res;
}

export async function fetchProjectComments(projectId: string): Promise<any[]> {
  const res = await api<{ comments: any[] }>(
    `/api/comments/${encodeURIComponent(projectId)}`,
  );
  return res.comments ?? [];
}

export async function createProjectCommentApi(
  projectId: string,
  comment: any,
): Promise<void> {
  await api(`/api/comments/${encodeURIComponent(projectId)}`, {
    method: "POST",
    body: JSON.stringify(comment),
  });
}

export async function resolveProjectCommentApi(
  projectId: string,
  commentId: string,
  resolved: boolean,
): Promise<void> {
  await api(`/api/comments/${encodeURIComponent(projectId)}`, {
    method: "PATCH",
    body: JSON.stringify({ commentId, resolved }),
  });
}

export async function replyProjectCommentApi(
  projectId: string,
  commentId: string,
  reply: { id: string; author: string; text: string; createdAt: number },
): Promise<void> {
  await api(`/api/comments/${encodeURIComponent(projectId)}`, {
    method: "PATCH",
    body: JSON.stringify({ commentId, reply }),
  });
}

export async function deleteProjectCommentApi(
  projectId: string,
  commentId: string,
): Promise<void> {
  await api(
    `/api/comments/${encodeURIComponent(projectId)}?commentId=${encodeURIComponent(commentId)}`,
    { method: "DELETE" },
  );
}

export async function fetchUserBrandKitsApi(): Promise<any[] | null> {
  const res = await api<{ kits: any[] | null }>("/api/brand-kits");
  return res.kits ?? null;
}

export async function saveUserBrandKitsApi(kits: any[]): Promise<void> {
  await api("/api/brand-kits", {
    method: "PUT",
    body: JSON.stringify({ kits }),
  });
}
