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
