/**
 * Site-wide switches.
 *
 * ACCENT is written to `--rl-accent` on :root at boot (see main.tsx). Every
 * Redline use in the CSS reads that variable, so changing this one value
 * re-themes the site. Text on Redline is always ink (#0B0C0E).
 * The favicon is a static file and keeps its own copy of the colour.
 */
export const ACCENT = '#FF5533'

/**
 * Shows or hides the annotation layer: the column guides, dimension lines,
 * spec tags, hit boxes and the cursor flag. Every one of them is absolutely
 * positioned, so switching this off never moves anything else.
 */
export const SHOW_ANNOTATIONS = true
