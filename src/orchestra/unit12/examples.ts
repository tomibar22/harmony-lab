import type { Version } from "../lesson";
import { arrange, moveOctave } from "../engine/arrange";
import { GRACE, GRACE_HE, ODE, ODE_HE } from "../tunes";

export const CHORALE: Version[] = [
  { label: "כל קול בצבע אחר", credit: GRACE_HE, ...arrange(GRACE, { s: [{ inst: "fl", dyn: "mf" }], a: [{ inst: "ob", dyn: "mf" }], t: [{ inst: "cl", dyn: "mf" }], b: [{ inst: "bn", dyn: "mf" }] }),
    note: "חליל, אבוב, קלרינט ובסון. כל קול נשמע בבירור, אבל *האקורד לא מתמזג*: האבוב באמצע בולט יותר מהחליל שמעליו." },
  { label: "בזוגות", credit: GRACE_HE, ...arrange(GRACE, { s: [{ inst: "fl", dyn: "mf" }, { inst: "ob", dyn: "mp" }], a: [{ inst: "cl", dyn: "mp" }], t: [{ inst: "cl", dyn: "mp" }], b: [{ inst: "bn", dyn: "mf" }] }),
    note: "האבוב מכפיל את החליל במנגינה, ושני קלרינטים, מאותו צבע, ממלאים את האמצע. *המנגינה ברורה, והאמצע מתמזג*. שימו לב לדינמיקה: האבוב בפיאנו, כדי לא לכסות את החליל." },
];

const ROUND = "q C5 D5 E5 C5 | C5 D5 E5 C5 | E5 F5 h G5 | q E5 F5 h G5 | e G5 A5 G5 F5 q E5 C5 | e G5 A5 G5 F5 q E5 C5 | q C5 G4 h C5 | q C5 G4 h C5";
const rest = (n: number) => Array.from({ length: n }, () => "w -").join(" | ");
const enter = (k: number, oct: number) => [k ? rest(2 * k) : "", moveOctave(ROUND, oct), k < 3 ? rest(2 * (3 - k)) : ""].filter(Boolean).join(" | ");
export const CANON: Version[] = [
  { label: "קנון לכלי עץ", meter: [4, 4], bpm: 132, credit: "״פרר ז׳אק״, שיר עם צרפתי", parts: [
      { inst: "fl", s: `mf ${enter(0, 1)}` }, { inst: "ob", s: `mf ${enter(1, 0)}` }, { inst: "cl", s: `mf ${enter(2, -1)}` }, { inst: "bn", s: `mf ${enter(3, -2)}` }],
    note: "אותו קנון שניגנו כלי הקשת ביחידה 8. כאן *כל כניסה בצבע אחר*, ולכן קל מאוד לעקוב אחרי כל קול, גם כשכולם מנגנים. בקונטרפונקט, ההבדלים בין כלי העץ הם יתרון." },
];

const TUNE = ODE.s.split("|").slice(0, 4).join("|");
const d = (label: string, extra: { inst: string; oct?: number; dyn?: string }[], note: string): Version => ({
  label, meter: [4, 4], bpm: 92, sig: 2, credit: ODE_HE, note,
  parts: [...extra.map((x) => ({ inst: x.inst, s: `${x.dyn ?? "mf"} ${moveOctave(TUNE, x.oct ?? 0)}` })), { inst: "vn", name: "כינורות", s: `mf ${TUNE}` }],
});
export const DOUBLE: Version[] = [
  d("כינורות לבד", [], "המנגינה בכינורות בלבד: חלקה ושרה."),
  d("ועם חליל", [{ inst: "fl" }], "החליל מכפיל את הכינורות *באוניסון*. כמעט לא שומעים אותו לבד, אבל הצליל נעשה רך וזוהר יותר."),
  d("ועם אבוב", [{ inst: "ob" }], "האבוב באוניסון: *הצבע משתנה לגמרי*. לאבוב יש צבע חזק כל כך שהוא צובע את כל הקבוצה."),
  d("וחליל באוקטבה", [{ inst: "fl", oct: 1 }], "החליל *אוקטבה מעל* הכינורות. עכשיו יש למנגינה ברק, והיא נשמעת גבוהה ורחבה יותר. אחת ההכפלות הנפוצות ביותר בתזמורת."),
];
