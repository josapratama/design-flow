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

  const wsRef = useRef<WebSocket | null>(null);
  const myColorRef = useRef(pickColor());
  const onElementUpdateRef = useRef<
    ((id: string, updates: Record<string, unknown>) => void) | null
  >(null);

  useEffect(() => {
    if (!projectId) return;

    const wsBase = API_BASE.replace(/^http/, "ws");
    const token = getToken();
    const url = `${wsBase}/api/collab/${projectId}${token ? `?token=${token}` : ""}`;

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
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        switch (data.type) {
          case "COLLAB_JOINED":
          case "COLLAB_PEER_JOINED":
            setPeerCount(data.userCount ?? 0);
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
        }
      } catch {
        /* ignore malformed messages */
      }
    };

    return () => {
      wsRef.current?.close();
      wsRef.current = null;
      setIsConnected(false);
      setCursors([]);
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

  return {
    cursors,
    peerCount,
    isConnected,
    myColor: myColorRef.current,
    sendCursor,
    sendCursorLeave,
    sendElementUpdate,
    onElementUpdate,
  };
}
