import type { Version } from "../lesson";
import { moveOctave } from "../engine/arrange";

/** A short piece for piano written for this book: a melody over broken chords, with the pedal down. */
const RH = "h C6 A5 | q D6 C6 A5 F5 | h D6 Bb5 | w C6";
const ARP: Record<string, string> = { F: "F2 C3 F3 A3 C4 A3 F3 C3", Dm: "D2 A2 D3 F3 A3 F3 D3 A2", Bb: "Bb1 F2 Bb2 D3 F3 D3 Bb2 F2", C: "C2 G2 C3 E3 G3 E3 C3 G2" };
const LH = `e ${ARP.F} | ${ARP.Dm} | ${ARP.Bb} | ${ARP.C}`;
const ROOTS = "w F2 | D2 | Bb1 | C2";
const CREDIT = "קטע קצר לפסנתר שנכתב לספר הזה";
const base = { meter: [4, 4] as [number, number], bpm: 72, sig: -1, credit: CREDIT };

export const PIANO: Version[] = [
  { label: "בפסנתר", ...base, parts: [{ inst: "pno", hand: "r", s: `mf ${RH}` }, { inst: "pno", hand: "l", s: `p ${LH}` }],
    note: "מנגינה ביד ימין, ואקורד שבור ביד שמאל, עם *פדל*: כל הצלילים של האקורד ממשיכים לצלצל, ונשמעים כמו צליל אחד גדול." },
  { label: "כלי קשת ונבל", ...base, parts: [
      { inst: "hp", s: `mp ${LH}` },
      { inst: "vn", name: "כינורות I", s: `mf ${RH}` },
      { inst: "vn", name: "כינורות II", s: "p w A4 | A4 | Bb4 | G4" },
      { inst: "va", s: "p w C4 | D4 | D4 | E4" },
      { inst: "vc", s: `p ${ROOTS.replace(/(\d)/g, (d) => String(Number(d) + 1))}` },
      { inst: "cb", s: `p ${ROOTS}` }],
    note: "את האקורד השבור מקבל *הנבל*: הוא נפרט כמו בפסנתר, וממשיך לצלצל. את מה שהפדל החזיק, מחזיקים *כלי הקשת*, בצלילים ארוכים. והמנגינה בכינורות." },
  { label: "כלי נשיפה וכלי קשת", ...base, parts: [
      { inst: "fl", s: `mf ${RH}` }, { inst: "ob", s: `mp ${RH}` },
      { inst: "cl", s: `p e ${moveOctave(ARP.F, 1)} | ${moveOctave(ARP.Dm, 1)} | ${moveOctave(ARP.Bb, 2)} | ${moveOctave(ARP.C, 2)}` },
      { inst: "hn", name: "קרן I", s: "p w A4 | A4 | Bb4 | G4" }, { inst: "hn", name: "קרן II", s: "p w C4 | D4 | D4 | E4" },
      { inst: "bn", s: `p ${ROOTS.replace(/(\d)/g, (d) => String(Number(d) + 1))}` },
      { inst: "vc", s: `[pizz] p ${ROOTS.replace(/(\d)/g, (d) => String(Number(d) + 1))}` }, { inst: "cb", s: `[pizz] p ${ROOTS}` }],
    note: "גרסה אחרת לגמרי: המנגינה בחליל ובאבוב, *הקלרינט* מנגן את האקורד השבור אוקטבה למעלה, *הקרנות* מחזיקות את מה שהפדל החזיק, והבס בבסון ובפיציקטו. אותו קטע, צבע אחר." },
];
