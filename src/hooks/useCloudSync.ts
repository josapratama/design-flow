import { useState, useCallback, useEffect } from "react";
import {
  isLoggedIn,
  loginOrRegister,
  loginWithAuthHubSso,
  listProjects,
  listTrashProjects,
  restoreProject,
  permanentDeleteProject,
  emptyTrash,
  createProject,
  updateProject,
  getProject,
  getSharedProject,
  deleteProject,
  verifySession,
  logout,
  getUsername,
  CloudProject,
  ProjectListParams,
} from "../utils/apiClient";
import type { DesignProject } from "../types";

export interface CloudSyncState {
  isLoggedIn: boolean;
  username: string | null;
  projects: CloudProject[];
  trashProjects: CloudProject[];
  isLoading: boolean;
  error: string | null;
}

function errMsg(err: any): string {
  return err?.message ?? String(err);
}

export function useCloudSync() {
  const [username, setUsername] = useState<string | null>(getUsername);
  const [projects, setProjects] = useState<CloudProject[]>([]);
  const [trashProjects, setTrashProjects] = useState<CloudProject[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // On mount — consume AuthHub SSO token if redirected back, or revalidate saved token.
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const code = params.get("code");
      const ssoToken = params.get("sso_token") || params.get("authhub_token");
      if (code || ssoToken) {
        params.delete("code");
        params.delete("state");
        params.delete("sso_token");
        params.delete("authhub_token");
        const cleanSearch = params.toString();
        const cleanUrl = `${window.location.pathname}${cleanSearch ? `?${cleanSearch}` : ""}${window.location.hash}`;
        window.history.replaceState({}, "", cleanUrl);
        loginWithAuthHubSso(code || ssoToken!, Boolean(code))
          .then((user) => {
            setUsername(user.username);
            refreshProjects(true).catch(() => {});
          })
          .catch((err) => setError(errMsg(err)));
        return;
      }
    }
    if (!isLoggedIn()) return;
    verifySession()
      .then((user) => {
        if (user) {
          setUsername(user.username);
          refreshProjects(true).catch(() => {});
        } else {
          setUsername(null);
        }
      })
      .catch(() => {
        setUsername(null);
      });
  }, []);

  const refreshProjects = useCallback(
    async (silent = false, params?: ProjectListParams) => {
      if (!isLoggedIn()) return;
      if (!silent) {
        setIsLoading(true);
        setError(null);
      }
      try {
        const data = await listProjects(params);
        setProjects(data.projects ?? []);
      } catch (err: any) {
        if (!silent) {
          setError(errMsg(err));
        }
      } finally {
        if (!silent) setIsLoading(false);
      }
    },
    [],
  );

  const refreshTrash = useCallback(async () => {
    if (!isLoggedIn()) return;
    try {
      const data = await listTrashProjects();
      setTrashProjects(data.projects ?? []);
    } catch (err: any) {
      setError(errMsg(err));
    }
  }, []);

  const login = useCallback(
    async (name: string, password?: string) => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await loginOrRegister(name, password);
        setUsername(data.username);
        await refreshProjects();
        return data;
      } catch (err: any) {
        setError(errMsg(err));
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [refreshProjects],
  );

  const signOut = useCallback(() => {
    logout();
    setUsername(null);
    setProjects([]);
    setTrashProjects([]);
  }, []);

  const saveToCloud = useCallback(
    async (
      project: DesignProject,
      options?: { sharePassword?: string; shareExpiresAt?: number; thumbnailUrl?: string },
    ) => {
      setIsLoading(true);
      setError(null);
      try {
        const payload: any = { ...project };
        if (options?.sharePassword) payload.share_password = options.sharePassword;
        if (options?.shareExpiresAt) payload.share_expires_at = options.shareExpiresAt;
        if (options?.thumbnailUrl) payload.thumbnail_url = options.thumbnailUrl;

        const result = await createProject(payload);
        await refreshProjects();
        return result;
      } catch (err: any) {
        setError(errMsg(err));
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [refreshProjects],
  );

  const syncToCloud = useCallback(
    async (cloudProjectId: string, project: DesignProject, options?: { sharePassword?: string; shareExpiresAt?: number }) => {
      setError(null);
      try {
        const payload: any = { ...project };
        if (options?.sharePassword !== undefined) payload.share_password = options.sharePassword;
        if (options?.shareExpiresAt !== undefined) payload.share_expires_at = options.shareExpiresAt;

        await updateProject(cloudProjectId, payload);
        await refreshProjects(true);
      } catch (err: any) {
        setError(errMsg(err));
        throw err;
      }
    },
    [refreshProjects],
  );

  const loadFromCloud = useCallback(
    async (id: string): Promise<DesignProject> => {
      setIsLoading(true);
      setError(null);
      try {
        return (await getProject(id)) as DesignProject;
      } catch (err: any) {
        setError(errMsg(err));
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [],
  );

  const loadShared = useCallback(
    async (shareId: string, password?: string): Promise<DesignProject> => {
      setIsLoading(true);
      setError(null);
      try {
        return (await getSharedProject(shareId, password)) as DesignProject;
      } catch (err: any) {
        setError(errMsg(err));
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [],
  );

  const removeProject = useCallback(
    async (id: string) => {
      await deleteProject(id);
      await refreshProjects();
      await refreshTrash();
    },
    [refreshProjects, refreshTrash],
  );

  const restoreFromTrash = useCallback(
    async (id: string) => {
      await restoreProject(id);
      await refreshProjects();
      await refreshTrash();
    },
    [refreshProjects, refreshTrash],
  );

  const permanentlyRemove = useCallback(
    async (id: string) => {
      await permanentDeleteProject(id);
      await refreshTrash();
    },
    [refreshTrash],
  );

  const emptyAllTrash = useCallback(async () => {
    await emptyTrash();
    await refreshTrash();
  }, [refreshTrash]);

  return {
    isLoggedIn: Boolean(username),
    username,
    projects,
    trashProjects,
    isLoading,
    error,
    login,
    signOut,
    refreshProjects,
    refreshTrash,
    saveToCloud,
    syncToCloud,
    loadFromCloud,
    loadShared,
    removeProject,
    restoreFromTrash,
    permanentlyRemove,
    emptyAllTrash,
  };
}
