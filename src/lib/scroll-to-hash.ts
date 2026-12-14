import type Lenis from "lenis";

/** Height of the fixed header (4.5rem) plus breathing room: where a linked section's top should land. */
export const ANCHOR_OFFSET = 88;

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Scroll so the element with this id sits just below the sticky header, then re-check.
 * Layout shifts while we travel (lazy images, scroll-driven reveals, pin spacers), so a single
 * computed target can land short; each retry measures again and corrects the remaining gap.
 */
export function scrollToHash(id: string, lenis: Lenis | null, { immediate = false } = {}): boolean {
  const el = document.getElementById(decodeURIComponent(id));
  if (!el) return false;

  const jump = () => {
    const top = el.getBoundingClientRect().top + window.scrollY - ANCHOR_OFFSET;
    if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
    window.scrollTo(0, top);
  };

  const verify = (attempt: number) => {
    if (!el.isConnected) return;
    if (Math.abs(el.getBoundingClientRect().top - ANCHOR_OFFSET) > 4) jump();
    if (attempt < 3) window.setTimeout(() => verify(attempt + 1), 350);
  };

  if (immediate || prefersReducedMotion()) {
    jump();
    window.setTimeout(() => verify(0), 120);
  } else if (lenis) {
    const top = el.getBoundingClientRect().top + window.scrollY - ANCHOR_OFFSET;
    lenis.scrollTo(top, { duration: 1.1, force: true, onComplete: () => verify(0) });
  } else {
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - ANCHOR_OFFSET, behavior: "smooth" });
    window.setTimeout(() => verify(0), 900);
  }
  return true;
}
