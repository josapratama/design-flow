export interface CollabComment {
  id: string;
  slideId: string;
  elementId?: string;
  x: number;
  y: number;
  author: string;
  text: string;
  resolved: boolean;
  createdAt: number;
}

const STORAGE_PREFIX = "designflow_comments_";

export function loadCollabComments(projectId: string): CollabComment[] {
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${projectId}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCollabComments(projectId: string, comments: CollabComment[]): void {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${projectId}`, JSON.stringify(comments));
  } catch {}
}

export function createCollabComment(params: {
  slideId: string;
  elementId?: string;
  x?: number;
  y?: number;
  author?: string;
  text: string;
}): CollabComment {
  return {
    id: `cmt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    slideId: params.slideId,
    elementId: params.elementId,
    x: params.x ?? 100,
    y: params.y ?? 100,
    author: params.author?.trim() || "Reviewer",
    text: params.text.trim(),
    resolved: false,
    createdAt: Date.now(),
  };
}
