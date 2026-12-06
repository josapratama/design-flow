import React, { useState, useEffect, useRef } from "react";
import { X, MessageSquare, CheckCircle2, Trash2, Send, Users, Reply, MapPin, Copy, Check, Download } from "lucide-react";
import {
  CollabComment,
  loadCollabComments,
  saveCollabComments,
  createCollabComment,
  createCollabReply,
} from "../utils/collabComments";
import {
  fetchProjectComments,
  createProjectCommentApi,
  resolveProjectCommentApi,
  replyProjectCommentApi,
  deleteProjectCommentApi,
} from "../utils/apiClient";
import { useTranslation } from "../i18n/PolyglotContext";

interface CollabCommentsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  projectId: string;
  activeSlideId: string;
  selectedElementId?: string;
  defaultPosition?: { x: number; y: number };
  onSelectElement?: (elementId: string) => void;
  onCommentsChange?: () => void;
  peerCount?: number;
  isConnected?: boolean;
  sendCommentEvent?: (payload: Record<string, unknown>) => void;
  onCommentEvent?: (cb: ((data: any) => void) | null) => void;
  isPickingPin?: boolean;
  onTogglePickPin?: () => void;
  pickedPinPos?: { x: number; y: number } | null;
  onClearPickedPin?: () => void;
  focusedCommentId?: string | null;
}

export const CollabCommentsDrawer: React.FC<CollabCommentsDrawerProps> = ({
  isOpen,
  onClose,
  projectId,
  activeSlideId,
  selectedElementId,
  defaultPosition,
  onSelectElement,
  onCommentsChange,
  peerCount = 0,
  isConnected = false,
  sendCommentEvent,
  onCommentEvent,
  isPickingPin = false,
  onTogglePickPin,
  pickedPinPos = null,
  onClearPickedPin,
  focusedCommentId = null,
}) => {
  const { t } = useTranslation();
  const [comments, setComments] = useState<CollabComment[]>(() =>
    loadCollabComments(projectId),
  );
  const [author, setAuthor] = useState(() => {
    try {
      return localStorage.getItem("designflow_username")?.trim() || "Reviewer";
    } catch {
      return "Reviewer";
    }
  });
  const [text, setText] = useState("");
  const [showResolved, setShowResolved] = useState(false);
  const [scopeAllSlides, setScopeAllSlides] = useState(false);
  const [onlySelectedElement, setOnlySelectedElement] = useState(false);
  const [authorFilter, setAuthorFilter] = useState<string>("all");
  const [copiedChecklist, setCopiedChecklist] = useState(false);
  const [replyingToId, setReplyingToId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const commentRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (!isOpen || !focusedCommentId) return;
    const el = commentRefs.current[focusedCommentId];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [isOpen, focusedCommentId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    setComments(loadCollabComments(projectId));
    if (!isOpen) return;
    fetchProjectComments(projectId)
      .then((remote) => {
        if (Array.isArray(remote)) {
          setComments(remote);
          saveCollabComments(projectId, remote);
          onCommentsChange?.();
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
        onCommentsChange?.();
      } else if (data.type === "COLLAB_COMMENT_RESOLVED" && data.commentId) {
        setComments((prev) => {
          const next = prev.map((c) =>
            c.id === data.commentId ? { ...c, resolved: Boolean(data.resolved) } : c,
          );
          saveCollabComments(projectId, next);
          return next;
        });
        onCommentsChange?.();
      } else if (data.type === "COLLAB_COMMENT_DELETED" && data.commentId) {
        setComments((prev) => {
          const next = prev.filter((c) => c.id !== data.commentId);
          saveCollabComments(projectId, next);
          return next;
        });
        onCommentsChange?.();
      } else if (data.type === "COLLAB_COMMENT_REPLIED" && data.commentId && data.reply) {
        setComments((prev) => {
          const next = prev.map((c) => {
            if (c.id !== data.commentId) return c;
            const existing = c.replies ?? [];
            if (existing.some((r) => r.id === data.reply.id)) return c;
            return { ...c, replies: [...existing, data.reply] };
          });
          saveCollabComments(projectId, next);
          return next;
        });
      }
    });
    return () => onCommentEvent(null);
  }, [onCommentEvent, projectId]);

  if (!isOpen) return null;

  const slideAuthors = Array.from(
    new Set(
      comments
        .filter((c) => scopeAllSlides || c.slideId === activeSlideId)
        .map((c) => c.author)
        .filter(Boolean),
    ),
  );
  const totalUnresolvedAcrossDeck = comments.filter((c) => !c.resolved).length;

  const slideComments = comments.filter(
    (c) =>
      (scopeAllSlides || c.slideId === activeSlideId) &&
      (showResolved || !c.resolved) &&
      (authorFilter === "all" || c.author === authorFilter) &&
      (!onlySelectedElement || !selectedElementId || c.elementId === selectedElementId),
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    const fallbackIdx = slideComments.length;
    const pinX = pickedPinPos?.x ?? defaultPosition?.x ?? 90 + (fallbackIdx % 5) * 38;
    const pinY = pickedPinPos?.y ?? defaultPosition?.y ?? 90 + (fallbackIdx % 4) * 38;
    const newComment = createCollabComment({
      slideId: activeSlideId,
      elementId: selectedElementId,
      x: pinX,
      y: pinY,
      author,
      text,
    });
    const next = [newComment, ...comments];
    setComments(next);
    saveCollabComments(projectId, next);
    onCommentsChange?.();
    sendCommentEvent?.({ type: "COLLAB_COMMENT_ADDED", comment: newComment });
    createProjectCommentApi(projectId, newComment).catch(() => {});
    setText("");
    onClearPickedPin?.();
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
    onCommentsChange?.();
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
    onCommentsChange?.();
    sendCommentEvent?.({ type: "COLLAB_COMMENT_DELETED", commentId: id });
    deleteProjectCommentApi(projectId, id).catch(() => {});
  };

  const handleAddReply = (commentId: string) => {
    if (!replyText.trim()) return;
    const reply = createCollabReply(author, replyText);
    const next = comments.map((c) =>
      c.id === commentId ? { ...c, replies: [...(c.replies ?? []), reply] } : c,
    );
    setComments(next);
    saveCollabComments(projectId, next);
    sendCommentEvent?.({
      type: "COLLAB_COMMENT_REPLIED",
      commentId,
      reply,
    });
    replyProjectCommentApi(projectId, commentId, reply).catch(() => {});
    setReplyText("");
    setReplyingToId(null);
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
              {totalUnresolvedAcrossDeck > 0 && (
                <span className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 font-semibold">
                  {totalUnresolvedAcrossDeck} terbuka di deck
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {slideComments.length > 0 && (
            <>
              <button
                type="button"
                onClick={async () => {
                  const lines = slideComments.map(
                    (c) =>
                      `- [${c.resolved ? "x" : " "}] @${c.author} (${c.x}, ${c.y}): ${c.text}`,
                  );
                  const md = `# Review Checklist\n\n${lines.join("\n")}\n`;
                  try {
                    await navigator.clipboard.writeText(md);
                    setCopiedChecklist(true);
                    setTimeout(() => setCopiedChecklist(false), 1800);
                  } catch {}
                }}
                title="Salin checklist komentar sebagai Markdown"
                className="px-2 py-1 text-[11px] font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg inline-flex items-center gap-1 transition-colors"
              >
                {copiedChecklist ? (
                  <Check className="w-3 h-3 text-emerald-400" />
                ) : (
                  <Copy className="w-3 h-3" />
                )}
                <span>{copiedChecklist ? "Disalin" : "MD"}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const lines = slideComments.map((c) => {
                    const header = `- [${c.resolved ? "x" : " "}] **@${c.author}** (Slide: \`${c.slideId}\`, Pin: ${c.x}, ${c.y}): ${c.text}`;
                    const replies = (c.replies ?? []).map(
                      (r) => `  - ↳ **@${r.author}**: ${r.text}`,
                    );
                    return [header, ...replies].join("\n");
                  });
                  const md = `# Laporan Komentar Review\n\nTanggal: ${new Date().toLocaleString("id-ID")}\nTotal ditampilkan: ${slideComments.length}\n\n${lines.join("\n")}\n`;
                  const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement("a");
                  a.href = url;
                  a.download = `review-comments-${projectId || "deck"}.md`;
                  a.click();
                  URL.revokeObjectURL(url);
                }}
                title="Unduh laporan komentar (.md)"
                className="p-1.5 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
              </button>
            </>
          )}
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <form onSubmit={handleAdd} className="p-4 border-b border-slate-800 space-y-2.5">
        <input
          type="text"
          value={author}
          onChange={(e) => {
            const val = e.target.value;
            setAuthor(val);
            try {
              if (val.trim()) localStorage.setItem("designflow_username", val.trim());
            } catch {}
          }}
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
        {onTogglePickPin && (
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onTogglePickPin}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors ${
                isPickingPin
                  ? "bg-amber-500/20 border-amber-500/50 text-amber-300"
                  : pickedPinPos
                    ? "bg-cyan-500/15 border-cyan-500/40 text-cyan-300"
                    : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700"
              }`}
            >
              <MapPin className="w-3 h-3" />
              <span>
                {isPickingPin
                  ? "Klik area kanvas untuk pin..."
                  : pickedPinPos
                    ? `Pin di (${pickedPinPos.x}, ${pickedPinPos.y})`
                    : "Taruh Pin di Kanvas"}
              </span>
            </button>
            {pickedPinPos && onClearPickedPin && (
              <button
                type="button"
                onClick={onClearPickedPin}
                className="text-[11px] text-slate-400 hover:text-slate-200 underline"
              >
                Reset pin
              </button>
            )}
          </div>
        )}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
          <label className="flex items-center gap-1.5 text-[11px] text-slate-400 cursor-pointer">
            <input
              type="checkbox"
              checked={showResolved}
              onChange={(e) => setShowResolved(e.target.checked)}
            />
            <span>Tampilkan komentar selesai</span>
          </label>
          <label className="flex items-center gap-1.5 text-[11px] text-cyan-300 cursor-pointer">
            <input
              type="checkbox"
              checked={scopeAllSlides}
              onChange={(e) => setScopeAllSlides(e.target.checked)}
            />
            <span>Semua slide</span>
          </label>
        </div>
        {selectedElementId && (
          <label className="flex items-center gap-1.5 text-[11px] text-indigo-300 cursor-pointer">
            <input
              type="checkbox"
              checked={onlySelectedElement}
              onChange={(e) => setOnlySelectedElement(e.target.checked)}
            />
            <span>Hanya elemen terpilih ({selectedElementId.slice(0, 8)})</span>
          </label>
        )}
        {slideAuthors.length > 1 && (
          <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
            <button
              type="button"
              onClick={() => setAuthorFilter("all")}
              className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border transition-colors ${
                authorFilter === "all"
                  ? "bg-cyan-500/20 border-cyan-500/40 text-cyan-300"
                  : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
              }`}
            >
              Semua
            </button>
            {slideAuthors.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setAuthorFilter(a)}
                className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border transition-colors ${
                  authorFilter === a
                    ? "bg-cyan-500/20 border-cyan-500/40 text-cyan-300"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                }`}
              >
                @{a}
              </button>
            ))}
          </div>
        )}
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
              ref={(el) => {
                commentRefs.current[c.id] = el;
              }}
              className={`p-3 rounded-xl border transition-all ${
                focusedCommentId === c.id
                  ? "bg-cyan-950/30 border-cyan-400 ring-1 ring-cyan-400/50"
                  : c.resolved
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
                <button
                  type="button"
                  onClick={() => onSelectElement?.(c.elementId!)}
                  title="Klik untuk pilih elemen ini di slide"
                  className="inline-block mt-1.5 text-[10px] font-mono px-1.5 py-0.5 rounded bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 border border-indigo-500/20 transition cursor-pointer"
                >
                  Elemen: {c.elementId.slice(0, 10)}
                </button>
              )}

              {(c.replies?.length ?? 0) > 0 && (
                <div className="mt-2.5 pl-3 border-l border-slate-800 space-y-1.5">
                  {c.replies!.map((r) => (
                    <div key={r.id} className="text-[11px] bg-slate-900/70 rounded-lg p-2">
                      <span className="font-bold text-cyan-300 mr-1.5">{r.author}:</span>
                      <span className="text-slate-300">{r.text}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-2">
                <button
                  type="button"
                  onClick={() => {
                    setReplyingToId(replyingToId === c.id ? null : c.id);
                    setReplyText("");
                  }}
                  className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-400 hover:text-cyan-400"
                >
                  <Reply className="w-3 h-3" />
                  <span>{replyingToId === c.id ? "Batal" : "Balas"}</span>
                </button>
              </div>

              {replyingToId === c.id && (
                <div className="mt-2 flex gap-1.5">
                  <input
                    type="text"
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddReply(c.id);
                      }
                    }}
                    placeholder="Tulis balasan..."
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-[11px] text-slate-200 outline-none focus:border-cyan-500"
                  />
                  <button
                    type="button"
                    disabled={!replyText.trim()}
                    onClick={() => handleAddReply(c.id)}
                    className="px-2.5 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-white text-[11px] font-bold"
                  >
                    Kirim
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
