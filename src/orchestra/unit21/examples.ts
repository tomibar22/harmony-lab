import type { Version } from "../lesson";
import { ODE, ODE_HE } from "../tunes";

const cut = (l: string) => l.split("|").slice(0, 4).join("|");
const S = cut(ODE.s), T = cut(ODE.t), B = cut(ODE.b);

export const SPECIAL: Version[] = [
  { label: "סְפורצנדו", meter: [4, 4], bpm: 92, sig: 2, credit: ODE_HE, parts: [
      { inst: "vn", name: "כינורות", s: `mf ${S}` }, { inst: "hn", s: "sfz w D4 | p w - | sfz w D4 | p w -" }, { inst: "va", s: `p ${T}` }, { inst: "vc", s: `p ${B}` }],
    note: "*sfz*: מכה חזקה ופתאומית בהתחלת צליל, ומיד שקט. הקרן מדגישה כך את תחילת המשפט ואת אמצעו." },
  { label: "לצבוע צליל", meter: [4, 4], bpm: 92, sig: 2, credit: ODE_HE, parts: [
      { inst: "vn", name: "כינורות", s: `mf ${S}` }, { inst: "fl", s: "w - | w - | w - | h - E6" }, { inst: "va", s: `p ${T}` }, { inst: "vc", s: `p ${B}` }],
    note: "החליל נכנס *רק על הצליל האחרון*, אוקטבה מעליו. צליל אחד שמקבל צבע חדש נשמע כמו נקודת אור בסוף המשפט." },
  { label: "העברה", meter: [4, 4], bpm: 92, sig: 2, credit: ODE_HE, parts: [
      { inst: "ob", s: `mf ${S.split("|").slice(0, 2).join("|")} | w - | w -` }, { inst: "cl", s: `w - | w - | mf ${S.split("|").slice(2, 4).join("|").replace(/^\s*/, "q ")}` },
      { inst: "va", s: `p ${T}` }, { inst: "vc", s: `p ${B}` }],
    note: "המנגינה *עוברת מכלי לכלי*: שתי תיבות באבוב, שתיים בקלרינט. כשהמעבר חלק והכלים קרובים בגובה, נשמע קו אחד שמחליף צבע באמצע." },
];
