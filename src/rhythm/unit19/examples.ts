import type { BeatExample } from "../lesson";
import { SON } from "../engine/patterns";

export const LESS: BeatExample[] = [
  { label: "2 ו־4", play: "x x x x", pulse: ". x . x", bpm: 100, ways: ["grid"], session: { bars: 10, lead: 2, silent: [6, 8, 9] }, note: "המטרונום על 2 ו־4, כמו היי־האט. *ה״אחת״ שלכם.* אם תתבלבלו, עצרו, הקשיבו לשתי נקישות, וספרו ביניהן." },
  { label: "על ה״ו״", play: "x x x x", pulse: "..x. ..x. ..x. ..x.", bpm: 72, ways: ["grid"], session: { bars: 8, lead: 2, silent: [5, 7] }, note: "עכשיו המטרונום *בין* הפעמות. האוזן תנסה לגנוב אותו ולהפוך אותו לפעמה. אל תתנו לה." },
  { label: "פעם בתיבה", play: "x x x x", pulse: "x . . .", bpm: 84, ways: ["grid"], session: { bars: 10, lead: 2, silent: [6, 8, 9] }, note: "נקישה אחת, וארבע פעמות להגיע לבאה. *שם שומעים אם אתם רצים או נגררים.*" },
];
export const SILENCE: BeatExample[] = [
  { label: "תיבה מתוך ארבע", play: SON, bpm: 84, ways: ["grid"], session: { bars: 12, lead: 3, silent: [3, 7, 11] }, note: "שלוש תיבות עם רגל, תיבה בלי כלום. לחצו על *לנגן את זה*." },
  { label: "שתיים מתוך ארבע", play: SON, bpm: 84, ways: ["grid"], session: { bars: 12, lead: 2, silent: [2, 3, 6, 7, 10, 11] }, note: "חצי מהזמן אתם לבד. *הרגע המעניין הוא כשהרגל חוזרת*: האם היא נופלת איתכם?" },
  { label: "שש מתוך שמונה", play: "x x x x", bpm: 92, ways: ["grid"], session: { bars: 16, lead: 2, silent: [2, 3, 4, 5, 6, 7, 10, 11, 12, 13, 14, 15] }, note: "שתי תיבות יחד, שש לבד. רק רבעים. *הכי פשוט, והכי חושף.*" },
];
