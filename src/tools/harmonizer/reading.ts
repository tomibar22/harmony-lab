/** Reading the given line before harmonizing it: where it wants to close, and
 *  where it will resist. Everything here looks at the line alone. */

import { mod12 } from "../../engine/chords";
import { RANGES, VoiceName } from "../../engine/voiceLeading";
import { Key, SpelledPitch, diaOf, midiOf, nameHeOf } from "../../workbook/pitch";
import { endingsFor } from "./bach";

export type Remark = {
  from: number;
  to: number;
  /** lower comes first when there is no room for everything */
  weight: number;
  kind: string;
  /** Hebrew text in the markup of the Rich component */
  text: string;
  unit?: string;
};

type Ctx = { key: Key; line: SpelledPitch[]; ends: ReadonlySet<number> };

const tonicPc = (key: Key) => mod12(midiOf({ ...key.tonic, octave: 4 }));
/** Half steps above the tonic. */
export const degreeOf = (key: Key, p: SpelledPitch) => mod12(midiOf(p) - tonicPc(key));

const MAJOR_DEG: Record<number, string> = { 0: "1", 2: "2", 4: "3", 5: "4", 7: "5", 9: "6", 11: "7" };
const MINOR_DEG: Record<number, string> = { 0: "1", 2: "2", 3: "3", 5: "4", 7: "5", 8: "6", 10: "7" };

/** "5", "♯4", "♭6": the degree as it is written against the key signature. */
export function degreeName(key: Key, p: SpelledPitch): string {
  const step = ((p.letter - key.tonic.letter + 7) % 7) + 1;
  const table = key.mode === "major" ? MAJOR_DEG : MINOR_DEG;
  const own = Number(Object.keys(table).find((k) => table[Number(k)] === String(step)));
  const d = ((degreeOf(key, p) - own + 18) % 12) - 6;
  return (d > 0 ? "♯".repeat(d) : "♭".repeat(-d)) + step;
}

const pct = (x: number) => `${Math.round(x * 100)}%`;

const CADENCE_HE = { A: "קדנצה אותנטית", a: "סיום על הטוניקה", P: "קדנצה פלגלית", H: "חצי קדנצה" } as const;

const MAJOR_KEYS: Record<number, string> = { 2: "ii", 4: "iii", 5: "IV", 7: "V", 9: "vi", 0: "הבית" };
const MINOR_KEYS: Record<number, string> = { 3: "III", 5: "iv", 7: "v", 8: "VI", 10: "VII", 0: "הבית" };

function endings({ key, line, ends }: Ctx): Remark[] {
  const out: Remark[] = [];
  const last = line.length - 1;
  for (const e of [...ends].sort((a, b) => a - b)) {
    if (e < 1) continue;
    const [a, b] = [degreeOf(key, line[e - 1]), degreeOf(key, line[e])];
    const row = endingsFor(key.mode, a, b)
      .filter((r) => r.share >= 0.12)
      .sort((x, y) => y.share - x.share)
      .slice(0, 2);
    const names = key.mode === "major" ? MAJOR_KEYS : MINOR_KEYS;
    const said = row.map((r) => `${CADENCE_HE[r.cadence]}${r.shift === 0 ? "" : ` בסולם של ${names[r.shift] ?? ""}`} (${pct(r.share)})`);
    const way = `{${degreeName(key, line[e - 1])}-${degreeName(key, line[e])}}`;
    const bach = said.length ? ` אצל באך, כשמשפט נגמר ב־${way}: ${said.join(", ")}.` : "";
    const where = e === last ? "הקו" : "המשפט";
    let text = "";
    let weight = e === last ? 4 : 5;
    if (b === 0) text = `${where} נסגר על {1}: אפשר קדנצה אותנטית שלמה.`;
    else if (key.mode === "minor" && b === 11) text = `${where} נעצר על {${degreeName(key, line[e])}} המוגבה: זו חצי קדנצה, על V.`;
    else if (b === 2) text = `${where} נעצר על {2}: חצי קדנצה, או קדנצה שלמה בסולם הדומיננטה.`;
    else if (b === 11) text = `${where} נעצר על הצליל המוביל: חצי קדנצה, על V.`;
    else if (b === (key.mode === "major" ? 4 : 3)) text = `${where} מסתיים על {3}: הקדנצה תהיה אותנטית לא שלמה, פתוחה מעט.`;
    else if (b === 7) text = `${where} מסתיים על {5}: חצי קדנצה, או קדנצה אותנטית לא שלמה.`;
    else {
      text = `${where} נעצר על {${degreeName(key, line[e])}}, שאינו חלק מ־I או מ־V: הקדנצה תצטרך סולם קרוב.`;
      weight = 2;
    }
    out.push({ from: Math.max(0, e - 1), to: e, weight, kind: "ending", text: text + bach, unit: e === last && b === 0 ? "07" : "14" });
  }
  return out;
}

const CHROMATIC_MAJOR: Record<string, [string, string]> = {
  "♯1": ["V/ii או V6/ii", "20"],
  "♯2": ["V/iii", "20"],
  "♯4": ["V/V", "20"],
  "♯5": ["V/vi", "20"],
  "♭7": ["V7/IV", "20"],
  "♭6": ["‏iv או ♭VI", "22"],
  "♭3": ["‏♭VI או Ger65", "22"],
  "♭2": ["‏♭II6", "24"],
};
const CHROMATIC_MINOR: Record<string, [string, string]> = {
  "♯3": ["V/iv, ובסוף גם טרצת פיקרדי", "20"],
  "♯4": ["V/V או סקסטה מוגדלת", "25"],
  "♯6": ["IV, בדרך אל {♯7}", "14"],
  "♭2": ["‏♭II6", "24"],
};

/** What the tool notices in a line, most useful first. */
export function readLine(key: Key, given: VoiceName, line: SpelledPitch[], ends: number[]): Remark[] {
  const n = line.length;
  if (n < 2) return [];
  const all = new Set([...ends.filter((e) => e < n - 1), n - 1]);
  const ctx: Ctx = { key, line, ends: all };
  const out: Remark[] = [];
  const add = (from: number, to: number, weight: number, kind: string, text: string, unit?: string) => out.push({ from, to, weight, kind, text, unit });
  const deg = line.map((p) => degreeOf(key, p));
  const m = line.map(midiOf);
  const [lo, hi] = RANGES[given];
  const minor = key.mode === "minor";
  const treble = given === "s";
  const bass = given === "b";

  const outside = m.findIndex((x) => x < lo || x > hi);
  if (outside >= 0) add(outside, outside, 0, "range", `${nameHeOf(line[outside])} מחוץ לתחום הנוח של הקול. אפשר לכתוב, אבל קשה לשיר.`, "06");

  if (treble) out.push(...endings(ctx));
  if (bass) {
    const [a, b] = [deg[n - 2], deg[n - 1]];
    if (b === 0 && a === 7) add(n - 2, n - 1, 5, "ending", "הבס נסגר ב־{5-1}: קדנצה אותנטית.", "07");
    else if (b === 7 && minor && a === 8) add(n - 2, n - 1, 2, "ending", "הבס יורד {6-5}: חצי קדנצה פריגית, iv6–V.", "12");
    else if (b === 7) add(n - 2, n - 1, 5, "ending", "הבס נעצר על {5}: חצי קדנצה.", "07");
    else if (b === 0 && a === 5) add(n - 2, n - 1, 4, "ending", "הבס נסגר ב־{4-1}: קדנצה פלגלית.", "10");
    else if (b === 0) add(n - 2, n - 1, 3, "ending", "הבס מגיע אל {1} שלא דרך {5}: הסיום יהיה רך יותר מקדנצה שלמה.", "08");
  }

  for (let i = 0; i < n; i++) {
    const next = i + 1 < n && !all.has(i) ? i + 1 : null;
    // the leading tone that does not lead
    if (deg[i] === 11 && next != null && deg[next] !== 0 && deg[next] !== 11) {
      if (treble)
        add(i, next, 1, "leading", minor
          ? "{♯7} לא עולה אל {1}. V ירצה שיעלה, ולכן כדאי להחזיק אותו אקורד עד שהצליל ייפתר."
          : "{7} לא עולה אל {1}, ו־V ירצה שיעלה. ‏iii מתאים כאן, וגם סולם הדומיננטה, שבו הצליל הזה כבר אינו מוביל.", "14");
      if (bass) add(i, next, 1, "leading", "{7} בבס לא עולה אל {1}. V6 ו־V65 ירצו שיעלה.", "09");
    } else if (deg[i] === 11 && bass && next != null) add(i, next, 6, "leading", "{7-1} בבס: V6 או V65, ואחריו I.", "09");
    if (minor && deg[i] === 10 && next != null && treble) add(i, next, 3, "subtonic", "{7} הטבעי יורד: לא V אלא VII, III או v.", "14");
    // chromatic notes ask for particular chords
    const name = degreeName(key, line[i]);
    const hit = name.length > 1 && !(minor && name === "♯7") ? (minor ? CHROMATIC_MINOR : CHROMATIC_MAJOR)[name] : undefined;
    if (hit) add(i, i, 1, `chromatic${name}`, `{${name}} הוא צליל כרומטי: הוא מזמין ${hit[0]}.`, hit[1]);
    if (next == null) continue;
    const d = m[next] - m[i];
    const steps = Math.abs(diaOf(line[next]) - diaOf(line[i]));
    if (Math.abs(d) >= 7 && treble) add(i, next, 3, "leap", `קפיצה גדולה: טוב להישאר מתחתיה באותו אקורד, או לשלוח את הבס בכיוון ההפוך.`, "06");
    if (treble && steps === 3 && Math.abs(d) === 6) add(i, next, 2, "tritone", "קפיצת טריטון: שני הצלילים שייכים לאותה דומיננטה, V7 או vii°.", "09");
    if (treble && !minor && deg[i] === 9 && deg[next] === 11) add(i, next, 2, "parallels", "{6-7} מעל IV–V: הסופרן והבס עולים יחד, ולכן שני הקולות הפנימיים חייבים לרדת.", "10");
    if (minor && deg[i] === 8 && deg[next] === 11) add(i, next, 1, "augmented", "{6-♯7} הוא מרווח מוגדל. vii°7 מכיל את שני הצלילים.", "22");
    if (treble && deg[i] === 5 && deg[next] === 7) add(i, next, 4, "seventh", "{4} עולה אל {5}: מתחתיו עדיף V בלי ספטימה, כי הספטימה רוצה לרדת.", "07");
  }

  // a note that will not move
  for (let i = 0; i < n; ) {
    let j = i;
    while (j + 1 < n && m[j + 1] === m[i]) j += 1;
    if (j - i >= 2)
      add(i, j, 1, "repeated", bass
        ? "הבס עומד במקום: הסופרן והקולות הפנימיים צריכים לזוז מעליו."
        : "צליל שחוזר: שהבס יזוז מתחתיו, בצעדים או בטרצות, וכל פעם ישמע אחרת.", "12");
    i = j + 1;
  }
  // ♯4 just before a close on 5
  if (treble && !minor)
    for (const e of all) if (deg[e] === 7 && e > 1 && [deg[e - 1], deg[e - 2]].includes(6)) add(e - 1, e, 0, "tonicize", "{♯4} ואחריו {5} בסוף: הקו עצמו מבקש קדנצה בסולם הדומיננטה.", "21");

  const strongest = new Map<string, Remark>();
  for (const r of out.sort((x, y) => x.weight - y.weight || x.from - y.from)) {
    // the same remark twice is noise; endings are each their own
    const id = r.kind === "ending" ? `${r.kind}${r.to}` : r.kind;
    if (!strongest.has(id)) strongest.set(id, r);
  }
  return [...strongest.values()].slice(0, 6).sort((x, y) => x.from - y.from || x.weight - y.weight);
}
