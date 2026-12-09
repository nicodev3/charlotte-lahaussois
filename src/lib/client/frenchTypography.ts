/** Mise en forme française des textes saisis dans `client.json` (affichage seulement, données intactes). */

const NBSP = "\u00a0";

/** Guillemets droits → guillemets français avec espaces insécables. */
export function frenchQuotes(text: string): string {
  return text.replace(/"([^"]+)"/g, `«${NBSP}$1${NBSP}»`);
}

/** « VISIO uniquement: 9h00 - 18h00 » → « En visio uniquement : 9 h – 18 h ». */
export function frenchHoursValue(text: string): string {
  return text
    .replace(/visio\s+uniquement\s*:\s*/i, `En visio uniquement${NBSP}: `)
    .replace(/(\d{1,2})\s*h\s*00\b/g, `$1${NBSP}h`)
    .replace(/(\d{1,2})\s*h(\d{2})\b/g, `$1${NBSP}h${NBSP}$2`)
    .replace(/(\d{1,2})h(?!\d)/g, `$1${NBSP}h`)
    .replace(/\s+-\s+/g, ` – `);
}
