import type { BeatExample, Example } from "../lesson";

export const HANDS: BeatExample[] = [
  { label: "שתיים", play: ["x x", "x x"], bar: 2, bpm: 60, ways: ["grid", "staff"], note: "שתי הידיים יחד. *זו הרצפה.* הרגישו כמה ארוך המרחק בין הקשה להקשה." },
  { label: "שלוש", play: ["xxx*2", "xxx*2"], bar: 2, bpm: 60, ways: ["grid", "staff"], note: "אותו זמן בדיוק, ועכשיו יש בו שלוש הקשות שוות. *לא מהר יותר, צפוף יותר.*" },
  { label: "יחד", play: ["xxx*2", "x x"], bar: 2, bpm: 60, ways: ["grid", "ring", "staff"], note: "ימין שלוש, שמאל שתיים. הן נפגשות על ״אחת״, ואז *השמאל נופלת בדיוק באמצע* בין השנייה לשלישית של ימין.", is: [{ rule: "together", at: [0] }] },
];
export const ONE: BeatExample[] = [
  { label: "יד אחת", play: "x.x xx.", bar: 2, bpm: 60, ways: ["grid", "ring", "staff"], note: "כל ההקשות של שתי הידיים ביד אחת: *ארוך, קצר, קצר, ארוך*. ״תה עם נענע״.", is: [{ rule: "gaps", gaps: [2, 1, 1, 2] }] },
  { label: "שני צלילים", play: "b.x ox.", bar: 2, bpm: 60, ways: ["grid"], note: "אותו מקצב, ועכשיו כל הקשה שייכת לשכבה: גבוה הוא השלוש, נמוך הוא השתיים. *נסו לשמוע רק את הגבוה, ואז רק את הנמוך.*" },
];
export const HEMIOLA: Example[] = [
  { label: "בקדנצה", sig: 1, meter: [3, 4], s: "q B4 C5 D5 | G5 D5 B4 | h C5 q B4~ | B4 h A4 | h. G4", b: "h. G2+D3 | G2+B2 | h C3+E3 q D3+G3~ | D3+G3 h D3+F#3 | h. G2+D3", words: ["1", "2", "3", "1", "2", "3", "1", "2", null, "3", "1"], bpm: 126, note: "ואלס קטן, והמספרים הם *מה ששומעים*. בתיבות 3 ו־4 ההרמוניה מתחלפת *כל שני רבעים*, שלוש פעמים. שתי תיבות של שלוש הפכו לתיבה אחת גדולה של שלוש, והסוף מאט בלי שהטמפו משתנה." },
  { label: "לסירוגין", sig: 1, meter: [6, 8], s: "e G4 A4 B4 q. D5 | q C5 B4 A4 | e G4 A4 B4 q. E5 | q D5 C5 A4 | h. G4", groups: [[3, 3], [2, 2, 2], [3, 3], [2, 2, 2], [3, 3]], b: "q. G2+B2 G2+D3 | q A2 C3 D3 | q. G2+B2 C3+E3 | q D3 E3 F#3 | h. G2+D3", bpm: 108, note: "תיבה אחת של 6/8, ואחריה תיבה שמרגישה כמו 3/4. *שש השמיניות נשארות*, והקיבוץ מתחלף מ־3+3 ל־2+2+2." },
];
export const PIANO: Example[] = [
  { label: "טריולות מעל שמיניות", meter: [2, 4], s: "3e E5 D5 C5 3e D5 C5 B4 | 3e C5 E5 G5 3e F5 E5 D5 | 3e E5 C5 G4 3e A4 B4 D5 | h C5", b: "e C3 G3 G2 D3 | C3 G3 G2 F3 | C3 E3 F3 G3 | h C3+E3+G3", bpm: 56, note: "בכל רבע ימין מנגנת שלושה צלילים, ושמאל שניים. *השני של שמאל נופל בין השני לשלישי של ימין.* התחילו לאט מאוד, כל רבע לבד." },
];
