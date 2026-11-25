import React, { useMemo } from "react";
import { DesignElement } from "../types";
import { computeSpacing } from "../utils/autoLayout";

export interface SpacingIndicatorsProps {
  elements: DesignElement[];
  scale?: number;
}

/**
 * Visual canvas badges rendering spacing distances and auto-layout alignment lines.
 * Displays Figma-style inter-element gap values in pixels with a uniform 'Auto' pill.
 */
export const SpacingIndicators: React.FC<SpacingIndicatorsProps> = ({
  elements,
}) => {
  const spacing = useMemo(() => computeSpacing(elements), [elements]);

  if (!spacing || spacing.gaps.length === 0) return null;

  const isHorizontal = spacing.axis === "horizontal";

  return (
    <div
      className="absolute inset-0 pointer-events-none z-30 overflow-visible"
      aria-hidden="true"
    >
      {spacing.gaps.map((gap, i) => {
        const badgeX = isHorizontal ? gap.x + gap.width / 2 : gap.x + 6;
        const badgeY = isHorizontal ? gap.y + 6 : gap.y + gap.height / 2;

        return (
          <React.Fragment key={`spacing-gap-${i}`}>
            {/* Guide strip connecting adjacent elements */}
            <div
              className="absolute bg-fuchsia-500/40 rounded-xs"
              style={{
                left: gap.x,
                top: gap.y,
                width: Math.max(1.5, gap.width),
                height: Math.max(1.5, gap.height),
              }}
            />

            {/* Distance badge */}
            <div
              className="absolute transform -translate-x-1/2 -translate-y-1/2 flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-fuchsia-600 text-white shadow-md select-none pointer-events-none"
              style={{
                left: badgeX,
                top: badgeY,
              }}
            >
              <span>{gap.value}px</span>
              {spacing.uniform && (
                <span className="text-[8px] uppercase tracking-wider bg-fuchsia-800/80 px-1 rounded">
                  Auto
                </span>
              )}
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};
