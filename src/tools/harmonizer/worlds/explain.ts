/** What is said of the new languages: of a language, of a setting, of one chord. */

import type { VoiceName } from "../../../engine/voiceLeading";
import { FN_HE, FNS, fnOf, tieOf } from "../../../twentieth/engine/axis";
import { ModeId, primaries, scaleOf, spell } from "../../../twentieth/engine/scales";
import { describe } from "../../../twentieth/engine/describe";
import { TRIAD_HE, mod12 } from "../../../twentieth/engine/sonority";
import { Key, SpelledPitch, midiOf, nameHeOf } from "../../../workbook/pitch";
import { JAZZ_HINT } from "../jazz/explain";
import { BASS_HE, Bite, Chord, Offer, World, apart } from "./engine";

export type Language = "tonal" | World | "jazz" | "all";

export const LANGUAGES: { id: Language; label: string; /** a fuller name, for a title */ name?: string; hint: string }[] = [
  { id: "tonal", label: "טונלי", hint: "" },
  { id: "modal", label: "מודאלי", hint: "אקורדים מתוך מודוס אחד. הצליל האופייני שלו מוביל הביתה במקום הדומיננטה." },
  { id: "fourths", label: "קוורטות", hint: "בונים בקוורטות במקום בטרצות: אקורדים פתוחים, לא מז'וריים ולא מינוריים. האות מתחת לחמשה היא הצליל שממנו הערימה מתחילה." },
  { id: "planing", label: "מקבילה", name: "הרמוניה מקבילה", hint: "צורה אחת של אקורד מחליקה יחד עם הקו, כאילו המנגינה עצמה התעבתה." },
  { id: "poly", label: "פוליאקורדים", hint: "משולש בכל יד, ושניהם נשמעים יחד." },
  { id: "axis", label: "צירים", name: "הצירים של ברטוק", hint: "הדרך של ברטוק: טוניקה, סובדומיננטה ודומיננטה, ולכל תפקיד ארבעה שורשים במרחק טרצה קטנה." },
  { id: "jazz", label: "ג'אז", hint: JAZZ_HINT },
  { id: "all", label: "כל השפות", hint: "אותו קו פעם אחת בכל שפה, כדי לשמוע מה משתנה ומה נשאר." },
];

/** The same three steps of sharpness, in the words of each language. */
export const BITES: Record<Exclude<Language, "tonal" | "jazz">, Record<Bite, string>> = {
  modal: { 1: "משולשים", 2: "ספטאקורדים", 3: "גם נונאקורדים" },
  fourths: { 1: "שלושה צלילים", 2: "ארבעה צלילים", 3: "חמישה צלילים" },
  planing: { 1: "משולשים", 2: "ספטאקורדים", 3: "צורות חריפות" },
  poly: { 1: "משולשים קרובים", 2: "משולשים רחוקים", 3: "משולשים מתנגשים" },
  axis: { 1: "משולשים", 2: "ספטאקורדים", 3: "גם מז'ור ומינור יחד" },
  all: { 1: "רך", 2: "אמצעי", 3: "חריף" },
};

const pc = (p: SpelledPitch) => mod12(midiOf(p));
const find = (c: Chord, x: number) => c.notes.find((p) => pc(p) === mod12(x));
const nameIn = (c: Chord, x: number) => nameHeOf(find(c, x) ?? c.notes[0]);
const tellOf = (tonic: SpelledPitch, mode: ModeId) => spell(tonic, mode)[scaleOf(mode).tell! - 1];

const MODE_SAYS: Record<ModeId, (tell: string) => string> = {
  dorian: (t) => `מינור עם סקסטה גדולה: ${t} מאיר אותו.`,
  phrygian: (t) => `מינור עם סקונדה קטנה: ${t} יורד הביתה בחצי טון.`,
  lydian: (t) => `מז'ור עם קוורטה מוגדלת: ${t} נותן לו קלילות.`,
  mixolydian: (t) => `מז'ור עם ספטימה קטנה: ${t} במקום הצליל המוביל.`,
  aeolian: (t) => `מינור טבעי: ${t} נמוך, ואין צליל מוביל.`,
  ionian: () => "שבעת הצלילים של המז'ור, בלי להישען על הדומיננטה.",
  locrian: () => "",
};
const SAYS: Record<string, string> = {
  "pile:own": "הקוורטות נשארות בתוך הסולם, ולכן פה ושם נכנס טריטון.",
  "pile:pure": "כל הקוורטות זכות, גם כשהן יוצאות מהסולם.",
  "pile:steps": "הערימות נשענות על בס שעולה ויורד בצעדים.",
  "poly:walk": "לכל יד משולש משלה, והמרחק ביניהם נשמר לאורך הקו.",
  "poly:still": "משולש הבית נשאר למטה, ורק המשולש שמעליו מתחלף.",
  "poly:against": "כשהקו עולה הבס יורד, וכשהקו יורד הבס עולה.",
  "axis:round": "מתפקיד לתפקיד, ובכל פעם משורש אחר של הציר.",
  "axis:poles": "אקורדים במרחק טריטון מתחלפים, והתפקיד נשאר.",
  "axis:branches": "קפיצות של טרצה בתוך אותו ציר.",
};
const NTH = ["השורש", "הטרצה", "הקווינטה", "הספטימה", "הנונה"];
const sung = (o: Offer) => (o.shape!.id === "PP" ? "הצליל העליון" : o.shape!.id === "γ" && o.shape!.as === 3 ? "הטרצה הקטנה" : NTH[o.shape!.as]);

export function sayOffer(o: Offer): string {
  if (o.home) return MODE_SAYS[o.home.mode](nameHeOf(tellOf(o.home.tonic, o.home.mode)));
  if (o.shape) return `הקו שר תמיד את ${sung(o)}. ${BASS_HE[o.shape.bass]}.`;
  return SAYS[o.idea] ?? "";
}

export type Story = { role: string; lines: string[]; unit: { book: "twentieth" | "bartok"; id: string } };

const ORD = ["הראשונה", "השנייה", "השלישית", "הרביעית", "החמישית", "השישית", "השביעית"];
const FIFTHS_HE = ["", "במרחק קווינטה אחת", "במרחק שתי קווינטות", "במרחק שלוש קווינטות", "במרחק ארבע קווינטות", "במרחק חמש קווינטות", "במרחק טריטון, הכי רחוק שאפשר"];

/** Everything there is to say of one chord in its place. */
export function storyOf(o: Offer, i: number, key: Key, given: VoiceName): Story {
  const c = o.chords[i];
  const last = i === o.chords.length - 1;
  const what = `${describe(c.notes) ?? ""}.${c.kind === "γ" ? " הסימן ± אומר מז'ור ומינור יחד: שתי הטרצות באותו אקורד." : ""}`;
  const tonic = mod12(midiOf({ ...key.tonic, octave: 4 }));
  switch (o.world) {
    case "modal": {
      const h = o.home!;
      const { main } = primaries(c.mode!);
      const tell = tellOf(h.tonic, c.mode!);
      const has = find(c, pc(tell));
      const borrowed = c.mode !== h.mode;
      const lines = [what];
      if (borrowed) lines.push(`הצליל ${nameHeOf(c.notes[c.at])} לא שייך ל${scaleOf(h.mode).he}, ולכן המודוס מתחלף לרגע ל${scaleOf(c.mode!).he} על אותו מרכז.`);
      else if (c.degree === 1) lines.push(last ? "הקו נח על הבית של המודוס." : "כאן שומעים מהו המרכז.");
      else if (has && main.includes(c.degree!)) lines.push(`יש בו את ${nameHeOf(tell)}, הצליל האופייני של המודוס, ולכן הוא מוביל הביתה בלי דומיננטה.`);
      else if (has) lines.push(`גם כאן נשמע ${nameHeOf(tell)}, הצליל האופייני.`);
      else lines.push("אקורד ניטרלי: הוא לא מסגיר באיזה מודוס אנחנו.");
      return { role: c.degree === 1 ? "הבית" : `הדרגה ${ORD[c.degree! - 1]}`, lines, unit: { book: "twentieth", id: c.kind === "7" ? "06" : "02" } };
    }
    case "fourths": {
      const lines = [what];
      if (c.bass !== c.root) lines.push(`בבס ${nameIn(c, c.bass)}, ולא הצליל התחתון של הערימה.`);
      if (last) lines.push(c.bass === tonic ? "הטוניקה בבס, וכך ערימה בלי טרצה נשמעת כמו בית." : find(c, tonic) ? "הטוניקה נמצאת בפנים, והסיום נשאר פתוח." : "הסיום נשאר פתוח.");
      else if (c.kind.includes("A")) lines.push("הטריטון מחדד את הערימה ומושך הלאה.");
      else lines.push("אין כאן טרצה, ולכן האקורד לא מושך לשום כיוון. את הכיוון נותנים הקו והבס.");
      return { role: "ערימת קוורטות", lines, unit: { book: "twentieth", id: "08" } };
    }
    case "planing": {
      const lines = [what];
      const s = o.shape!;
      const prev = o.chords[i - 1];
      if (prev) {
        const d = midiOf(c.notes[c.at]) - midiOf(prev.notes[prev.at]);
        lines.push(d === 0 ? "הקו חוזר על הצליל, והצורה עומדת במקום." : `הקו ${d > 0 ? "עולה" : "יורד"}, וכל הצורה ${d > 0 ? "עולה" : "יורדת"} איתו.`);
      }
      if (s.diatonic) lines.push(`${s.members.length > 3 ? "האקורדים" : "המשולשים"} לקוחים מהסולם, ולכן הסוג שלהם משתנה מצליל לצליל.`);
      if (s.bass === "pedal") lines.push(`${nameIn(c, c.bass)} נשאר בבס, והמתח נמדד מולו.`);
      return { role: `הקו שר את ${sung(o)}`, lines, unit: { book: "twentieth", id: "14" } };
    }
    case "poly": {
      const [u, l] = [c.upper!, c.lower!];
      const common = [0, u.q === "M" ? 4 : 3, 7].map((x) => mod12(u.root + x)).filter((x) => [0, l.q === "M" ? 4 : 3, 7].map((y) => mod12(l.root + y)).includes(x));
      const lines = [
        `למטה ${nameIn(c, l.root)} ${TRIAD_HE[l.q]}, למעלה ${nameIn(c, u.root)} ${TRIAD_HE[u.q]}.`,
        apart(c) === 0 ? "שני המשולשים קרובים כמו מז'ור והמינור המקביל שלו." : `שני המשולשים ${FIFTHS_HE[apart(c)]} זה מזה.`,
        common.length ? `${common.length === 1 ? "צליל משותף" : "צלילים משותפים"}: ${common.map((x) => nameIn(c, x)).join(", ")}.` : "אין ביניהם אף צליל משותף.",
      ];
      if (last && l.root === tonic) lines.push("משולש הבית נמצא למטה, והוא קובע איפה נחים.");
      return { role: given === "b" || given === "t" ? "הקו נושא את המשולש התחתון" : "הקו שייך למשולש העליון", lines, unit: { book: "twentieth", id: "11" } };
    }
    case "axis": {
      const fn = fnOf(c.root, tonic);
      const pole = mod12(tonic + { T: 0, D: 7, S: 5 }[fn]);
      const tie = tieOf(pole, c.root);
      const lines = [what];
      const who = { T: "הטוניקה", D: "הדומיננטה", S: "הסובדומיננטה" }[fn];
      lines.push(tie === "same" ? `השורש הוא הקוטב הראשי של ציר ${who}.` : tie === "counter" ? `השורש הוא הקוטב הנגדי של ציר ${who}, במרחק טריטון מהקוטב הראשי.` : `השורש יושב על הענף השני של ציר ${who}.`);
      const prev = o.chords[i - 1];
      if (prev) {
        const t = tieOf(prev.root, c.root);
        const was = fnOf(prev.root, tonic);
        if (t === "same") lines.push("השורש לא זז.");
        else if (was === fn) lines.push(`מהאקורד הקודם התחלף רק הצבע, והתפקיד נשאר ${FN_HE[fn]}.`);
        else if (FNS.indexOf(fn) === { T: 2, S: 1, D: 0 }[was]) lines.push(`המעבר מ${FN_HE[was]} ל${FN_HE[fn]} הוא הכיוון החזק.`);
      }
      return { role: FN_HE[fn], lines, unit: { book: "bartok", id: c.kind === "γ" ? "08" : tie === "counter" ? "02" : "01" } };
    }
  }
}
