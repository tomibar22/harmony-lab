import type { BeatExample } from "../lesson";
import { PARTS } from "../engine/piece";

export const HANDS: BeatExample[] = [
  { label: "הזזה", ...PARTS[1].beat, ways: ["grid"], note: "שמאל על ״אחת״, ימין על ״שתיים״. *אותו מרחק, התחלה אחרת.*", is: [{ rule: "together", at: [] }] },
  { label: "קיבוץ", ...PARTS[2].beat, ways: ["grid"], note: "שמאל כל שלוש, ימין כל שתיים. *מפגש אחד בכל שתי תיבות.*", is: [{ rule: "every", n: 2 }] },
  { label: "קדנצה", ...PARTS[3].beat, ways: ["grid"], note: "שתי תיבות שבהן *שתי הידיים* בזוגות, ואז חזרה לשלוש. מי שמנגן כאן, צריך להחזיק את הרגל לבד." },
];
