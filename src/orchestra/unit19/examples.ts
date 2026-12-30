import type { Version } from "../lesson";
import { arrange, bars, moveOctave } from "../engine/arrange";
import { ODE, ODE_HE } from "../tunes";

const TUNE = ODE.s.split("|").slice(0, 4).join("|");
const B = ODE.b.split("|").slice(0, 4).join("|");
const chords = (vs: string[]) => {
  // the voices of the chorale as chords on one staff, column by column
  const cols = vs.map((v) => v.split(/\s+/));
  return cols[0].map((t, k) => (/^[A-G]/.test(t) ? cols.map((c) => c[k]).join("+") : t)).join(" ");
};
const TWO = bars(ODE, 0, 2);

export const KEYS: Version[] = [
  { label: "צ׳לסטה", meter: [4, 4], bpm: 92, sig: 2, credit: ODE_HE, parts: [{ inst: "cel", s: `mp ${TUNE}` }], note: "פטישים קטנים על לוחות פלדה, בתוך תיבה עם מקלדת. *פעמונים רכים וקסומים*. כתובה אוקטבה מתחת למה שנשמע. קל מאוד לכסות אותה." },
  { label: "צ׳מבלו", meter: [4, 4], bpm: 92, sig: 2, credit: ODE_HE, parts: [{ inst: "hpsd", hand: "r", s: `mf ${chords([TWO.s, TWO.a!])}` }, { inst: "hpsd", hand: "l", s: `mf ${chords([TWO.t!, TWO.b!])}` }],
    note: "מיתרים שנפרטים בנוצה קטנה. *כסוף ומדויק*, אבל בלי פיאנו ופורטה. בתזמורת של הבארוק הוא מילא את ההרמוניה מתחת לכל השאר." },
  { label: "עוגב", meter: [4, 4], bpm: 72, sig: 2, credit: ODE_HE, parts: [{ inst: "org", hand: "r", s: `mf ${chords([TWO.s, TWO.a!])}` }, { inst: "org", hand: "l", s: `mf ${chords([TWO.t!, TWO.b!])}` }],
    note: "צליל שלא נגמר כל עוד הקליד לחוץ. *עוצמה, חלל וקדושה*. בתזמורת הוא מגיע בדרך כלל לרגעים גדולים, ובבסים העמוקים שלו הוא מרעיד את האולם." },
];

const FOUR = bars(ODE, 0, 4);
const BIG = () => arrange(FOUR, {
  s: [{ inst: "fl", dyn: "f" }, { inst: "ob", dyn: "f" }, { inst: "tpt", dyn: "f" }, { inst: "vn", dyn: "f" }],
  a: [{ inst: "cl", dyn: "f" }, { inst: "hn", dyn: "f" }, { inst: "vn", dyn: "f" }],
  t: [{ inst: "tbn", dyn: "f" }, { inst: "va", dyn: "f" }],
  b: [{ inst: "bn", dyn: "f" }, { inst: "tba", dyn: "f" }, { inst: "vc", dyn: "f" }, { inst: "cb", oct: -1, dyn: "f" }],
});
export const USES: Version[] = [
  { label: "בלי כלי הקשה", credit: ODE_HE, ...BIG(), note: "טוטי בפורטה. חזק, אבל *שטוח*: כל הפעמות שוות." },
  { label: "עם כלי הקשה", credit: ODE_HE, ...(() => {
      const s = BIG();
      const at = s.parts.findIndex((p) => p.inst === "vn");
      s.parts.splice(at, 0,
        { inst: "timp", s: "f q D3 - - A2 | D3 - D3 A2 | D3 - - D3 | h D3 A2" },
        { inst: "cym", s: "f w C5 | w - | w - | h - C5" },
        { inst: "bd", s: "f w C5 | w - | w - | h - C5" },
        { inst: "tri", s: "mf q - C5 - C5 | - C5 - C5 | - C5 - C5 | h - -" });
      return s;
    })(),
    note: "אותו טוטי, ועכשיו *טימפני על הפעמות, תוף גדול ומצלתיים* בתחילת המשפט ובסופו, ומשולש בין הפעמות. כלי ההקשה לא מוסיפים צלילים: הם מוסיפים *משקל, אור וצורה*." },
  { label: "צבע", meter: [4, 4], bpm: 92, sig: 2, credit: ODE_HE, parts: [{ inst: "fl", s: `mf ${TUNE}` }, { inst: "glk", s: `mp ${moveOctave(TUNE, 1)}` }, { inst: "vn", name: "כינורות", s: `p ${ODE.t.split("|").slice(0, 4).join("|")}` }, { inst: "vc", s: `[pizz] p ${B}` }],
    note: "גלוקנשפיל מכפיל את החליל אוקטבה מעליו. *נצנוץ* שהופך מנגינה רגילה לקסומה. מעט, ובשקט." },
];
