import { useState, useEffect, useRef, useCallback } from "react";
import { API_BASE, getToken } from "../utils/apiClient";

export interface CollabCursor {
  userId: string;
  username: string;
  x: number;
  y: number;
  color: string;
}

const CURSOR_COLORS = [
  "#6366f1",
  "#06b6d4",
  "#10b981",
  "#f59e0b",
  "#f43f5e",
  "#a855f7",
  "#ec4899",
  "#84cc16",
];

function pickColor(): string {
  return CURSOR_COLORS[Math.floor(Math.random() * CURSOR_COLORS.length)];
}

export function useCollaboration(projectId: string | null) {
  const [cursors, setCursors] = useState<CollabCursor[]>([]);
  const [peerCount, setPeerCount] = useState(0);
  const [isConnected, setIsConnected] = useState(false);
  const [lockedElements, setLockedElements] = useState<
    Record<string, { userId: string; username: string }>
  >({});

  const wsRef = useRef<WebSocket | null>(null);
  const myColorRef = useRef(pickColor());
  const onElementUpdateRef = useRef<
    ((id: string, updates: Record<string, unknown>) => void) | null
  >(null);
  const onCommentEventRef = useRef<((data: any) => void) | null>(null);

  useEffect(() => {
    if (!projectId) return;

    let cancelled = false;
    let reconnectTimer: ReturnType<typeof setTimeout> | null = null;

    const connect = () => {
      if (cancelled) return;
      const wsBase = API_BASE
        ? API_BASE.replace(/^http/, "ws")
        : `${window.location.protocol === "https:" ? "wss:" : "ws:"}//${window.location.host}`;
      const token = getToken();
      const url = `${wsBase}/api/collab/${encodeURIComponent(projectId)}${token ? `?token=${encodeURIComponent(token)}` : ""}`;

      let ws: WebSocket;
      try {
        ws = new WebSocket(url);
      } catch {
        // WebSocket constructor can throw if URL is invalid or in a restricted env
        return;
      }
      wsRef.current = ws;

      ws.onopen = () => setIsConnected(true);
      // onerror fires when the connection fails (server offline) — we suppress
      // the default uncaught error since onclose will fire immediately after.
      ws.onerror = () => {
        /* intentionally silent */
      };
      ws.onclose = () => {
        setIsConnected(false);
        setCursors([]);
        setLockedElements({});
        setPeerCount(0);
        if (!cancelled) {
          reconnectTimer = setTimeout(connect, 4000);
        }
      };

      ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        switch (data.type) {
          case "COLLAB_JOINED":
            setPeerCount(data.userCount ?? 0);
            if (Array.isArray(data.activeLocks)) {
              const map: Record<string, { userId: string; username: string }> = {};
              for (const l of data.activeLocks) {
                if (l?.elementId) map[l.elementId] = { userId: l.userId, username: l.username };
              }
              setLockedElements(map);
            }
            break;
          case "COLLAB_PEER_JOINED":
            setPeerCount(data.userCount ?? 0);
            break;
          case "COLLAB_ELEMENT_LOCKED":
            if (data.elementId) {
              setLockedElements((prev) => ({
                ...prev,
                [data.elementId]: { userId: data.userId, username: data.username ?? "Peer" },
              }));
            }
            break;
          case "COLLAB_ELEMENT_UNLOCKED":
            if (data.elementId) {
              setLockedElements((prev) => {
                const next = { ...prev };
                delete next[data.elementId];
                return next;
              });
            }
            break;
          case "COLLAB_PEER_LEFT":
            setPeerCount(data.userCount ?? 0);
            setCursors((prev) => prev.filter((c) => c.userId !== data.userId));
            break;
          case "CURSOR_MOVE":
            if (data.userId) {
              setCursors((prev) => {
                const filtered = prev.filter((c) => c.userId !== data.userId);
                return [
                  ...filtered,
                  {
                    userId: data.userId,
                    username: data.username ?? "Guest",
                    x: data.x ?? 0,
                    y: data.y ?? 0,
                    color: data.color ?? "#6366f1",
                  },
                ];
              });
            }
            break;
          case "CURSOR_LEAVE":
            if (data.userId)
              setCursors((prev) =>
                prev.filter((c) => c.userId !== data.userId),
              );
            break;
          case "ELEMENT_UPDATE":
            onElementUpdateRef.current?.(data.elementId, data.updates);
            break;
          case "COLLAB_COMMENT_ADDED":
          case "COLLAB_COMMENT_RESOLVED":
          case "COLLAB_COMMENT_DELETED":
            onCommentEventRef.current?.(data);
            break;
        }
      } catch {
        /* ignore malformed messages */
      }
    };
    };

    connect();

    return () => {
      cancelled = true;
      if (reconnectTimer) clearTimeout(reconnectTimer);
      wsRef.current?.close();
      wsRef.current = null;
      setIsConnected(false);
      setCursors([]);
      setLockedElements({});
      setPeerCount(0);
    };
  }, [projectId]);

  const send = useCallback((payload: unknown) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(payload));
    }
  }, []);

  const sendCursor = useCallback(
    (x: number, y: number) => {
      send({
        type: "CURSOR_MOVE",
        x,
        y,
        color: myColorRef.current,
      });
    },
    [send],
  );

  const sendCursorLeave = useCallback(() => {
    send({ type: "CURSOR_LEAVE" });
  }, [send]);

  const sendElementUpdate = useCallback(
    (elementId: string, updates: Record<string, unknown>) => {
      send({ type: "ELEMENT_UPDATE", elementId, updates });
    },
    [send],
  );

  const onElementUpdate = useCallback(
    (cb: (id: string, updates: Record<string, unknown>) => void) => {
      onElementUpdateRef.current = cb;
    },
    [],
  );

  const sendCommentEvent = useCallback(
    (payload: Record<string, unknown>) => {
      send(payload);
    },
    [send],
  );

  const onCommentEvent = useCallback((cb: ((data: any) => void) | null) => {
    onCommentEventRef.current = cb;
  }, []);

  const lockElement = useCallback(
    (elementId: string) => {
      send({ type: "COLLAB_LOCK_ELEMENT", elementId });
    },
    [send],
  );

  const unlockElement = useCallback(
    (elementId: string) => {
      send({ type: "COLLAB_UNLOCK_ELEMENT", elementId });
    },
    [send],
  );

  return {
    cursors,
    peerCount,
    isConnected,
    lockedElements,
    myColor: myColorRef.current,
    sendCursor,
    sendCursorLeave,
    sendElementUpdate,
    onElementUpdate,
    sendCommentEvent,
    onCommentEvent,
    lockElement,
    unlockElement,
  };
}
