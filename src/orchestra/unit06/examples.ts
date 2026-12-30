import type { Version } from "../lesson";
import { moveOctave } from "../engine/arrange";
import { ODE, ODE_HE } from "../tunes";

const TUNE = ODE.s.split("|").slice(0, 4).join("|");

export const CELLO: Version[] = [
  { label: "מנגינה", meter: [4, 4], bpm: 88, credit: ODE_HE, parts: [{ inst: "vc", s: `mf ${moveOctave(TUNE, -1)}`, solo: true }], note: "המנגינה ב־*F#4–A4*, על מיתר לה של הצ׳לו: קול טנור מלא תשוקה. הרבה מנגינות גדולות של התזמורת נכתבו בדיוק לאזור הזה." },
  { label: "בס", meter: [4, 4], bpm: 88, credit: ODE_HE, parts: [{ inst: "vc", s: `mf ${ODE.b.split("|").slice(0, 4).join("|")}`, solo: true }], note: "הקו התחתון של אותו קטע. כאן הצ׳לו הוא *בס*: עמוק, יציב ומלא." },
];

const BASS = ODE.b.split("|").slice(0, 4).join("|");
export const FLOOR: Version[] = [
  { label: "צ׳לו לבד", meter: [4, 4], bpm: 88, credit: ODE_HE, parts: [{ inst: "vn", name: "כינור I", s: `mf ${TUNE}` }, { inst: "vn", name: "כינור II", s: `mf ${ODE.a.split("|").slice(0, 4).join("|")}` }, { inst: "va", s: `mf ${ODE.t.split("|").slice(0, 4).join("|")}` }, { inst: "vc", s: `mf ${BASS}` }],
    note: "כלי קשת בלי קונטרבס. הבס נשמע, אבל *חסר לו משקל*: כמו בית בלי יסודות." },
  { label: "עם קונטרבס", meter: [4, 4], bpm: 88, credit: ODE_HE, parts: [{ inst: "vn", name: "כינור I", s: `mf ${TUNE}` }, { inst: "vn", name: "כינור II", s: `mf ${ODE.a.split("|").slice(0, 4).join("|")}` }, { inst: "va", s: `mf ${ODE.t.split("|").slice(0, 4).join("|")}` }, { inst: "vc", s: `mf ${BASS}` }, { inst: "cb", s: `mf ${moveOctave(BASS, -1)}` }],
    note: "הקונטרבס מכפיל את הצ׳לו *אוקטבה מתחת*. ההבדל לא רק בגובה: כל המרקם נעשה רחב ועמוק יותר. כך כותבים את הבס כמעט תמיד בתזמורת הקלאסית." },
  { label: "פיציקטו", meter: [4, 4], bpm: 88, credit: ODE_HE, parts: [{ inst: "vn", name: "כינור I", s: `mf ${TUNE}` }, { inst: "vn", name: "כינור II", s: `p ${ODE.a.split("|").slice(0, 4).join("|")}` }, { inst: "va", s: `p ${ODE.t.split("|").slice(0, 4).join("|")}` }, { inst: "cb", s: `[pizz] mf ${moveOctave(BASS, -1)}` }],
    note: "בלי צ׳לו, והקונטרבס בפיציקטו. הבס נעשה *קליל וקופצני*, והוא מסמן את הפעמות במקום להחזיק אותן." },
];
