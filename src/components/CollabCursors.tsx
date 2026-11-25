import React from "react";
import { CollabCursor } from "../hooks/useCollaboration";

interface CollabCursorsProps {
  cursors: CollabCursor[];
  /** Current canvas scale (panX/scale apply to convert artboard → screen coords) */
  scale: number;
  panX: number;
  panY: number;
}

/**
 * Renders floating cursor indicators for remote collaborators.
 * Cursors are positioned in artboard coordinates and transformed to screen
 * space using the same scale/pan as the canvas viewport.
 */
export const CollabCursors: React.FC<CollabCursorsProps> = ({
  cursors,
  scale,
  panX,
  panY,
}) => {
  if (cursors.length === 0) return null;

  return (
    <>
      {cursors.map((c) => {
        const screenX = c.x * scale + panX;
        const screenY = c.y * scale + panY;
        return (
          <div
            key={c.userId}
            className="absolute pointer-events-none z-50 select-none"
            style={{ left: `${screenX}px`, top: `${screenY}px` }}
          >
            {/* Cursor SVG */}
            <svg
              width="20"
              height="22"
              viewBox="0 0 20 22"
              fill="none"
              className="drop-shadow-lg"
            >
              <path
                d="M4 2L16 10.5L9.5 11.5L7 19L4 2Z"
                fill={c.color}
                stroke="white"
                strokeWidth="1.5"
              />
            </svg>
            {/* Name tag */}
            <div
              className="absolute top-5 left-3 px-2 py-0.5 rounded-full text-white text-[10px] font-semibold shadow-lg whitespace-nowrap"
              style={{ backgroundColor: c.color }}
            >
              {c.username}
            </div>
          </div>
        );
      })}
    </>
  );
};
