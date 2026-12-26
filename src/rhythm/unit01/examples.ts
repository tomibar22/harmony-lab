import type { BeatExample, Example } from "../lesson";
import { GRACE, GRACE_HE, GREENSLEEVES, GREENSLEEVES_HE, JESU, JESU_HE, TWINKLE, TWINKLE_HE } from "../tunes";

export const FAMILIES: Example[] = [
  { label: "שתיים, לשתיים", ...TWINKLE, count: true, credit: TWINKLE_HE, note: "כל פעמה מתחלקת לשניים, ושתי פעמות ממלאות תיבה. *משקל פשוט וזוגי.* הקישו עם הרגל את הפעמה, ועם היד את התיבה." },
  { label: "שתיים, לשלוש", ...GREENSLEEVES, credit: GREENSLEEVES_HE, note: "גם כאן יש שתי פעמות בתיבה, אבל כל אחת מתחלקת לשלוש. *משקל מורכב וזוגי.* השיר מתנדנד, ולא צועד." },
  { label: "שלוש, לשתיים", ...GRACE, credit: GRACE_HE, note: "שלוש פעמות, וכל אחת מתחלקת לשתיים. *משקל פשוט ומשולש.* צמד השמיניות בתיבה הראשונה מגלה את החלוקה." },
  { label: "שלוש, לשלוש", ...JESU, credit: JESU_HE, note: "שלוש פעמות, וכל אחת מתחלקת לשלוש. *משקל מורכב ומשולש.* הקו רץ בלי לעצור, ולכן כל השכבות נשמעות כל הזמן." },
];

export const SAME_SIX: BeatExample[] = [
  { label: "3/4", play: "Xx xx xx | Xx xx xx", bar: 3, bpm: 104, ways: ["grid", "staff"], note: "שש שמיניות שמתחלקות לשלוש פעמות של שתיים. *סופרים: אחת, שתיים, שלוש.*" },
  { label: "6/8", play: "Xxx xxx | Xxx xxx", bar: 2, unit: "q.", bpm: 70, ways: ["grid", "staff"], note: "אותן שש שמיניות, שמתחלקות לשתי פעמות של שלוש. *סופרים: אחת, שתיים.* הזמן של תיבה שווה, והתחושה אחרת לגמרי." },
];

export const PACE: BeatExample[] = [
  { label: "נוח", play: "x.xx x.x. x.xx x...", bpm: 96, note: "כ־100 פעימות בדקה: הקצב של הליכה. *שם רובנו מקישים בלי לחשוב.*" },
  { label: "איטי מדי", play: "x.xx x.x. x.xx x...", bpm: 46, note: "אותו דפוס בחצי המהירות. הרגל כבר רוצה להקיש פעמיים בכל פעמה. *האוזן מחליפה שכבה.*" },
  { label: "מהיר מדי", play: "x.xx x.x. x.xx x...", bpm: 168, note: "עכשיו הרגל רוצה להקיש רק על 1 ועל 3. שוב אותו דפוס, ושוב שכבה אחרת מרגישה כמו הפעמה." },
];
