/** The music of the last part: left hands, rhythms of an accompaniment, forms, and one tune in five ways. */

import type { Music } from "../../twentieth/engine/music";
import { readSymbol } from "../../twentieth/engine/symbols";
import { SpelledPitch, midiOf } from "../../workbook/pitch";
import { KEYS, bassOf, pile, rootIn, text, toneOf } from "./voicings";

/* ---------- one progression, three left hands ---------- */
export type Left = "shell" | "tenth" | "stride";
export const ROADS: { he: string; sig?: number; changes: string; tune: string; hands: Record<Left, string> }[] = [
  {
    he: "מז׳ור",
    changes: "Cmaj7 | A7 | Dm7 | G7 | C6",
    tune: "e - G4 C5 E5 q D5 B4 | e - G4 A4 C#5 h E5 | e - A4 C5 F5 q E5 C5 | e - B4 D5 F5 h E5 | w D5",
    hands: {
      shell: "w C3+B3 | A2+G3 | D3+F3 | G2+F3 | C3+E3",
      tenth: "w C3+E4 | A2+C#4 | D3+F4 | G2+B3 | C3+E4",
      stride: "q C2 E3+G3+B3 G2 E3+G3+B3 | A2 E3+G3+C#4 E2 E3+G3+C#4 | D2 F3+A3+C4 A2 F3+A3+C4 | G2 F3+A3+B3 D2 F3+A3+B3 | C2 E3+G3+A3 h C2",
    },
  },
  {
    he: "מינור",
    changes: "Am6 | F7 | Bm7b5 | E7b9 | Am6",
    tune: "e - A4 C5 E5 q F#5 E5 | e - A4 C5 Eb5 h D5 | e - A4 D5 F5 q E5 D5 | e - G#4 B4 D5 h C5 | w B4",
    hands: {
      shell: "w A2+F#3 | F2+Eb3 | B2+A3 | E3+G#3 | A2+F#3",
      tenth: "w A2+C4 | F2+A3 | B2+D4 | E2+G#3 | A2+C4",
      stride: "q A2 F#3+A3+C4 E2 F#3+A3+C4 | F2 Eb3+A3+C4 C2 Eb3+A3+C4 | B2 F3+A3+D4 F2 F3+A3+D4 | E2 F3+G#3+D4 B2 F3+G#3+D4 | A2 F#3+A3+C4 h A2",
    },
  },
];
export const leftMusic = (road: number, how: Left, tune: boolean): Music => {
  const x = ROADS[road];
  return { meter: [4, 4], ...(tune && { s: x.tune }), b: x.hands[how], changes: x.changes, bpm: 112, swing: true, click: true, count: true };
};

/* ---------- where the chords fall ---------- */
/** Two bars of eighths, sixteen places. */
export type Hits = boolean[];
export const hitsAt = (...at: number[]): Hits => Array.from({ length: 16 }, (_, i) => at.includes(i));
export const PATTERNS: { he: string; feel: 0 | 1; hits: Hits; say: string }[] = [
  { he: "צ׳רלסטון", feel: 0, hits: hitsAt(0, 3, 8, 11), say: "אקורד ארוך על הפעמה, וקצר חצי פעמה לפני 3. התבנית הזאת מתאימה כמעט לכל מקום." },
  { he: "הקדמה", feel: 0, hits: hitsAt(3, 7, 11, 15), say: "שום אקורד לא נופל על פעמה. זה שאחרי 4 כבר שייך לתיבה הבאה, והוא דוחף אליה." },
  { he: "מעט", feel: 0, hits: hitsAt(3, 14), say: "שני אקורדים בשתי תיבות. כל השאר מקום לסולן." },
  { he: "בוסה", feel: 1, hits: hitsAt(0, 3, 6, 10, 13), say: "קלאבה של בוסה נובה: שלוש נגיעות ואז שתיים. השמיניות שוות, בלי סווינג." },
];
const COMP = ["C4+E4+F4+A4", "B3+E4+F4+A4", "B3+D4+E4+G4", "B3+D4+E4+G4"];
const LOW = ["q D3 F3 A3 Ab3 | G3 F3 D3 Db3 | C3 D3 E3 G3 | A3 G3 E3 C3", "q. D3 e A3 q. A3 e D3 | q. G2 e D3 q. D3 e G2 | q. C3 e G3 q. G3 e C3 | q. C3 e G3 q. G3 e C3"];
/** The rhythm twice over ii–V–I. A chord on the last eighth of a bar belongs to the next one. */
export function compMusic(hits: Hits, feel: number): Music {
  const bars: string[][] = [[], [], [], []];
  let t = 0;
  const rest = (upto: number) => {
    while (t < upto) {
      const at = t % 8;
      const free = Math.min(upto - t, 8 - at);
      const [len, v] = at === 0 && free >= 8 ? [8, "w"] : at % 4 === 0 && free >= 4 ? [4, "h"] : at % 2 === 0 && free >= 2 ? [2, "q"] : [1, "e"];
      bars[Math.floor(t / 8)].push(`${v} -`);
      t += len as number;
    }
  };
  const all = [...hits, ...hits].flatMap((x, i) => (x ? [i] : []));
  all.forEach((at, i) => {
    rest(at);
    const bar = Math.floor(at / 8);
    const chord = COMP[Math.min(3, at % 8 === 7 ? bar + 1 : bar)];
    const len = Math.min(2, (all[i + 1] ?? 32) - at);
    // a note that crosses the middle of a bar, or its end, is written as two tied eighths
    if (len === 2 && at % 4 === 3) {
      bars[bar].push(`e ${chord}~`);
      bars[Math.floor((at + 1) / 8)].push(`e ${chord}`);
    } else bars[bar].push(`${len === 2 ? "q" : "e"} ${chord}`);
    t = at + len;
  });
  rest(32);
  return { meter: [4, 4], s: bars.map((b) => b.join(" ")).join(" | "), b: LOW[feel], changes: "Dm7 | G7 | Cmaj7 | .", bpm: feel ? 132 : 126, ...(!feel && { swing: true, click: true }), count: true };
}

/* ---------- chords for a chart ---------- */
/** Three notes over the root, as near as can be to the hand before them. */
const TWO_WAYS: Record<string, [string, string]> = { dim7: ["3 5 7", "5 7 1"], m7b5: ["3 5 7", "7 3 5"], "6": ["3 5 6", "6 9 3"], m6: ["3 5 6", "6 9 3"], alt: ["3 7 ♯9", "7 3 ♭13"], dom: ["3 7 9", "7 3 13"], plain: ["3 7 9", "7 3 5"] };
export function chartHands(syms: string[]): SpelledPitch[][] {
  let near = 58;
  return syms.map((sym) => {
    const { sort } = readSymbol(sym);
    const ways = TWO_WAYS[sort] ?? (sort === "7alt" ? TWO_WAYS.alt : sort === "7" ? TWO_WAYS.dom : TWO_WAYS.plain);
    const all = ways.flatMap((w) => [54, 57, 60].map((low) => pile(sym, w, low))).filter((c) => midiOf(c[2]) <= 74 && midiOf(c[0]) <= 64);
    const best = all.sort((a, b) => Math.abs(midiOf(a[0]) - near) - Math.abs(midiOf(b[0]) - near))[0];
    near = midiOf(best[0]) * 0.75 + 58 * 0.25;
    return best;
  });
}
/** The bars of a chart, "Dm7 G7 | Cmaj7", played plainly: chords above, roots and fifths below. */
export function chartMusic(changes: string, bpm = 138, sig = 0): Music {
  let last = "";
  const bars = changes.split("|").map((b) => b.trim().split(/\s+/).map((x) => (last = x === "." ? last : x)));
  const hands = chartHands(bars.flat());
  let i = 0;
  const s = bars.map((b) => (b.length === 1 ? `w ${text(hands[i++])}` : `h ${b.map(() => text(hands[i++])).join(" ")}`)).join(" | ");
  const b = bars.map((x) => (x.length === 1 ? `h ${bassOf(x[0], 36)} ${text([toneOf(x[0], "5", midiOf(toneOf(x[0], "1", 36)) > 41 ? 36 : 41)])}` : `h ${x.map((y) => bassOf(y, 36)).join(" ")}`)).join(" | ");
  return { meter: [4, 4], sig, s, b, changes, bpm, swing: true, click: true, count: true };
}

/* ---------- forms that thicken ---------- */
export type Form = { he: string; sig: number; stages: { he: string; changes: string; say: string }[] };
export const FORMS: Form[] = [
  {
    he: "בלוז", sig: -1,
    stages: [
      { he: "שלושה אקורדים", changes: "F7 | F7 | F7 | F7 | Bb7 | Bb7 | F7 | F7 | C7 | C7 | F7 | F7", say: "ארבע תיבות של בית, ארבע שמתחילות ברביעית, וארבע שמתחילות בחמישית. כל השאר יושב על זה." },
      { he: "עם חזרה", changes: "F7 | Bb7 | F7 | F7 | Bb7 | Bb7 | F7 | F7 | C7 | Bb7 | F7 | C7", say: "B♭7 מופיע כבר בתיבה 2, ובתיבה 12 יש C7 שמחזיר להתחלה." },
      { he: "ביבופ", changes: "F7 | Bb7 | F7 | Cm7 F7 | Bb7 | Bdim7 | F7 | Am7b5 D7 | Gm7 | C7 | F7 D7 | Gm7 C7", say: "כל מקום חשוב מקבל הכנה: ii–V אל B♭ בתיבה 4, ii–V אל Gm בתיבה 8, ומוקטן שמחזיר הביתה בתיבה 6." },
      { he: "ירידה ארוכה", changes: "Fmaj7 | Em7b5 A7 | Dm7 G7 | Cm7 F7 | Bb7 | Bbm7 Eb7 | Am7 D7 | Abm7 Db7 | Gm7 | C7 | Fmaj7 D7 | Gm7 C7", say: "שרשרת של ii–V שיורדת מהבית אל הרביעית, ומשם בחצאי טונים עד Gm7. צורה שמזוהה עם צ׳ארלי פרקר. תיבות 1, 5 ו־9 נשארו במקומן." },
    ],
  },
  {
    he: "ריתם, חלק A", sig: -2,
    stages: [
      { he: "שלד", changes: "Bb6 | Bb6 | Bb6 | Bb6 | Bb7 | Eb6 | F7 | Bb6", say: "ארבע תיבות בבית, ואז טיול קצר לרביעית וחזרה." },
      { he: "רגיל", changes: "Bb6 G7 | Cm7 F7 | Dm7 G7 | Cm7 F7 | Bb7 | Eb7 | Dm7 G7 | Cm7 F7", say: "הבית הפך למעגל קטן: I–VI–ii–V, פעמיים. שני אקורדים בכל תיבה." },
      { he: "עם מוקטנים", changes: "Bb6 Bdim7 | Cm7 C#dim7 | Dm7 G7 | Cm7 F7 | Fm7 Bb7 | Eb6 Edim7 | Bb6 G7 | Cm7 F7", say: "הבס מטפס בחצאי טונים: סי♭, סי, דו, דו♯, רה. האקורדים המוקטנים מחברים." },
    ],
  },
  {
    he: "ריתם, הגשר", sig: -2,
    stages: [
      { he: "ארבע דומיננטות", changes: "D7 | D7 | G7 | G7 | C7 | C7 | F7 | F7", say: "מעגל של קווינטות, שתי תיבות לכל תחנה. מתחילים רחוק וחוזרים הביתה." },
      { he: "עם ii", changes: "Am7 | D7 | Dm7 | G7 | Gm7 | C7 | Cm7 | F7", say: "כל דומיננטה קיבלה ii לפניה. מי שמנגן סולם אחד על שניהם לא צריך לשנות כלום." },
      { he: "עם תחליפים", changes: "D7 | Ab7 | G7 | Db7 | C7 | Gb7 | F7 | B7", say: "בין כל שתי תחנות יש תחליף טריטון, והבס יורד בחצאי טונים מרה ועד סי." },
    ],
  },
];

/* ---------- three homes a major third apart ---------- */
export const CENTRES = [0, 3, 5, 7, 8, 10];
export const GIANT = [
  { he: "מרכז אחד", say: "ii–V–I רגיל. ארבע תיבות, בית אחד." },
  { he: "שלושה מרכזים", say: "האוקטבה מתחלקת לשלוש טרצות גדולות. שלושה בתים, ואף אחד מהם לא חשוב יותר." },
  { he: "עם דומיננטות", say: "לפני כל בית מגיעה הדומיננטה שלו. הבס עולה בטרצה קטנה ויורד בקווינטה, שוב ושוב." },
  { he: "במקום ii–V–I", say: "מתחילים ב־ii ומסיימים ב־I, באותן ארבע תיבות. באמצע עברנו בשני בתים אחרים." },
  { he: "ii–V לכל מרכז", say: "עכשיו יש זמן: לכל בית תיבה של ii–V ותיבה של מנוחה." },
];
export const centresOf = (tonic: number) => [tonic, (tonic + 8) % 12, (tonic + 4) % 12];
export function giantChanges(tonic: number, stage: number): string {
  const [a, b, c] = centresOf(tonic).map((pc) => ({ I: `${KEYS[pc]}maj7`, V: `${rootIn(pc, 5)}7`, ii: `${rootIn(pc, 2)}m7` }));
  return [
    `${a.ii} | ${a.V} | ${a.I} | .`,
    `${a.I} | ${b.I} | ${c.I} | ${a.I}`,
    `${a.I} ${b.V} | ${b.I} ${c.V} | ${c.I} ${a.V} | ${a.I}`,
    `${a.ii} ${b.V} | ${b.I} ${c.V} | ${c.I} ${a.V} | ${a.I}`,
    `${a.I} | ${b.ii} ${b.V} | ${b.I} | ${c.ii} ${c.V} | ${c.I} | ${a.ii} ${a.V} | ${a.I}`,
  ][stage];
}

/* ---------- one tune, five ways ---------- */
const FIVE_CHANGES = "Dm7 | G7 | Cmaj7 | A7 | Dm7 | G7 | C6 | .";
export const TUNE = "q A4 C5 h E5 | h. D5 q B4 | q G4 B4 h D5 | h. C#5 q A4 | q F4 A4 h C5 | q B4 D5 F5 E5 | h D5 C5 | w G4";
export const FIVE: { he: string; say: string; music: Music }[] = [
  {
    he: "שלד", say: "יד שמאל עם שורש ועוד צליל אחד. הכול ברור, ונשאר המון אוויר.",
    music: { meter: [4, 4], bpm: 92, s: TUNE, b: "w D3+C4 | G2+B3 | C3+B3 | A2+G3 | D3+C4 | G2+B3 | C3+A3 | C3+E3", changes: FIVE_CHANGES },
  },
  {
    he: "בלי שורש", say: "ארבעה צלילים צמודים ביד שמאל, והבס שייך לנגן אחר. רך ומודרני.",
    music: { meter: [4, 4], bpm: 92, s: TUNE, t: "w F3+A3+C4+E4 | F3+A3+B3+E4 | E3+G3+B3+D4 | G3+B3+C#4+F#4 | F3+A3+C4+E4 | F3+A3+B3+E4 | E3+G3+A3+D4 | E3+G3+A3+D4", b: "w D2 | G2 | C2 | A2 | D2 | G2 | C2 | C2", changes: FIVE_CHANGES },
  },
  {
    he: "מבנים עליונים", say: "המנגינה היא הקצה של משולשים. מעל הדומיננטות הם באים מבחוץ, והצבע נדלק.",
    music: {
      meter: [4, 4], bpm: 84,
      s: "q A4 C5 h A4+C5+E5 | h. G4+Bb4+D5 q B4 | q G4 B4 h G4+B4+D5 | h. F#4+A#4+C#5 q A4 | q F4 A4 h F4+A4+C5 | q E4+G#4+B4 D5 F5 A4+C#5+E5 | h G4+B4+D5 E4+G4+C5 | w D4+G4",
      b: "w D2+F3+C4 | G2+F3+B3 | C3+E3+B3 | A2+G3+C#4 | D2+F3+C4 | G2+F3+B3 | C2+E3+A3 | C2+E3+A3",
      changes: "Dm9 | G7#9 | Cmaj9 | A13b9 | Dm7 | G13b9 . . G13#11 | Cmaj9 C6 | C69",
    },
  },
  {
    he: "אקורדי בלוק", say: "כל צליל של המנגינה מביא איתו שלושה קולות. הידיים שרות יחד.",
    music: {
      meter: [4, 4], bpm: 92,
      s: "q C4+D4+F4+A4 D4+F4+A4+C5 h F4+A4+C5+E5 | h. F4+A4+B4+D5 q D4+F4+A4+B4 | q A3+C4+E4+G4 D4+E4+G4+B4 h E4+G4+B4+D5 | h. E4+G4+B4+C#5 q C#4+E4+G4+A4 | q A3+C4+D4+F4 C4+D4+F4+A4 h D4+F4+A4+C5 | q D4+F4+A4+B4 F4+A4+B4+D5 A4+B4+D5+F5 G4+Bb4+C#5+E5 | h F4+Ab4+B4+D5 E4+G4+A4+C5 | w A3+C4+E4+G4",
      b: "w D3 | G2 | C3 | A2 | D3 | G2 | C3 | C3", changes: FIVE_CHANGES,
    },
  },
  {
    he: "הרמוניה חדשה", say: "אף צליל במנגינה לא השתנה. כל האקורדים כן: הבס הולך בקווינטות מפה♯ עד מי, ומשם יורד בחצאי טונים עד רה♭.",
    music: {
      meter: [4, 4], bpm: 80, s: TUNE,
      t: "w E3+A3+C4 | D#3+A3+C4 | D3+G3+B3 | Db3+G3+A3 | C3+F3+A3 | Cb3+F3+A3 | G3+C4+D4 | E3+B3+D4",
      b: "w F#2 | B2 | E2 | Eb2 | D2 | Db2 | Ab2 | C2",
      changes: "F#m7b5 | B7alt | Em7 | Eb7#11 | Dm7 | Db7alt | Abmaj7#11 | Cmaj9",
    },
  },
];
