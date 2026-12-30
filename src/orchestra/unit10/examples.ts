import type { Version } from "../lesson";
import { moveOctave } from "../engine/arrange";
import { GRACE, GRACE_HE, ODE, ODE_HE } from "../tunes";

const TUNE = ODE.s.split("|").slice(0, 4).join("|");
const G = GRACE.s;
const v = (label: string, parts: Version["parts"], note: string, credit = ODE_HE, meter: [number, number] = [4, 4], bpm = 92, sig = 2): Version => ({ label, meter, bpm, sig, credit, parts, note });

export const FLUTE: Version[] = [
  v("נמוך", [{ inst: "fl", s: `mp ${moveOctave(TUNE, -1)}` }], "באוקטבה הנמוכה, *F#4–A4*: רך, נושם ומעט אפל. יפה מאוד לבד."),
  v("אמצע", [{ inst: "fl", s: `mf ${TUNE}` }], "אוקטבה למעלה: צלול, גמיש ונוח. כאן החליל עושה כמעט הכול."),
  v("גבוה", [{ inst: "fl", s: `f ${moveOctave(TUNE, 1)}` }], "עוד אוקטבה: *מבריק וחזק*. כאן החליל עובר מעל התזמורת."),
];

const PAD = (dyn: string) => [
  { inst: "vn", name: "כינורות", s: `${dyn} ${moveOctave(ODE.t.split("|").slice(0, 4).join("|"), 0)}` },
  { inst: "va", s: `${dyn} ${moveOctave(ODE.a.split("|").slice(0, 4).join("|"), -1)}` },
  { inst: "vc", s: `${dyn} ${ODE.b.split("|").slice(0, 4).join("|")}` },
];
export const COVERED: Version[] = [
  v("ליווי בפיאנו", [{ inst: "fl", s: `mf ${moveOctave(TUNE, -1)}` }, ...PAD("[sord] pp")], "החליל הנמוך מעל כלי קשת *בפיאניסימו, עם סורדינה*. הוא נשמע, אבל רק כי כל השאר שקט מאוד."),
  v("ליווי במף", [{ inst: "fl", s: `mf ${moveOctave(TUNE, -1)}` }, ...PAD("mf")], "אותו חליל, ואותו ליווי *במצו־פורטה*, באותו אזור. *החליל כמעט נעלם.* זו אחת הטעויות הנפוצות בתזמור: האזור הנמוך של החליל יפה, ואין לו כוח."),
  v("הפתרון", [{ inst: "fl", s: `mf ${TUNE}` }, ...PAD("mf")], "אותו ליווי, והחליל *אוקטבה למעלה*, מעל כלי הקשת ובאזור החזק שלו. עכשיו הוא בחזית."),
];

export const FAMILY: Version[] = [
  v("פיקולו", [{ inst: "picc", s: `mf ${moveOctave(TUNE, 1)}` }], "אוקטבה מעל החליל, וכתוב אוקטבה מתחת למה שנשמע. *צלול ונוקב*, ומעל הכול. לרוב הוא מכפיל קו אחר אוקטבה מעליו, ומוסיף לו ברק."),
  v("חליל אלט", [{ inst: "afl", s: `mp ${moveOctave(G, -1)}` }], "קוורטה מתחת לחליל, כתוב ב־G. *כהה, עטוף וחלומי*, אבל חלש מאוד. צריך סביבו שקט.", GRACE_HE, [3, 4], 76, 1),
];

export const OBOES: Version[] = [
  v("אבוב", [{ inst: "ob", s: `mf ${moveOctave(G, -1)}` }], "המנגינה באמצע של האבוב. *מרוכז, מתוק ומלא הבעה.* אבוב אחד נשמע גם מול תזמורת שלמה, ולכן הוא כלי של סולו.", GRACE_HE, [3, 4], 76, 1),
  v("קרן אנגלית", [{ inst: "eh", s: `mf ${moveOctave(G, -1)}` }], "אותם צלילים בדיוק, בקרן האנגלית: אבוב גדול, בחמישית מתחתיו, כתוב ב־F. *חם ועצוב יותר*, פחות חד. הפעמון העגול שבקצה מרכך את הצליל.", GRACE_HE, [3, 4], 76, 1),
];
