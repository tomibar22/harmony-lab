/** What was written in an exercise, kept in the browser. An exercise that comes back for review gets
 *  a clean sheet: it starts empty, and the work that was saved before stays where it is. */

const sheets = new Map<string, string | null>();

export function cleanSheet(key: string) {
  sheets.set(key, null);
  return () => void sheets.delete(key);
}
export function readWork(key: string): string | null {
  if (sheets.has(key)) return sheets.get(key)!;
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
export function keepWork(key: string, work: string) {
  if (sheets.has(key)) return void sheets.set(key, work);
  try {
    localStorage.setItem(key, work);
  } catch {
    /* storage full or blocked: the exercise still works */
  }
}

/** Labels picked from a palette are kept by their place in it, so that they are read well in both languages. */
export const keepPicks = (key: string, picks: (string | null)[], palette: string[]) =>
  keepWork(key, JSON.stringify(picks.map((x) => (x === null ? null : palette.indexOf(x)))));
export function readPicks(key: string, palette: string[], count: number): (string | null)[] | null {
  try {
    // an older version kept the words themselves
    const old = JSON.parse(readWork(key) ?? "null") as (string | number | null)[] | null;
    if (!Array.isArray(old) || old.length !== count) return null;
    return old.map((x) => (typeof x === "number" ? palette[x] : palette.find((p) => p === x)) ?? null);
  } catch {
    return null;
  }
}
