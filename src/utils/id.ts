/**
 * Collision-resistant ID generator for design entities (elements, slides, groups, projects).
 *
 * Uses a monotonically increasing per-session sequence combined with a timestamp and
 * random suffix. The sequence counter guarantees uniqueness across many IDs generated
 * synchronously within the same millisecond (e.g. duplicating a slide with 40 elements),
 * which `Date.now() + short Math.random()` could not.
 */
let seq = 0;

function uniqueId(prefix: string): string {
  seq = (seq + 1) >>> 0;
  const ts = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 6);
  return `${prefix}_${ts}_${seq.toString(36)}_${rand}`;
}

export const genElementId = (): string => uniqueId('el');
export const genSlideId = (): string => uniqueId('slide');
export const genGroupId = (): string => uniqueId('grp');
export const genProjectId = (): string => uniqueId('proj');
export const genCheckpointId = (): string => uniqueId('cp');

/**
 * Validate/sanitize an externally-provided id (e.g. parsed from DSL or imported JSON).
 * Returns a freshly generated id if the given value is empty or not a safe identifier,
 * otherwise returns the value trimmed. Safe ids keep round-trip stability without
 * breaking DSL parsing.
 */
export function ensureId(prefix: string, value: string | undefined | null): string {
  if (value && /^[a-zA-Z0-9_-]+$/.test(value)) return value;
  return uniqueId(prefix);
}
