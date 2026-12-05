import React, { useState, useEffect } from "react";
import { X, MessageSquare, CheckCircle2, Trash2, Send, Users } from "lucide-react";
import {
  CollabComment,
  loadCollabComments,
  saveCollabComments,
  createCollabComment,
} from "../utils/collabComments";
import {
  fetchProjectComments,
  createProjectCommentApi,
  resolveProjectCommentApi,
  deleteProjectCommentApi,
} from "../utils/apiClient";
import { useTranslation } from "../i18n/PolyglotContext";

interface CollabCommentsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  projectId: string;
  activeSlideId: string;
  selectedElementId?: string;
  peerCount?: number;
  isConnected?: boolean;
  sendCommentEvent?: (payload: Record<string, unknown>) => void;
  onCommentEvent?: (cb: ((data: any) => void) | null) => void;
}

export const CollabCommentsDrawer: React.FC<CollabCommentsDrawerProps> = ({
  isOpen,
  onClose,
  projectId,
  activeSlideId,
  selectedElementId,
  peerCount = 0,
  isConnected = false,
  sendCommentEvent,
  onCommentEvent,
}) => {
  const { t } = useTranslation();
  const [comments, setComments] = useState<CollabComment[]>(() =>
    loadCollabComments(projectId),
  );
  const [author, setAuthor] = useState("Reviewer");
  const [text, setText] = useState("");
  const [showResolved, setShowResolved] = useState(false);

  useEffect(() => {
    setComments(loadCollabComments(projectId));
    if (!isOpen) return;
    fetchProjectComments(projectId)
      .then((remote) => {
        if (Array.isArray(remote) && remote.length > 0) {
          setComments(remote);
          saveCollabComments(projectId, remote);
        }
      })
      .catch(() => {});
  }, [projectId, isOpen]);

  useEffect(() => {
    if (!onCommentEvent) return;
    onCommentEvent((data: any) => {
      if (!data) return;
      if (data.type === "COLLAB_COMMENT_ADDED" && data.comment) {
        setComments((prev) => {
          if (prev.some((c) => c.id === data.comment.id)) return prev;
          const next = [data.comment, ...prev];
          saveCollabComments(projectId, next);
          return next;
        });
      } else if (data.type === "COLLAB_COMMENT_RESOLVED" && data.commentId) {
        setComments((prev) => {
          const next = prev.map((c) =>
            c.id === data.commentId ? { ...c, resolved: Boolean(data.resolved) } : c,
          );
          saveCollabComments(projectId, next);
          return next;
        });
      } else if (data.type === "COLLAB_COMMENT_DELETED" && data.commentId) {
        setComments((prev) => {
          const next = prev.filter((c) => c.id !== data.commentId);
          saveCollabComments(projectId, next);
          return next;
        });
      }
    });
    return () => onCommentEvent(null);
  }, [onCommentEvent, projectId]);

  if (!isOpen) return null;

  const slideComments = comments.filter(
    (c) => c.slideId === activeSlideId && (showResolved || !c.resolved),
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    const newComment = createCollabComment({
      slideId: activeSlideId,
      elementId: selectedElementId,
      author,
      text,
    });
    const next = [newComment, ...comments];
    setComments(next);
    saveCollabComments(projectId, next);
    sendCommentEvent?.({ type: "COLLAB_COMMENT_ADDED", comment: newComment });
    createProjectCommentApi(projectId, newComment).catch(() => {});
    setText("");
  };

  const toggleResolve = (id: string) => {
    let nextResolved = false;
    const next = comments.map((c) => {
      if (c.id === id) {
        nextResolved = !c.resolved;
        return { ...c, resolved: nextResolved };
      }
      return c;
    });
    setComments(next);
    saveCollabComments(projectId, next);
    sendCommentEvent?.({
      type: "COLLAB_COMMENT_RESOLVED",
      commentId: id,
      resolved: nextResolved,
    });
    resolveProjectCommentApi(projectId, id, nextResolved).catch(() => {});
  };

  const removeComment = (id: string) => {
    const next = comments.filter((c) => c.id !== id);
    setComments(next);
    saveCollabComments(projectId, next);
    sendCommentEvent?.({ type: "COLLAB_COMMENT_DELETED", commentId: id });
    deleteProjectCommentApi(projectId, id).catch(() => {});
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col">
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-cyan-400" />
          <div>
            <h3 className="text-sm font-bold text-slate-100">{t("comments.title")}</h3>
            <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
              <Users className="w-3 h-3" />
              <span>
                {isConnected ? `${peerCount} peer` : t("comments.localMode")}
              </span>
            </div>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <form onSubmit={handleAdd} className="p-4 border-b border-slate-800 space-y-2.5">
        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Nama reviewer"
          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 outline-none focus:border-cyan-500"
        />
        <div className="flex gap-2">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={
              selectedElementId
                ? "Komentar untuk elemen terpilih..."
                : "Tambah catatan review untuk slide ini..."
            }
            className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 outline-none focus:border-cyan-500"
          />
          <button
            type="submit"
            disabled={!text.trim()}
            className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-white text-xs font-bold flex items-center gap-1"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
        <label className="flex items-center gap-1.5 text-[11px] text-slate-400 cursor-pointer">
          <input
            type="checkbox"
            checked={showResolved}
            onChange={(e) => setShowResolved(e.target.checked)}
          />
          <span>Tampilkan komentar yang sudah selesai</span>
        </label>
      </form>

      <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
        {slideComments.length === 0 ? (
          <p className="text-xs text-slate-500 text-center py-8">
            Belum ada komentar pada slide ini.
          </p>
        ) : (
          slideComments.map((c) => (
            <div
              key={c.id}
              className={`p-3 rounded-xl border ${c.resolved
                ? "bg-slate-950/50 border-slate-800/60 opacity-60"
                : "bg-slate-950 border-slate-800"
                }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-slate-200">{c.author}</span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => toggleResolve(c.id)}
                    title={c.resolved ? "Buka kembali" : "Tandai selesai"}
                    className={`p-1 rounded ${c.resolved
                      ? "text-emerald-400"
                      : "text-slate-500 hover:text-emerald-400"
                      }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeComment(c.id)}
                    className="p-1 rounded text-slate-500 hover:text-rose-400"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{c.text}</p>
              {c.elementId && (
                <span className="inline-block mt-1.5 text-[10px] font-mono px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                  Elemen: {c.elementId.slice(0, 10)}
                </span>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
