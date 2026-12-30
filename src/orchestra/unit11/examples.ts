import type { Version } from "../lesson";
import { moveOctave } from "../engine/arrange";
import { GRACE, GRACE_HE, ODE, ODE_HE } from "../tunes";

const G = GRACE.s;
const g = (label: string, inst: string, oct: number, note: string, dyn = "mf"): Version => ({ label, meter: [3, 4], bpm: 76, sig: 1, credit: GRACE_HE, parts: [{ inst, s: `${dyn} ${moveOctave(G, oct)}` }], note });

export const CLARINET: Version[] = [
  g("שלומו", "cl", -2, "האזור הנמוך, *D3–D4*: כהה, עשיר ועמוק, ונשמע אפילו בפיאניסימו. השם בא מכלי עממי ישן, אבי הקלרינט.", "p"),
  g("אמצע", "cl", -1, "אוקטבה למעלה. המנגינה עוברת דרך *צלילי הגרון*, סביב G4–A4 הנשמעים: שימו לב איך כמה צלילים נשמעים חיוורים יותר מהשאר."),
  g("קלרינו", "cl", 0, "עוד אוקטבה, *D5–D6*: בהיר, שר וגמיש. ככל שהקו עולה לקצה, הוא נעשה חודר."),
];

export const CLARINETS: Version[] = [
  g("קלרינט ב־E♭", "ebcl", 0, "קלרינט קטן, טרצה קטנה מעל הקלרינט הרגיל. *חריף וחצוף*. ברליוז השתמש בו כדי ללעוג למנגינה של האהובה בסימפוניה הפנטסטית."),
  g("בס קלרינט", "bcl", -3, "אוקטבה מתחת לקלרינט, כתוב נונה מעל מה שנשמע. *עמוק, קטיפתי ומעט מאיים*: בס רך שיודע גם לשיר."),
  g("סקסופון אלט", "asax", -1, "קנה יחיד וצינור חרוטי ממתכת. *חם, קולי וגמיש*, וחזק יותר מכלי העץ האחרים. בתזמורת הוא אורח, בדרך כלל בשביל צבע מסוים."),
];

const BASS = ODE.b.split("|").slice(0, 4).join("|");
export const BASSOON: Version[] = [
  { label: "בס", meter: [4, 4], bpm: 92, sig: 2, credit: ODE_HE, parts: [{ inst: "bn", s: `mf ${BASS}` }], note: "הבסון כבס של כלי העץ: *ברור, קנים ומעט יבש*. הוא מחזיק את כלי העץ כמו שהצ׳לו מחזיק את כלי הקשת." },
  { label: "מנגינה", meter: [3, 4], bpm: 76, sig: 1, credit: GRACE_HE, parts: [{ inst: "bn", s: `mp ${moveOctave(G, -2)}` }], note: "באמצע שלו הבסון *רך, עדין ומעט עצוב*. הוא גם יכול להיות מצחיק, בסטקטו: כך הוא מטאטא ב״שוליית הקוסם״ של דוקא." },
  { label: "קונטרבסון", meter: [4, 4], bpm: 92, sig: 2, credit: ODE_HE, parts: [{ inst: "cbn", s: `mf ${moveOctave(BASS, -1)}` }], note: "אוקטבה מתחת לבסון, וכתוב אוקטבה מעל מה שנשמע. *העומק הכי נמוך בתזמורת*: הוא לא שר, הוא מחזק בס." },
];
