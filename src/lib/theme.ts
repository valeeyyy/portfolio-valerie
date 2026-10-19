export type Theme = "dark" | "light";

/** localStorage key for the chosen theme; read by the no-flash script in the root layout. */
export const THEME_STORAGE_KEY = "theme";

/** Browser chrome colour per theme (kept in sync with `--background` in globals.css). */
export const THEME_COLORS: Record<Theme, string> = { dark: "#181818", light: "#fdf6ea" };
