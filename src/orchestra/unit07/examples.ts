import type { Version } from "../lesson";
import { ODE, ODE_HE } from "../tunes";

const TUNE = ODE.s.split("|").slice(0, 4).join("|");
const C: Record<string, string> = {
  D: "D3 A3 D4 F#4", Bm: "B2 F#3 B3 D4", G: "G2 D3 G3 B3", "D/F#": "F#2 D3 A3 D4", "Em/G": "G2 E3 G3 B3", A: "A2 E3 A3 C#4", Em: "E3 B3 E4 G4",
};
const beats = ["D Bm G D", "D/F# Em/G D A", "D Bm Em D"];
const arp = `s ${beats.map((b) => b.split(" ").map((c) => C[c]).join(" ")).join(" | ")} | D3 A3 D4 F#4 A4 F#4 D4 A3 A2 E3 A3 C#4 E4 C#4 A3 E3`;
const block = `q ${beats.map((b) => b.split(" ").map((c) => C[c].replace(/ /g, "+")).join(" ")).join(" | ")} | h ${C.D.replace(/ /g, "+")} ${C.A.replace(/ /g, "+")}`;

export const HARP: Version[] = [
  { label: "ארפג׳ים", meter: [4, 4], bpm: 80, credit: ODE_HE, parts: [{ inst: "fl", s: `mf ${TUNE}` }, { inst: "hp", s: `mp ${arp}` }],
    note: "התפקיד הקלאסי של הנבל: *אקורדים פרוטים*, מלמטה למעלה, מתחת למנגינה של חליל. המיתרים ממשיכים לצלצל, ולכן כל אקורד נשמע מלא ורך." },
  { label: "אקורדים", meter: [4, 4], bpm: 80, credit: ODE_HE, parts: [{ inst: "vn", name: "כינורות", s: `mf ${TUNE}` }, { inst: "hp", s: `mf ${block}` }],
    note: "אקורד על כל פעמה. הנבלאי מנגן ארבעה צלילים בכל יד לכל היותר: הזרת לא משתתפת. אקורד כזה נפרט לרוב מעט, מלמטה למעלה." },
];

export const PLUCKED: Version[] = [
  { label: "נבל", meter: [4, 4], bpm: 92, credit: ODE_HE, parts: [{ inst: "hp", s: `mf ${TUNE}` }], note: "צליל עגול וחם, שממשיך לצלצל." },
  { label: "גיטרה", meter: [4, 4], bpm: 92, credit: ODE_HE, parts: [{ inst: "gtr", s: `mf ${ODE.s.split("|").slice(0, 4).join("|").replace(/(\d)/g, (d) => String(Number(d) - 1))}` }], note: "אינטימית וקרובה, ושקטה מאוד. בתזמורת היא צריכה הגברה, או מרקם דליל מאוד סביבה. כתובה אוקטבה מעל מה שנשמע." },
  { label: "מנדולינה", meter: [4, 4], bpm: 92, credit: ODE_HE, parts: [{ inst: "mand", s: `mf ${TUNE.replace(/(\d)/g, (d) => String(Number(d) - 1))}` }], note: "נקישה מתכתית וקצרה. מוצרט נתן לה סרנדה ב״דון ג׳ובאני״, ומאהלר הכניס אותה לסימפוניה." },
];
