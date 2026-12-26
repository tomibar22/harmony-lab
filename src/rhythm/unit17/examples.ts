import type { BeatExample, Example } from "../lesson";
import { crossed } from "../engine/layers";

export const WALK: BeatExample[] = [
  { label: "שלוש", play: crossed("X.x", 3), bpm: 84, ways: ["grid"], note: "דמות של שלוש משבצות. *אחרי שלוש תיבות* היא מתחילה שוב על ״אחת״. ההדגשות מראות איפה כל חזרה נפתחת." },
  { label: "חמש", play: crossed("X.xx.", 5), bpm: 88, ways: ["grid"], note: "דמות של חמש. *חמש תיבות* עד הבית. בכל תיבה היא מתחילה ממקום אחר, ולכן היא נשמעת כל פעם חדשה." },
  { label: "קטועה", play: crossed("X.xx.", 2), bpm: 88, ways: ["grid"], note: "אותה דמות של חמש, *ואחרי שתי תיבות חותכים.* שש חזרות ועוד שתי משבצות. ככה משתמשים בזה רוב הזמן: הולכים לאיבוד בכוונה, וחוזרים בזמן." },
];
export const TUNE: Example[] = [
  { label: "שלושה צלילים", meter: [4, 4], s: "e C5 E5 G5 C5 E5 G5 C5 E5 | G5 C5 E5 G5 C5 E5 G5 C5 | E5 G5 C5 E5 G5 C5 E5 G5 | w C5", b: "w A2+E3 | F2+C3 | G2+D3 | C3+G3", accents: [0, 3, 6, 9, 12, 15, 18, 21], bpm: 126, note: "שלושה צלילים בשמיניות, שוב ושוב. *הצליל הנמוך נופל בכל פעם במקום אחר*, ורק אחרי שלוש תיבות הוא חוזר ל״אחת״. להקות הסווינג בנו על זה להיטים שלמים." },
];
