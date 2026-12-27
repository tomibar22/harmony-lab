/** Which of the two languages this is. The code is written in Hebrew; in the English app vite.english.ts turns this to true,
 *  and exchanges all the words by the catalogs of english/. */
export const EN: boolean = false;

/** Goes to the same place in the other language, and remembers the choice. */
export function turnLang() {
  try { localStorage.setItem("hl-lang", EN ? "he" : "en"); } catch { /* the choice holds for this visit only */ }
  window.location.assign((EN ? "/" : "/en/") + window.location.hash);
}
