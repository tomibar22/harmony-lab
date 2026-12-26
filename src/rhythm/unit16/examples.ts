import type { BeatExample, Example } from "../lesson";

export const SERIES: BeatExample[] = [
  { label: "על שמונה", play: "x..x ..x.", bar: 2, bpm: 72, ways: ["ring", "grid"], note: "שמונה לשלוש: *3-3-2*. טרסיו. המשולש עקום, ואפשר לשמוע את זה.", is: [{ rule: "evenly", k: 3 }] },
  { label: "על שש־עשרה", play: "x... .x.. ..x. ....", bpm: 80, ways: ["ring", "grid", "staff"], note: "שש־עשרה לשלוש: *5-5-6*. המשולש כמעט שווה, וההפרש הוא משבצת אחת בלבד.", is: [{ rule: "evenly", k: 3 }] },
  { label: "שווה באמת", play: ["x... .x.. ..x. ....", "xxx*4"], bpm: 80, ways: ["ring", "grid"], note: "ימין 5-5-6, שמאל שלוש שוות לגמרי. *הן צמודות, ולא זהות.* הידיים אמורות להישמע כמעט כמו יד אחת לא מדויקת." },
];
export const FIGS: BeatExample[] = [
  { label: "צמדים", play: "xx.. .xx. ..xx ....", bpm: 84, ways: ["grid", "ring", "staff"], note: "צמד בתחילת כל קבוצה. *פעם יוצא מהרגל, פעם עוקף, פעם מוביל אליה.* אתם מכירים את שלושתם מהיחידה על הדמויות.", is: [{ rule: "figures", sizes: [2, 2, 2] }] },
  { label: "עם רווח", play: "x.x. .x.x ..x. x...", bpm: 84, ways: ["grid", "ring", "staff"], note: "שתי הקשות עם רווח ביניהן. שש הקשות בתיבה, *וקשה להגיד איפה הפעמה*, עד שהרגל נכנסת." },
  { label: "עם קדמה", play: "x... xx.. .xx. ...x", bpm: 80, ways: ["grid", "ring", "staff"], note: "לפני כל קבוצה נכנסת הקשה מכינה. *השלד עדיין 5-5-6*, ועכשיו הוא מתגלגל." },
];
export const CHORDS: Example[] = [
  { label: "אקורדים", meter: [4, 4], s: "e E4+G4+C5 - s - e. E4+G4+C5 e - E4+G4+C5 q - | e E4+A4+C5 - s - e. E4+A4+C5 e - E4+A4+C5 q - | e F4+A4+C5 - s - e. F4+A4+C5 e - F4+A4+C5 q - | e D4+G4+B4 - s - e. D4+G4+B4 e - D4+G4+B4 q - | w E4+G4+C5", b: "q C3 G3 C3 G3 | A2 E3 A2 E3 | F2 C3 F2 C3 | G2 D3 G2 D3 | w C3", bpm: 92, note: "ארבעה אקורדים רגילים לגמרי. הבס על כל פעמה, והיד הימנית *שלוש פעמים בתיבה*. זה כל ההבדל בין תרגיל לגרוב." },
];
