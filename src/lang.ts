/** Which of the two languages this is. The code is written in Hebrew; in the English app vite.english.ts turns this to true,
 *  and exchanges all the words by the catalogs of english/. */
export const EN: boolean = false;

/** "maj7", "sus" and "alt" are chords, and keep their small letter */
const OPENS = /^(\*?)(?!(?:maj|sus|alt|dim|add)(?:\d|\b))([a-z])(?=[a-z][a-z-])/;
export const capital = (text: string) => text.replace(OPENS, (_, star: string, c: string) => star + c.toUpperCase());
/** The name of a choice begins with a capital in English. */
export const named = (text: string) => (EN ? capital(text) : text);
/** So does a sentence, also one that is put together from parts. */
export const sentence = (text: string) => (EN && /[.!?:]([\s*”]|$)/.test(text) ? capital(text).replace(/\b([Aa]) (?=octave|augmented|eleventh|1[18]th)/g, "$1n ") : text);

/** Goes to the same place in the other language, and remembers the choice. */
export function turnLang() {
  try { localStorage.setItem("hl-lang", EN ? "he" : "en"); } catch { /* the choice holds for this visit only */ }
  window.location.assign((EN ? "/" : "/en/") + window.location.hash);
}
