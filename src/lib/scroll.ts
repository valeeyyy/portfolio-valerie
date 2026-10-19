import type Lenis from "lenis";

/**
 * Access to the site-wide Lenis instance (owned by NavigationBar), so other components can
 * reset scroll without fighting an in-flight smooth scroll.
 */
let lenis: Lenis | null = null;
let historyNavigation = false;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

/** Jump to the very top immediately, cancelling any smooth scroll still in progress. */
export function scrollToTopNow() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

/** Smoothly scroll the page by `dy` px (through Lenis when it's running, so the two never fight). */
export function scrollByY(dy: number) {
  if (lenis) lenis.scrollTo(lenis.scroll + dy);
  else window.scrollBy({ top: dy, behavior: "smooth" });
}

/** Called on `popstate`: the arrival in progress is a back/forward navigation. */
export function markHistoryNavigation() {
  historyNavigation = true;
}

/** Called once a route has settled, so the flag never leaks into a later link click. */
export function clearHistoryNavigation() {
  historyNavigation = false;
}

/** Whether the page being arrived at was reached with back/forward (so its scroll should be restored). */
export function isHistoryNavigation() {
  return historyNavigation;
}

/** Freeze page scroll (e.g. under the full-screen mobile menu) and release it again. */
export function setScrollLocked(locked: boolean) {
  document.documentElement.style.overflow = locked ? "hidden" : "";
  if (locked) lenis?.stop();
  else lenis?.start();
}
