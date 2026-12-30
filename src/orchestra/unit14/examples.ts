import type { Version } from "../lesson";
import { moveOctave } from "../engine/arrange";
import { GRACE, GRACE_HE, ODE, ODE_HE } from "../tunes";

const G = GRACE.s;
export const HORN: Version[] = [
  { label: "מנגינה", meter: [3, 4], bpm: 72, sig: 1, credit: GRACE_HE, parts: [{ inst: "hn", s: `mp ${moveOctave(G, -1)}` }], note: "באמצע שלה, *D4–D5*, הקרן עגולה, אצילית וחמה. רוב הסולואים הגדולים שלה נמצאים כאן." },
  { label: "חמישיות של קרנות", meter: [4, 4], bpm: 80, sig: -1, parts: [{ inst: "hn", name: "קרן I", s: "mf q A4 G4 h F4 | q C5 A4 h F4" }, { inst: "hn", name: "קרן II", s: "mf q F4 C4 h A3 | q A4 F4 h A3" }],
    note: "טרצה, קווינטה, סקסטה: שני קולות שבנויים רק מצלילים של הקרן הטבעית. הצליל הזה, של ציד ושל יער, נשאר צמוד לקרן גם אחרי שהומצאו שסתומים." },
  { label: "ארבע קרנות", meter: [4, 4], bpm: 60, sig: -1, parts: [
      { inst: "hn", name: "קרן I", s: "p h C5 D5 | w C5" }, { inst: "hn", name: "קרן II", s: "p h F4 Bb4 | w A4" },
      { inst: "hn", name: "קרן III", s: "p h A4 F4 | w F4" }, { inst: "hn", name: "קרן IV", s: "p h C4 D4 | w C4" }],
    note: "ארבע קרנות הן בעצם *שני זוגות*: I ו־II, III ו־IV. בכל זוג הראשון גבוה והשני נמוך. לכן באקורד, הזוגות *שזורים*: קרן I למעלה, III מתחתיה, ואז II, ו־IV בתחתית. מקהלה רכה ומלאה." },
];

const TUNE = ODE.s.split("|").slice(0, 4).join("|");
export const TRUMPET: Version[] = [
  { label: "תרועה", meter: [4, 4], bpm: 104, parts: [{ inst: "tpt", s: "f q G4 e G4 G4 q C5 E5 | h G5 E5 | q C5 e C5 C5 q E5 G5 | w C5" }], note: "צלילי האקורד, בלשון מהירה ובמבטא חד: הצליל המקורי של החצוצרה, מימי הפרשים והטקסים." },
  { label: "שירה", meter: [3, 4], bpm: 72, sig: 1, credit: GRACE_HE, parts: [{ inst: "tpt", s: `mp ${moveOctave(G, -1)}` }], note: "אותה חצוצרה, בפיאנו ובלגטו. *רכה וחמה*, כמעט כמו קרן. בנגינה שקטה החצוצרה מפתיעה." },
  { label: "גבוה", meter: [4, 4], bpm: 92, sig: 2, credit: ODE_HE, parts: [{ inst: "tpt", s: `f ${TUNE}` }], note: "באזור הגבוה, *F#5–A5*: זוהרת ומתוחה. בפורטה היא שולטת בכל התזמורת." },
];
