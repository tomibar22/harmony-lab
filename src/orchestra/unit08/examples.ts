import type { Version } from "../lesson";
import { arrange, bars, moveOctave } from "../engine/arrange";
import { ODE, ODE_HE } from "../tunes";

const FOUR = bars(ODE, 0, 4);
const rep = (n: number, x: string) => Array.from({ length: n }, () => x).join(" ");

export const SPACING: Version[] = [
  { label: "רביעייה", credit: ODE_HE, ...arrange(FOUR, { s: [{ inst: "vn", dyn: "mf" }], a: [{ inst: "vn", dyn: "mf" }], t: [{ inst: "va", dyn: "mf" }], b: [{ inst: "vc", dyn: "mf" }] }),
    note: "ארבעה קולות, ארבע קבוצות. צפוף, מאוזן ושקוף, כמו *רביעיית מיתרים גדולה*." },
  { label: "עם בס באוקטבה", credit: ODE_HE, ...arrange(FOUR, { s: [{ inst: "vn", dyn: "mf" }], a: [{ inst: "vn", dyn: "mf" }], t: [{ inst: "va", dyn: "mf" }], b: [{ inst: "vc", dyn: "mf" }, { inst: "cb", oct: -1, dyn: "mf" }] }),
    note: "הקונטרבס מוסיף אוקטבה מתחת לבס. *הרווח הגדול נמצא למטה*, כמו בסדרת העליונים, ולכן זה נשמע טבעי ומלא." },
  { label: "מנגינה באוקטבות", credit: ODE_HE, ...arrange(FOUR, { s: [{ inst: "vn", dyn: "f" }, { inst: "vn", oct: -1, dyn: "f" }], t: [{ inst: "va", dyn: "mf" }], b: [{ inst: "vc", dyn: "mf" }, { inst: "cb", oct: -1, dyn: "mf" }] }),
    note: "הכינורות השניים מכפילים את הראשונים *אוקטבה מתחת*. המנגינה חזקה וברורה הרבה יותר. המחיר: קול האלט נעלם, וההרמוניה דלה יותר. זה הטרייד־אוף הקבוע של התזמור." },
];

const BASS = ODE.b.split("|").slice(0, 4).join("|");
/** the inner voices as repeated eighths: a quarter of the source becomes two, a half four */
const inner = (line: string) => {
  return `e ${line.split("|").map((b) => {
    let dur = 1;
    return b.trim().split(/\s+/).flatMap((t) => {
      if (t === "q") { dur = 1; return []; }
      if (t === "h") { dur = 2; return []; }
      return Array.from({ length: dur * 2 }, () => t);
    }).join(" ");
  }).join(" | ")}`;
};

export const LAYERS: Version[] = [
  { label: "מנגינה וליווי", meter: [4, 4], bpm: 88, credit: ODE_HE, parts: [
      { inst: "vn", name: "כינור I", s: "mf q (F#5 F#5 G5 A5 | A5 G5 F#5 E5 | D5 D5 E5 F#5 | q. F#5 e E5 h E5)" },
      { inst: "vn", name: "כינור II", s: `p ${inner(ODE.a.split("|").slice(0, 4).join("|"))}` },
      { inst: "va", s: `p ${inner(ODE.t.split("|").slice(0, 4).join("|"))}` },
      { inst: "vc", s: `[pizz] mf ${BASS}` },
      { inst: "cb", s: `[pizz] mf ${moveOctave(BASS, -1)}` }],
    note: "שלוש שכבות. *קדמה*: המנגינה בכינורות הראשונים, בלגטו ובמף. *אמצע*: הכינורות השניים והוויולות חוזרים על צלילי האקורד בשמיניות, בפיאנו. *רקע*: הבס בפיציקטו. כל שכבה שונה מהאחרות בקצב, באופן הנגינה ובדינמיקה, ולכן כל אחת נשמעת לחוד." },
];

const ROUND = "q C5 D5 E5 C5 | C5 D5 E5 C5 | E5 F5 h G5 | q E5 F5 h G5 | e G5 A5 G5 F5 q E5 C5 | e G5 A5 G5 F5 q E5 C5 | q C5 G4 h C5 | q C5 G4 h C5";
const enter = (k: number, oct: number) => `${rep(2 * k, "w -").replace(/w - /g, "w - | ").replace(/\| $/, "")}${k ? " | " : ""}${moveOctave(ROUND, oct)}${k < 3 ? ` | ${rep(2 * (3 - k), "w -").replace(/w - /g, "w - | ").replace(/\| $/, "")}` : ""}`;
export const CANON: Version[] = [
  { label: "קנון", meter: [4, 4], bpm: 132, credit: "״פרר ז׳אק״, שיר עם צרפתי", parts: [
      { inst: "vn", name: "כינור I", s: `mf ${enter(0, 0)}` },
      { inst: "vn", name: "כינור II", s: `mf ${enter(1, 0)}` },
      { inst: "va", s: `mf ${enter(2, -1)}` },
      { inst: "vc", s: `mf ${enter(3, -2)}` }],
    note: "כתיבה קונטרפונקטית: *כל קבוצה עצמאית*, וכולן שוות. כל כניסה באה באזור אחר, ולכן אפשר לעקוב אחרי כל קול גם כשכולם מנגנים. הקישו על שם של קבוצה כדי לשמוע אותה לבד." },
];

const RH = "q E5 G5 F5 D5 | h C5 E5 | q D5 F5 E5 C5 | h B4 G4";
const ALB = { C: "C4 G4 E4 G4", G7: "B3 F4 D4 F4", G: "B3 G4 D4 G4" };
const LH = `e ${ALB.C} ${ALB.G7} | ${ALB.C} ${ALB.C} | ${ALB.G7} ${ALB.C} | ${ALB.G} ${ALB.G}`;
export const PIANO: Version[] = [
  { label: "בפסנתר", meter: [4, 4], bpm: 104, credit: "קטע קצר שנכתב לספר, בסגנון קלאסי", parts: [{ inst: "pno", hand: "r", s: `mf ${RH}` }, { inst: "pno", hand: "l", s: `p ${LH}` }],
    note: "מנגינה ביד ימין, ו*בס אלברטי* ביד שמאל: אקורד שבור שחוזר על עצמו. בפסנתר הוא נשמע טבעי, כי הקלידים קרובים זה לזה." },
  { label: "מילה במילה", meter: [4, 4], bpm: 104, parts: [{ inst: "vn", s: `mf ${RH}` }, { inst: "va", s: `p ${LH}` }],
    note: "אותם צלילים בדיוק, לכינור ולוויולה. זה עובד, אבל הוויולה *קופצת בין מיתרים* בלי הפסקה, ואין שום בס. מה שנוח לאצבעות של פסנתרן, לא תמיד נוח לקשת." },
  { label: "בשפה של כלי הקשת", meter: [4, 4], bpm: 104, parts: [
      { inst: "vn", name: "כינור I", s: `mf ${RH}` },
      { inst: "vn", name: "כינור II", s: `p e ${rep(4, "E4")} ${rep(4, "F4")} | ${rep(8, "E4")} | ${rep(4, "F4")} ${rep(4, "E4")} | ${rep(8, "D4")}` },
      { inst: "va", s: `p e ${rep(4, "C4")} ${rep(4, "B3")} | ${rep(8, "C4")} | ${rep(4, "B3")} ${rep(4, "C4")} | ${rep(8, "B3")}` },
      { inst: "vc", s: "[pizz] mf q C3 - G2 - | C3 - C3 - | G2 - C3 - | G2 - G2 -" },
      { inst: "cb", s: "[pizz] mf q C2 - G1 - | C2 - C2 - | G1 - C2 - | G1 - G1 -" }],
    note: "את האקורד השבור מחלקים: *הכינורות השניים והוויולות* חוזרים על צלילי האקורד בשמיניות, כל אחד על מיתר אחד, ו*הבס* מקבל קו משלו, בפיציקטו. אותה הרמוניה, אותה תנועה, ושום קפיצה מביכה. זה תזמור: לא להעתיק צלילים, אלא לתרגם רעיון." },
];
