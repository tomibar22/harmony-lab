/* What the map says about two keys, and about the door between them. */

import { ChordSpec, chroma, mod12 } from "../../engine/chords";
import { Key, nameHeOf } from "../../workbook/pitch";
import { read } from "../piano/engine";
import { Region, sharedTones } from "./map";
import { Kind, Way } from "./ways";

export const KIND_HE: Record<Kind, string> = {
  common: "אקורד משותף",
  shade: "אקורד מהצל",
  applied: "דומיננטה משנית",
  enharmonic: "אותם קלידים, שם אחר",
};
export const RINGS = ["הבית", "שכן", "דרך הצל", "רחוק"];
export const RING_SAY = [
  "",
  "חולק עם הבית כמעט את כל הצלילים, לכל היותר סימן היתק אחד הבדל.",
  "קרוב, אבל דרך חילוף של מז'ור ומינור: הבית עצמו בצבע השני, או שכן בצבע השני.",
  "בלי שכנות ישירה. צריך תחנת ביניים, או אקורד שמשנה את שמו.",
];

/* "לה מינור", "סול ספט", "פה♯ מוקטן" */
export function chordHe(s: ChordSpec): string {
  const [r, t, f, v] = s.tones.map(chroma);
  const [third, fifth] = [mod12(t - r), mod12(f - r)];
  if (s.kind === "aug6") return `סקסטה מוגדלת על ${nameHeOf(s.tones[0])}`;
  const name = nameHeOf(s.tones[0]);
  if (v !== undefined) return mod12(v - r) === 9 ? `${name} מוקטן, ארבעה צלילים` : `${name} ${third === 3 ? "מינור " : ""}ספט`;
  return `${name} ${fifth === 6 ? "מוקטן" : third === 3 ? "מינור" : "מז'ור"}`;
}

/** Of two spellings of one chord, the one with fewer signs. */
export function plainer(a: ChordSpec, b: ChordSpec, asName = false): ChordSpec {
  const signs = (x: ChordSpec) => x.tones.reduce((n, t) => n + Math.abs(t.alter), 0) + (asName && x.kind === "aug6" ? 9 : 0);
  return signs(b) < signs(a) ? b : a;
}

export function tellWay(way: Way, a: Key, b: Key): string {
  const spec = read(way.out, [a])[0].spec;
  const named = plainer(spec, read(way.into, [b])[0].spec, true);
  const here = `${way.out} ב${a.nameHe}`;
  const there = `${way.into} ב${b.nameHe}`;
  if (way.kind === "enharmonic") return `הדלת היא ${chordHe(named)}: ${here}. אותם קלידים נכתבים אחרת, והם ${there}. מה שמשתנה הוא הכיוון שאליו הם נפתרים.`;
  const say = `הדלת היא ${chordHe(spec)}: ${here}, ו־${there}.`;
  if (way.kind === "shade") return `${say} אחד הסולמות שאל אותו מהמינור או מהמז'ור שעל אותה טוניקה.`;
  if (way.kind === "applied") return `${say} הוא מוביל אל אקורד אחר בסולם, ומשם ממשיכים.`;
  return `${say} הוא שייך לשניהם, ולכן המעבר חלק.`;
}

export function tellPair(a: Key, b: Key): string {
  const n = sharedTones(a, b).length;
  return `${n === 7 ? "כל שבעת הצלילים משותפים" : n === 1 ? "צליל אחד משותף" : `${n} מתוך 7 צלילים משותפים`}.`;
}

/* Where composers went there, by the mode of the home and the place of the region. */
const WORKS: Record<string, string> = {
  "major>7M": "הנושא השני בכמעט כל סונטה קלאסית במז'ור.",
  "major>5M": "הטריו של מרשים רבים.",
  "major>0m": "מוצרט, הווריאציות על השיר ״נצנץ כוכב קטן״, ק. 265: הווריאציה השמינית, במינור.",
  "major>4M": "בטהובן, סונטת ולדשטיין בדו מז'ור: הנושא השני במי מז'ור.",
  "major>3M": "שוברט, חמישיית המיתרים בדו מז'ור: הנושא השני במי♭ מז'ור.",
  "major>8M": "בטהובן, סונטה אופ. 7: הפרק האיטי בדו מז'ור, והנושא השני שלו בלה♭ מז'ור.",
  "major>9M": "שומאן, הסימפוניה הריינית במי♭ מז'ור: הפרק השני בדו מז'ור.",
  "major>1M": "ברהמס, סונטה לצ'לו אופ. 99 בפה מז'ור: הפרק השני בפה♯ מז'ור.",
  "minor>3M": "בטהובן, הסימפוניה החמישית בדו מינור: הנושא השני במי♭ מז'ור.",
  "minor>0M": "בטהובן, הסימפוניה החמישית בדו מינור: הפינאלה בדו מז'ור.",
  "minor>8M": "בטהובן, הסונטה הפתטית בדו מינור: הפרק האיטי בלה♭ מז'ור.",
  "minor>3m": "בטהובן, הסונטה הפתטית בדו מינור: הנושא השני פותח במי♭ מינור.",
  "minor>7m": "בטהובן, סונטת הסערה ברה מינור: הנושא השני בלה מינור.",
  "minor>4M": "בטהובן, הקונצ'רטו השלישי בדו מינור: הפרק האיטי במי מז'ור.",
  "minor>1M": "בטהובן, רביעייה אופ. 131 בדו♯ מינור: הפרק השני ברה מז'ור.",
};
export const workAt = (home: Key, r: Region): string | undefined => WORKS[`${home.mode}>${r.id}`];
