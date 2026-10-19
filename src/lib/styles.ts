/**
 * Shared class strings. Kept out of "use client" modules so server components can import them
 * (a client module's plain exports reach the server as client references, not values).
 */

/**
 * Solid pink pill CTA (no gradients) sitting on a darker pink ledge: pair with padding and text-size
 * classes. Hover is the same as `ghostButtonClass` ("See my work"): it eases up 2px over 300ms, colours
 * unchanged. Pressing pushes it down onto the ledge.
 */
export const accentButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-full bg-accent font-semibold text-on-accent shadow-[0_4px_0_var(--accent-ledge)] transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-0.5 active:translate-y-[3px] active:shadow-[0_1px_0_var(--accent-ledge)]";

/**
 * Hollow display words in the accent pink (outline only), for mixing with solid words in headings.
 * Stroke is 1.5px, 2px from `md`.
 */
export const outlineTextClass = "text-outline [--outline:var(--outline-accent)] [-webkit-text-stroke-width:1.5px] md:[-webkit-text-stroke-width:2px]";

/**
 * Outlined pill ("See my work", "View all projects"): on hover the border turns pink and the label
 * petal, and it eases up 2px — one smooth transition, no magnetic pull, so it never jitters under the
 * cursor. Pair with padding classes.
 */
export const ghostButtonClass =
  "group inline-flex items-center gap-2 rounded-full border border-tint/20 font-semibold text-blush transition-[color,border-color,translate] duration-300 ease-out hover:-translate-y-0.5 hover:border-accent hover:text-petal";

/**
 * Every "Let's Connect" button (navbar, hero, footer, mobile menu): the accent pill in a deeper pink
 * with white text, a light top edge, its own darker ledge and a soft drop shadow, so it reads as raised
 * rather than flat. Hover lifts it like "See my work". Pair with padding and text-size classes.
 */
export const connectButtonClass = `${accentButtonClass} bg-[var(--accent-deep)] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.28),0_3px_0_var(--accent-deep-ledge),0_8px_16px_-6px_rgb(0_0_0/0.5)] active:shadow-[inset_0_1px_0_rgb(255_255_255/0.28),0_1px_0_var(--accent-deep-ledge)]`;
