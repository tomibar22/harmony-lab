/** What is said of a note, of a way, and of a whole line. */

import { showSymbol } from "../../twentieth/engine/symbols";
import { midiOf, nameHeOf, nameOf } from "../../workbook/pitch";
import type { Place } from "../solo/hands";
import type { WayId } from "./compose";
import { Family, Note, Role, Sum, Told } from "./roles";

/** Text that keeps its own direction inside Hebrew. */
export const ltr = (t: string) => `\u2066${t}\u2069`;

export const ROLE_HE: Record<Role, string> = { chord: "צליל אקורד", colour: "צבע", step: "צליל סולם בדרך", tense: "מתח", near: "גישה בחצי טון", wrap: "הקפה", ahead: "הקדמה", held: "השהיה", free: "נשאר פתוח" };
export const FAMILY_HE: Record<Family, string> = { chord: "צליל אקורד", colour: "צבע וסולם", tense: "מתח", lead: "גישה והקפה", shift: "הקדמה והשהיה", free: "פתוח" };
export const WAY_HE: Record<WayId, string> = { scale: "בסולם", arp: "בארפג׳", near: "חצי טון לפני", double: "שני חצאי טונים", wrap: "בהקפה", ahead: "להקדים את האקורד", dark: "בסולם אלטרד" };
const MEMBER_HE: Record<string, string> = { "1": "השורש", "3": "הטרצה", "5": "הקווינטה", "♯5": "הקווינטה", "7": "הספטימה", "6": "הסקסטה", "4": "הקוורטה" };
const memberHe = (m: string) => MEMBER_HE[m] ?? `ה־${ltr(m)}`;

const size = (d: number) => (Math.abs(d) === 1 ? "חצי טון" : "טון");
const way = (d: number) => `${size(d)} ${d > 0 ? "למעלה" : "למטה"}`;
const inBeats = (t: number) => (t <= 0.5 + 1e-6 ? "בעוד חצי פעמה" : t <= 1 + 1e-6 ? "בעוד פעמה" : t < 2 - 1e-6 ? "בעוד פעמה וחצי" : "בעוד שתי פעמות");
const CHORD_SAY: Record<string, string> = {
  "1": "הוא הכי יציב, והבס כבר אומר אותו.",
  "3": "הוא קובע אם האקורד מז׳ורי או מינורי, ולכן מי ששומע אותו שומע את ההרמוניה.",
  "7": "יחד עם הטרצה הוא מספר איזה אקורד זה.",
  "5": "הוא ממלא את האקורד בלי לשנות את הצבע שלו.",
};

export type Story = { title: string; kind: string; text: string };
export function storyOf(line: Note[], told: Told[], i: number, places: Place[]): Story {
  const n = line[i];
  const t = told[i];
  const place = places[t.place];
  const sym = ltr(showSymbol(place.sym));
  const goal = t.to === undefined ? null : line[t.to];
  const d = goal ? midiOf(goal.p) - midiOf(n.p) : 0;
  const to = goal ? nameHeOf(goal.p) : "";
  const before = line[i - 1];
  const step = before ? midiOf(n.p) - midiOf(before.p) : 0;
  const crossed = !!before && told[i - 1].place !== t.place && n.at - (before.at + before.dur) < 0.25 && Math.abs(step) <= 2 && !!step;
  const text = ((): string => {
    switch (t.role) {
      case "chord": return `${memberHe(t.member)} של ${sym}. ${crossed ? `האקורד התחלף, והקו זז רק ${size(step)}.` : CHORD_SAY[t.member] ?? "הוא חלק מהאקורד עצמו."}`;
      case "colour": return `${memberHe(t.member)} של ${sym}. הוא מוסיף לאקורד צבע ולא מתנגש בו, ולכן אפשר גם להישאר עליו.`;
      case "step": return goal ? `הוא שייך לסולם ולא לאקורד, וממשיך בצעד אל ${to}.` : "הוא שייך לסולם ולא לאקורד, ועובר בדרך.";
      case "tense": return `${memberHe(t.member)} של ${sym}. צליל ששונה בחצי טון ומגביר את המשיכה של הדומיננטה. ${goal ? `כאן הוא נפתר ${way(d)}, אל ${to}.` : "הוא לא נפתר מיד, והמתח נמשך."}`;
      case "near": return Math.abs(d) === 1 ? `${size(d)} ${d > 0 ? "מתחת ל" : "מעל "}${to}, ומוביל אליו. האוזן זוכרת את היעד.` : `בדרך אל ${to}, בחצאי טונים. האוזן זוכרת את היעד.`;
      case "wrap": return `אחד משני צלילים שמקיפים את ${to}: אחד מלמעלה ואחד מלמטה. הקו מראה לאן הוא הולך עוד לפני שהגיע.`;
      case "ahead": return `${memberHe(t.member)} של ${sym}, ${place.at - n.at > 1e-6 ? `שמגיע רק ${inBeats(place.at - n.at)}` : "האקורד הבא"}. הקו כבר שם, והליווי עוד לא.`;
      case "held": return `הוא נשאר מ־${ltr(showSymbol(places[t.place - 1].sym))}, ונפתר ${way(d)}, אל ${to}. הקו מאחר, והליווי כבר התחלף.`;
      default: return `הוא לא באקורד ${sym} ולא בסולם שלו, והוא לא ממשיך בצעד. אפשר לתת לו פתרון בחצי טון, ואפשר להשאיר אותו ככה.`;
    }
  })();
  return { title: nameOf(n.p), kind: ROLE_HE[t.role], text };
}

/** One thing worth hearing in this line. */
export function remark(s: Sum): string {
  if (s.total < 6) return "כתבו עוד כמה צלילים, וכאן תהיה השוואה לסולנים.";
  const pct = (k: Family) => Math.round((100 * s.of[k]) / s.total);
  const share = ([a, b]: [number, number]) => (b ? a / b : 0);
  if (s.of.free) return s.of.free === 1 ? "צליל אחד נשאר פתוח. הקישו עליו, או השאירו אותו אם ככה אתם רוצים." : `${s.of.free} צלילים נשארו פתוחים. הקישו עליהם, או השאירו אותם אם ככה אתם רוצים.`;
  if (pct("chord") >= 75) return "כמעט הכול צלילי אקורד. ההרמוניה ברורה, ויש מקום לגישות ולהקפות.";
  if (pct("chord") < 42) return "פחות מחצי מהצלילים שייכים לאקורד. הקו צבעוני, ותלוי בליווי יותר מהרגיל.";
  if (pct("lead") + pct("shift") < 5) return "הקו נשאר בתוך כל אקורד. נסו להגיע לאחד הצלילים בהקפה, או להקדים אקורד.";
  if (s.on[1] > 3 && s.off[1] > 3 && share(s.on) - share(s.off) > 0.35) return "על הפעמה יש כאן הרבה יותר צלילי אקורד מאשר ביניהן. נסו לנחות פעם אחת חצי פעמה לפני או אחרי.";
  return "חלוקה דומה לזו של סולנים. עכשיו האוזן קובעת.";
}
