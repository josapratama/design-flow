/**
 * Waits until web fonts and every <img> inside `root` have finished loading,
 * so html-to-image never captures a half-rendered offscreen slide.
 * Never rejects and never waits longer than `timeoutMs`.
 */
export async function waitForExportReady(
  root?: HTMLElement | null,
  timeoutMs = 4000,
): Promise<void> {
  const tasks: Promise<unknown>[] = [];

  const fonts = (document as any).fonts;
  if (fonts?.ready) tasks.push(fonts.ready);

  if (root) {
    root.querySelectorAll("img").forEach((img) => {
      if (img.complete && img.naturalWidth > 0) return;
      tasks.push(
        new Promise<void>((resolve) => {
          img.addEventListener("load", () => resolve(), { once: true });
          img.addEventListener("error", () => resolve(), { once: true });
        }),
      );
    });
  }

  if (tasks.length === 0) return;
  await Promise.race([
    Promise.allSettled(tasks),
    new Promise((resolve) => setTimeout(resolve, timeoutMs)),
  ]);
  // One extra frame so layout settles after fonts swap in.
  await new Promise((resolve) => requestAnimationFrame(() => resolve(null)));
}
