import type { Version } from "../lesson";
import { arrange, bars, moveOctave } from "../engine/arrange";
import { GRACE, GRACE_HE, ODE, ODE_HE } from "../tunes";

export const CHORALE: Version[] = [
  { label: "חמישיית כלי מתכת", credit: GRACE_HE, ...arrange(GRACE, { s: [{ inst: "tpt", oct: -1, dyn: "mf" }], a: [{ inst: "hn", oct: -1, dyn: "mf" }], t: [{ inst: "tbn", dyn: "mf" }], b: [{ inst: "tba", dyn: "mf" }] }),
    note: "חצוצרה, קרן, טרומבון וטובה, כל הקטע אוקטבה למטה כדי שיתאים לכלים. *מלא ואחיד*: לכלי המתכת יש צבע משותף, כמעט כמו לכלי הקשת." },
  { label: "קבוצת המתכת של התזמורת", credit: GRACE_HE, ...arrange(GRACE, {
      s: [{ inst: "tpt", oct: -1, dyn: "mf" }], a: [{ inst: "hn", oct: -1, dyn: "mp" }, { inst: "tpt", oct: -1, dyn: "mp", name: "חצוצרה II" }],
      t: [{ inst: "hn", oct: -1, dyn: "mp", name: "קרן II" }, { inst: "tbn", dyn: "mp" }], b: [{ inst: "tbn", dyn: "mp", name: "טרומבון II" }, { inst: "tba", oct: -1, dyn: "mp" }] }),
    note: "שתי חצוצרות, שתי קרנות, שני טרומבונים וטובה. כל קול מנוגן בשני צבעים, והטובה מוסיפה אוקטבה מתחת. *עשיר וחגיגי*. שימו לב לדינמיקה: מי שלא מנגן את המנגינה מנגן מצו־פיאנו." },
];

const TUNE = ODE.s.split("|").slice(0, 4).join("|");
const A = ODE.a.split("|").slice(0, 4).join("|");
const T = ODE.t.split("|").slice(0, 4).join("|");
const B = ODE.b.split("|").slice(0, 4).join("|");
const inner = (line: string) => `e ${line.split("|").map((b) => { let d = 1; return b.trim().split(/\s+/).flatMap((t) => (t === "q" ? ((d = 1), []) : t === "h" ? ((d = 2), []) : t === "q." ? ((d = 1.5), []) : t === "e" ? ((d = 0.5), []) : Array.from({ length: d * 2 }, () => t))).join(" "); }).join(" | ")}`;

export const MELODY: Version[] = [
  { label: "קרנות במנגינה", meter: [4, 4], bpm: 88, sig: 2, credit: ODE_HE, parts: [
      { inst: "hn", name: "קרנות I–IV", players: 4, s: `f ${moveOctave(TUNE, -1)}` },
      { inst: "vn", name: "כינורות", s: `p ${inner(A)}` }, { inst: "va", s: `p ${inner(T)}` },
      { inst: "vc", s: `[pizz] mf ${B}` }, { inst: "cb", s: `[pizz] mf ${moveOctave(B, -1)}` }],
    note: "ארבע קרנות באוניסון שרות את המנגינה, וכלי הקשת מלווים בשמיניות. *ארבע קרנות יחד הן קול גדול וחם*, שעובר בקלות מעל ליווי של כלי קשת." },
  { label: "טרומבונים באוקטבות", meter: [4, 4], bpm: 88, sig: 2, credit: ODE_HE, parts: [
      { inst: "tbn", name: "טרומבון I", s: `mf ${moveOctave(TUNE, -2)}` }, { inst: "btbn", s: `mf ${moveOctave(TUNE, -3)}` },
      { inst: "vn", name: "כינורות", s: `[trem] p ${A}` }, { inst: "va", s: `[trem] p ${T}` }],
    note: "המנגינה בטרומבון ובטרומבון בס, באוקטבות, מתחת לטרמולו של כלי קשת. *חגיגי, כבד ומעט מאיים*." },
];

const ROUND = "q C5 D5 E5 C5 | C5 D5 E5 C5 | E5 F5 h G5 | q E5 F5 h G5 | e G5 A5 G5 F5 q E5 C5 | e G5 A5 G5 F5 q E5 C5 | q C5 G4 h C5 | q C5 G4 h C5";
const rest = (n: number) => Array.from({ length: n }, () => "w -").join(" | ");
const enter = (k: number, oct: number) => [k ? rest(2 * k) : "", moveOctave(ROUND, oct), k < 3 ? rest(2 * (3 - k)) : ""].filter(Boolean).join(" | ");
export const CANON: Version[] = [
  { label: "קנון לכלי מתכת", meter: [4, 4], bpm: 120, credit: "״פרר ז׳אק״, שיר עם צרפתי", parts: [
      { inst: "tpt", s: `mf ${enter(0, 0)}` }, { inst: "hn", s: `mf ${enter(1, -1)}` }, { inst: "tbn", s: `mf ${enter(2, -2)}` }, { inst: "tba", s: `mf ${enter(3, -3)}` }],
    note: "כאן הכלים *קרובים בצבע*, כמו בכלי הקשת, ולכן הגובה הוא שמבדיל ביניהם. כל כניסה אוקטבה מתחת לקודמת." },
];

const FOUR = bars(ODE, 0, 4);
export const CLIMAX: Version[] = [
  { label: "שיא", credit: ODE_HE, ...(() => {
      const s = arrange(FOUR, {
        s: [{ inst: "fl", dyn: "ff" }, { inst: "ob", dyn: "ff" }, { inst: "tpt", dyn: "ff" }, { inst: "vn", dyn: "ff" }, { inst: "vn", oct: -1, dyn: "ff" }],
        a: [{ inst: "cl", dyn: "ff" }, { inst: "hn", dyn: "ff" }, { inst: "tpt", dyn: "f" }],
        t: [{ inst: "hn", dyn: "ff" }, { inst: "tbn", dyn: "ff" }, { inst: "va", dyn: "ff" }],
        b: [{ inst: "bn", dyn: "ff" }, { inst: "tbn", dyn: "ff" }, { inst: "tba", dyn: "ff" }, { inst: "vc", dyn: "ff" }, { inst: "cb", oct: -1, dyn: "ff" }],
      });
      s.parts.splice(s.parts.findIndex((p) => p.inst === "vn"), 0, { inst: "timp", s: "[trem] ff w D3 | h D3 A2 | w D3 | h D3 A2" });
      return s;
    })(),
    note: "כל כלי המתכת בפורטיסימו, עם הטימפני ברעם, וכל התזמורת סביבם. כלי המתכת הם *המנוע של השיא*: כשהם נכנסים בכוח, שום דבר אחר כמעט לא משנה." },
];
