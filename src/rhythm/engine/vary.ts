/** Small things that can be done to a pattern of four beats in four. No UI here. */

import { Sign, figures, hits, shift, signsOf, steps, withSigns } from "./line";

export type Move = "space" | "fill" | "voice" | "accent" | "ghost" | "nudge" | "slide" | "pickup" | "stretch" | "loop" | "triplet";
export const MOVES: { id: Move; he: string; say: string }[] = [
  { id: "space", he: "לפנות", say: "*מוציאים הקשות.* מה שנשאר מקבל אוויר, והאוזן משלימה את מה שחסר." },
  { id: "fill", he: "למלא", say: "*מוסיפים הקשה בשקט הכי גדול.* הדפוס נשאר, והחור נסגר." },
  { id: "voice", he: "להחליף קול", say: "*גבוה ונמוך מתחלפים.* אף הקשה לא זזה, ופתאום יש מנגינה." },
  { id: "accent", he: "להדגיש", say: "*מדגישים את מה שנופל על פעמה.* אותו דפוס נשמע יציב יותר. הדגשה בין הפעמות עושה ההפך." },
  { id: "ghost", he: "ללחוש", say: "*ממלאים את השקט בנגיעות חרישיות.* הדפוס עדיין ברור, ומתחתיו יש זרם." },
  { id: "nudge", he: "להזיז הקשה", say: "*הקשה אחת מאחרת במשבצת.* כך סון הופך לרומבה." },
  { id: "slide", he: "להזיז הכול", say: "*כל הדפוס מאחר בחצי פעמה.* הצורה זהה, והיחס לרגל התהפך." },
  { id: "pickup", he: "להוסיף קדמה", say: "*שתי הקשות לפני ״אחת״.* הן שייכות לסיבוב הבא, ודוחפות אליו." },
  { id: "stretch", he: "למתוח", say: "*המחצית הראשונה, במרחקים כפולים.* אותן הקשות, והזמן התרחב." },
  { id: "loop", he: "לחזור על קטע", say: "*המחצית הראשונה, פעמיים.* מה שהיה דרך הופך למקום." },
  { id: "triplet", he: "להחליף לטריולה", say: "*הפעמה האחרונה מתחלקת לשלוש.* לרגע הרשת כולה מתחלפת." },
];

/** The pattern after the move. */
export function vary(text: string, move: Move): string {
  const s = signsOf(text);
  const h = hits(text);
  const set = (f: (x: Sign, i: number) => Sign) => withSigns(text, s.map(f));
  switch (move) {
    case "space": return set((x, i) => (h.indexOf(i) % 2 === 1 ? "." : x));
    case "fill": {
      const d = steps(text);
      const k = d.indexOf(Math.max(...d));
      const at = (h[k] + Math.floor(d[k] / 2)) % s.length;
      return set((x, i) => (i === at ? "x" : x));
    }
    case "voice": return set((x, i) => (h.indexOf(i) % 2 === 1 ? "o" : x));
    case "accent": return set((x, i) => (x === "x" && i % 4 === 0 ? "X" : x));
    case "ghost": return set((x) => (x === "." ? "g" : x));
    case "nudge": {
      const f = h.filter((c, i) => i > 0 && !h.includes((c + 1) % s.length) && c + 1 < s.length);
      const c = f[Math.floor((f.length - 1) / 2)];
      return set((x, i) => (i === c ? "." : i === c + 1 ? "x" : x));
    }
    case "slide": return shift(text, 2);
    case "pickup": return set((x, i) => (i >= s.length - 2 ? "x" : x));
    case "stretch": return set((_, i) => (i % 2 ? "." : s[i / 2]));
    case "loop": return set((_, i) => s[i % (s.length / 2)]);
    case "triplet": return text.replace(/\S+$/, "xxx");
  }
}

/** A path told in singles and pairs. */
export function tellPath(text: string): { sizes: number[]; on: number } {
  const f = figures(text).sort((a, b) => a[0] - b[0]);
  return { sizes: f.map((x) => x.length), on: hits(text).filter((c) => c % 4 === 0).length };
}
