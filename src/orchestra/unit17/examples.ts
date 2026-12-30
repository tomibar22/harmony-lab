import type { Version } from "../lesson";
import { arrange, bars, moveOctave } from "../engine/arrange";
import { ODE, ODE_HE } from "../tunes";

const TUNE = ODE.s.split("|").slice(0, 4).join("|");
const m = (label: string, inst: string, oct: number, note: string, dyn = "mf"): Version => ({ label, meter: [4, 4], bpm: 92, sig: 2, credit: ODE_HE, parts: [{ inst, s: `${dyn} ${moveOctave(TUNE, oct)}` }], note });

export const MALLETS: Version[] = [
  m("קסילופון", "xyl", 0, "לוחות עץ קשה, וצליל *יבש, קצר וחד*. נשמע אוקטבה מעל הכתוב. חותך דרך כל התזמורת, גם בפיאנו."),
  m("מרימבה", "mar", -1, "לוחות עץ רחבים, ומתחתם צינורות שמהדהדים. *רך, עגול ועמוק*. הצלילים הנמוכים שלה הם מהיפים בכלי ההקשה."),
  m("ויברפון", "vib", -1, "לוחות מתכת, ודוושה שמחזיקה את הצלילים כמו בפסנתר. *מתכתי, רך ומהדהד*. מנוע קטן יכול להוסיף לו רעד."),
  m("גלוקנשפיל", "glk", 1, "לוחות פלדה קטנים: *פעמונים זעירים ומבריקים*. כתוב שתי אוקטבות מתחת למה שנשמע. מוסיף נצנוץ לכל מנגינה שהוא מכפיל."),
  m("פעמונים", "chm", -1, "צינורות ארוכים של מתכת: *פעמון של כנסייה*. כל צליל מהדהד זמן רב, ולכן כותבים להם מעט צלילים, ולאט."),
];

const FOUR = bars(ODE, 0, 4);
export const TIMPANI: Version[] = [
  { label: "בלי טימפני", credit: ODE_HE, ...arrange(FOUR, { s: [{ inst: "tpt", dyn: "f" }, { inst: "vn", dyn: "f" }], a: [{ inst: "hn", dyn: "f" }, { inst: "vn", dyn: "f" }], t: [{ inst: "va", dyn: "f" }], b: [{ inst: "vc", dyn: "f" }, { inst: "cb", oct: -1, dyn: "f" }] }),
    note: "חצוצרות, קרנות וכלי קשת, בפורטה. מלא, אבל חסר משהו בבס." },
  { label: "עם טימפני", credit: ODE_HE, ...(() => {
      const s = arrange(FOUR, { s: [{ inst: "tpt", dyn: "f" }, { inst: "vn", dyn: "f" }], a: [{ inst: "hn", dyn: "f" }, { inst: "vn", dyn: "f" }], t: [{ inst: "va", dyn: "f" }], b: [{ inst: "vc", dyn: "f" }, { inst: "cb", oct: -1, dyn: "f" }] });
      s.parts.splice(s.parts.findIndex((p) => p.inst === "vn"), 0, { inst: "timp", s: "f q D3 - - A2 | D3 - D3 A2 | D3 - - D3 | h D3 A2" });
      return s;
    })(),
    note: "אותו קטע, וטימפני על *שני צלילים בלבד*: הטוניקה והדומיננטה, רה ולה. כך כתבו להם היידן, מוצרט ובטהובן. המכה נותנת לפעמה משקל, והצליל נותן לבס קרקע." },
  { label: "רעם", meter: [4, 4], bpm: 60, sig: 2, parts: [{ inst: "timp", s: "[trem] pp < w D3 | ff w D3" }, { inst: "vn", name: "כינורות", s: "[trem] pp < w D4+A4+F#5 | ff w D4+A4+F#5" }],
    note: "*רעם* על צליל אחד, מפיאניסימו לפורטיסימו, עם טרמולו של כלי הקשת. אחת הדרכים הפשוטות והחזקות ביותר לבנות מתח." },
];
