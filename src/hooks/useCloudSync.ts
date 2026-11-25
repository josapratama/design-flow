import { useState, useCallback, useEffect } from "react";
import {
  isLoggedIn,
  loginOrRegister,
  listProjects,
  createProject,
  updateProject,
  getProject,
  getSharedProject,
  deleteProject,
  verifySession,
  logout,
  getUsername,
  CloudProject,
} from "../utils/apiClient";
import type { DesignProject } from "../types";

export interface CloudSyncState {
  isLoggedIn: boolean;
  username: string | null;
  projects: CloudProject[];
  isLoading: boolean;
  error: string | null;
}

/** Converts raw fetch errors (ERR_CONNECTION_REFUSED etc.) to friendly Indonesian messages. */
/** Extracts a readable string from an error — apiClient already normalises network errors. */
function errMsg(err: any): string {
  return err?.message ?? String(err);
}

export function useCloudSync() {
  const [username, setUsername] = useState<string | null>(getUsername);
  const [projects, setProjects] = useState<CloudProject[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // On mount — revalidate the saved token silently.
  // If the server is offline, we simply clear the stale token without
  // surfacing an error to the user (network errors are expected when the
  // backend is not running).
  useEffect(() => {
    if (!isLoggedIn()) return;
    verifySession()
      .then((user) => {
        if (user) {
          setUsername(user.username);
          refreshProjects(true).catch(() => {
            /* silent — server may be offline */
          });
        } else {
          setUsername(null);
        }
      })
      .catch(() => {
        // Server offline or token invalid — stay logged-out silently
        setUsername(null);
      });
  }, []);

  const refreshProjects = useCallback(async (silent = false) => {
    if (!isLoggedIn()) return;
    if (!silent) {
      setIsLoading(true);
      setError(null);
    }
    try {
      const data = await listProjects();
      setProjects(data.projects ?? []);
    } catch (err: any) {
      if (!silent) {
        setError(errMsg(err));
      }
    } finally {
      if (!silent) setIsLoading(false);
    }
  }, []);

  const login = useCallback(
    async (name: string) => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await loginOrRegister(name);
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
  }, []);

  const saveToCloud = useCallback(
    async (project: DesignProject) => {
      setIsLoading(true);
      setError(null);
      try {
        const result = await createProject(project);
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
    async (cloudProjectId: string, project: DesignProject) => {
      setError(null);
      try {
        await updateProject(cloudProjectId, project);
      } catch (err: any) {
        setError(errMsg(err));
        throw err;
      }
    },
    [],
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
    async (shareId: string): Promise<DesignProject> => {
      setIsLoading(true);
      setError(null);
      try {
        return (await getSharedProject(shareId)) as DesignProject;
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
    },
    [refreshProjects],
  );

  return {
    isLoggedIn: Boolean(username),
    username,
    projects,
    isLoading,
    error,
    login,
    signOut,
    refreshProjects,
    saveToCloud,
    syncToCloud,
    loadFromCloud,
    loadShared,
    removeProject,
  };
}
