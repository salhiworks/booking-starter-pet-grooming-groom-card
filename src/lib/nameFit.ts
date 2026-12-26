// VENDORED from booking-niche-packs/shared/name-fit — edit it there, then run scripts/sync-shared.mjs.
/**
 * Room for real business names. The design was drawn with a short name; a longer one gets
 * its own setting at the end of styles/site.css, under [data-name]. This only says how long it is.
 */

/**
 * Unset: a short name, set as drawn. 'medium': more letters than `short`, or one long word.
 * 'long': over 26 letters, or one very long word. `short` is the most this design holds as drawn.
 */
export function nameLength(name: string, short = 16): 'medium' | 'long' | undefined {
  const letters = name.trim().length;
  const word = Math.max(0, ...name.split(/\s+/).map((w) => w.length));
  if (letters > 26 || word > 14) return 'long';
  return letters > short || word > 11 ? 'medium' : undefined;
}
