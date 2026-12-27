import { SalsaRoad, montunoMusic } from "../engine/montuno";
import type { Example } from "../lesson";

const TOP = ["s" as const];
const LOW = ["b" as const];
const SALSA = { meter: [4, 4] as [number, number], bpm: 150, count: true as const };
/** where the hands strike when the side of two comes first */
const TWO_THREE = [[1, 2, 2.5, 3.5, 4.5], [1.5, 2.5, 3.5, 4.5]];
const [A, B] = ["E4+G4+A4+D5", "D4+F4+A4+D5"];

export const SIDES: Example[] = [
  { label: "2–3", ...SALSA, clave: "2-3", s: `q - ${A} ${A} - | q. ${B} e ${B}~ q ${B} ${B}`, b: "w C3 | Bb2", changes: "C6 | Bbmaj7", is: [{ rule: "strikes", at: [[2, 3], [1, 2.5, 4]], voices: TOP }], note: "קודם שתי נגיעות על הפעמות, *2 ו־3*. אחר כך שלוש: *1, אחרי 2, ו־4*. האקורדים נופלים בדיוק על הקלאבה." },
  { label: "3–2", ...SALSA, clave: "3-2", s: `q. ${A} e ${A}~ q ${A} ${A} | q - ${B} ${B} -`, b: "w C3 | Bb2", changes: "C6 | Bbmaj7", is: [{ rule: "strikes", at: [[1, 2.5, 4], [2, 3]], voices: TOP }], note: "אותו מעגל, מתחיל מהצד השני. ההרמוניה לא זזה, והקלאבה כן. לכן נגן שואל לפני שמתחילים רק שאלה אחת: *שתיים־שלוש, או שלוש־שתיים?*" },
];

const ONE: SalsaRoad = { he: "", say: "", halves: [0, 1, 2, 3].map(() => ({ sym: "C6", outer: "G4", inner: "C5 E5" })) };
const TWO: SalsaRoad = { he: "", say: "", sig: -1, halves: [{ sym: "Gm7", outer: "D4", inner: "F4 Bb4" }, { sym: "Gm7", outer: "D4", inner: "F4 Bb4" }, { sym: "C7", outer: "C4", inner: "E4 Bb4" }, { sym: "C7", outer: "C4", inner: "E4 Bb4" }] };
const LINE: SalsaRoad = { he: "", say: "", halves: [{ sym: "Dm7", outer: "D4", inner: "F4 A4" }, { sym: "Dm7", outer: "C#4", inner: "F4 A4" }, { sym: "G7", outer: "C4", inner: "F4 G4" }, { sym: "G7", outer: "B3", inner: "F4 G4" }] };
const POP: SalsaRoad = { he: "", say: "", sig: -1, halves: [{ sym: "F", outer: "F4", inner: "A4 C5" }, { sym: "Bb", outer: "F4", inner: "Bb4 D5" }, { sym: "C7", outer: "E4", inner: "Bb4 C5" }, { sym: "Bb", outer: "F4", inner: "Bb4 D5" }] };

export const FIGURE: Example[] = [
  { label: "אקורד אחד", ...montunoMusic(ONE, "2-3", "double"), is: [{ rule: "strikes", at: TWO_THREE, voices: TOP }], note: "תשע נגיעות. שתי הראשונות על הפעמה, *וכל השאר בין הפעמות*. הידיים מתחלפות בין אוקטבה לבין שני הצלילים שבתוכה, ולכן שומעים גם קצב וגם אקורד." },
  { label: "שני אקורדים", ...montunoMusic(TWO, "2-3", "double"), is: [{ rule: "strikes", at: TWO_THREE, voices: TOP }, { rule: "fits", loose: true }], note: "האוקטבה יורדת מרה לדו, ומבפנים פה יורדת למי. C7 נכנס *אחרי 4*, חצי פעמה לפני התיבה שלו, וכך גם Gm7 בסוף." },
  { label: "קו שיורד", ...montunoMusic(LINE, "2-3", "double"), is: [{ rule: "strikes", at: TWO_THREE, voices: TOP }], note: "הצלילים הפנימיים כמעט לא משתנים, והאוקטבה יורדת *רה, דו♯, דו, סי*. הקו הזה הוא אחד הסימנים המוכרים של הסגנון." },
];

const beat = (b: string): Example["b"] => b;
export const BASS: Example[] = [
  { label: "על הפעמה", ...montunoMusic(POP, "2-3", "bass"), b: beat("h F2 Bb2 | C3 Bb2"), is: [{ rule: "strikes", at: [[1, 3]], voices: LOW }], note: "שורש על 1 ועל 3. הכול נכון, והכול יושב. הרגליים לא רוצות לזוז." },
  { label: "מקדים", ...montunoMusic(POP, "2-3", "bass"), is: [{ rule: "strikes", at: [[1, 2.5, 4], [2.5, 4]], voices: LOW }], note: "אחרי הצליל הראשון הבס כבר לא נוגע ב־1. הוא מנגן *אחרי 2* ו*על 4*, ושם הוא אומר מראש את השורש של התיבה הבאה. כאילו מישהו משך את השטיח קדימה." },
];

const WRONG = montunoMusic(TWO, "3-2", "double");
export const FACING: Example[] = [
  { label: "עם הקלאבה", ...montunoMusic({ ...TWO, halves: TWO.halves.map((h) => ({ ...h })) }, "2-3", "bass"), is: [{ rule: "strikes", at: TWO_THREE, voices: TOP }], note: "קלאבה 2–3, ומונטונו 2–3. הנגיעות שעל הפעמה והצד של השתיים נמצאים באותה תיבה." },
  { label: "נגד הקלאבה", ...montunoMusic(TWO, "3-2", "bass"), s: WRONG.s, clave: "2-3", breaks: "strikes", is: [{ rule: "strikes", at: TWO_THREE, voices: TOP }], note: "הקלאבה אותה קלאבה, והידיים התחילו מהצד השני. אף צליל לא שגוי, ובכל זאת משהו מועד. בלהקה קוראים לזה *קרוס*: כולם מרגישים, ומסתכלים על הפסנתרן." },
];
