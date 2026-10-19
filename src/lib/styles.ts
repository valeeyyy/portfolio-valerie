/**
 * Shared class strings. Kept out of "use client" modules so server components can import them
 * (a client module's plain exports reach the server as client references, not values).
 */

/**
 * Solid pink pill CTA (no gradients) sitting on a darker pink ledge: pair with padding and text-size
 * classes. Hover only underlines the label (colours never change); pressing pushes it onto the ledge.
 */
export const accentButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-full bg-accent font-semibold text-on-accent shadow-[0_4px_0_var(--accent-ledge)] decoration-2 underline-offset-4 transition-[transform,box-shadow] duration-200 hover:underline active:translate-y-[3px] active:shadow-[0_1px_0_var(--accent-ledge)]";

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
 * rather than flat. Hover still only underlines. Pair with padding and text-size classes.
 */
export const connectButtonClass = `${accentButtonClass} bg-[var(--accent-deep)] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.28),0_3px_0_var(--accent-deep-ledge),0_8px_16px_-6px_rgb(0_0_0/0.5)] active:shadow-[inset_0_1px_0_rgb(255_255_255/0.28),0_1px_0_var(--accent-deep-ledge)]`;
