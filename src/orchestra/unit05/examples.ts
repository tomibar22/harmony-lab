import type { Version } from "../lesson";
import { moveOctave } from "../engine/arrange";
import { ODE, ODE_HE } from "../tunes";

const TUNE = ODE.s.split("|").slice(0, 4).join("|");
const solo = (inst: string, oct: number, label: string, note: string, dyn = "mf"): Version => ({ label, meter: [4, 4], bpm: 92, credit: ODE_HE, parts: [{ inst, s: `${dyn} ${moveOctave(TUNE, oct)}`, solo: true }], note });

export const VIOLIN_HIGHS: Version[] = [
  solo("vn", -1, "על מיתר סול ורה", "המנגינה באוקטבה הנמוכה, *F#4–A4*, על המיתרים הנמוכים. חם, כהה ואינטימי."),
  solo("vn", 0, "על מיתר לה", "אוקטבה למעלה, *F#5–A5*. האזור השר של הכינור: פתוח, ברור וגמיש."),
  solo("vn", 1, "על מיתר מי", "עוד אוקטבה, *F#6–A6*. מבריק ונוצץ, כמעט שקוף. כאן כינור אחד נשמע מעל הרבה כלים."),
];

export const ALTO: Version[] = [
  solo("vn", -1, "כינור", "המנגינה בגובה *F#4–A4*, בכינור. זה האזור הנמוך שלו: הוא צריך מיתרים עבים ומצבים גבוהים."),
  solo("va", -1, "ויולה", "אותם צלילים בדיוק, בוויולה. כאן זה האמצע שלה, על מיתר רה ולה: *שר ומעט מאנפף*, עם צבע עמוק יותר. הקשיבו לגוון ולא לגובה."),
];

const FIGURE = "q. B4 e A4 q G4 F#4 | e G4 A4 B4 C5 h D5";
export const VIOLA_ROLE: Version[] = [
  { label: "באמצע", meter: [4, 4], bpm: 76, parts: [
      { inst: "vn", name: "כינור I", s: `mf ${FIGURE.replace(/(\D)(\d)/g, (_, a, d) => a + (Number(d) + 1))}` },
      { inst: "vn", name: "כינור II", s: "p e G4 B4 D5 B4 A4 C5 D5 C5 | G4 B4 D5 B4 B4 D5 F#5 D5" },
      { inst: "va", s: "p h D4 D4 | D4 F#4" },
      { inst: "vc", s: "p h G2 D3 | G2 D3" }],
    note: "התפקיד הרגיל של הוויולה: *צלילים ארוכים באמצע ההרמוניה*, מתחת לתנועה של הכינורות השניים. שקטה, אבל בלעדיה יש חור." },
  { label: "בחזית", meter: [4, 4], bpm: 76, parts: [
      { inst: "vn", name: "כינור I", s: "p h B4 B4 | B4 A4" },
      { inst: "vn", name: "כינור II", s: "p h G4 G4 | G4 F#4" },
      { inst: "va", s: `mf ${FIGURE.replace(/(\D)(\d)/g, (_, a, d) => a + (Number(d) - 1))}` },
      { inst: "vc", s: "p h G2 D3 | G2 D3" }],
    note: "אותה מנגינה, עכשיו *בוויולה*, באוקטבה הנמוכה, והכינורות מלווים מעליה בשקט. מנגינה בוויולה נשמעת אישית וקצת נוגה, ושווה לתת לה מקום משלה." },
];
