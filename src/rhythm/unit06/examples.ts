import type { BeatExample } from "../lesson";

const row = (b: string) => Array.from({ length: 4 }, () => b).join(" ");
export const SINGLES: BeatExample[] = [
  { label: "״1״", play: row("x..."), bpm: 76, ways: ["grid", "staff"], note: "על הפעמה. *הרגל והיד אחד.*", is: [{ rule: "on" }] },
  { label: "״אי״", play: row(".x.."), bpm: 76, ways: ["grid", "staff"], note: "מיד אחרי הפעמה. המקום הכי נדיר, ולכן *הכי קל לפספס*. חשבו עליו כעל הד של הרגל." },
  { label: "״ו״", play: row("..x."), bpm: 76, ways: ["grid", "staff"], note: "באמצע הדרך. *המקום שבו הרגל למעלה.*" },
  { label: "״אה״", play: row("...x"), bpm: 76, ways: ["grid", "staff"], note: "רגע לפני הפעמה הבאה. *לא נשמע מאוחר, נשמע מוקדם*: הוא שייך למה שבא אחריו." },
];
export const WALK: BeatExample[] = [
  { label: "צמד הולך", play: "xx.. .xx. ..xx ...x", bpm: 66, note: "הצמד מתחיל בכל פעמה מקום אחד מאוחר יותר. אחרי ארבע פעמות הוא *חוזר הביתה מהצד השני*." },
  { label: "שלושה ורווח", play: "xxx. .xxx x.xx xx.x", bpm: 60, note: "שלוש הקשות ומשבצת ריקה, בארבע צורות. הקשיבו לשקט: *הוא זה שזז*, ולא ההקשות.", is: [{ rule: "count", n: 12 }] },
  { label: "משפט אחד", play: "x..x .xx. ..xx x...", bpm: 72, note: "דמות אחרת בכל פעמה. אמרו אותו: *״1־אה, אי־ו, ו־אה, 4״*." },
];
