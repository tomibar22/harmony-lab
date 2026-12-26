import { crossed, threeGroups } from "../engine/layers";
import { SIX_CLAVE, SON, TRESILLO } from "../engine/patterns";
import { PARTS, PIECE_BEAT } from "../engine/piece";
import type { RhWorkbook } from "../workbook/tasks";

const KINDS = ["הסכמה", "הזזה", "קיבוץ"];

export const RH20: RhWorkbook = {
  unit: 20,
  title: "סינתזה: מפה של יצירה",
  lede: "מכל הספר, ובסוף הקטע השלם.",
  exercises: [
    {
      id: "map",
      title: "למפות באוזן",
      instructions: "ארבע תיבות בכל פעם. מה קורה בין המנגינה לבס?",
      items: [
        { kind: "quiz", prompt: "מה רושמים במפה?", music: { sig: 1, meter: [3, 4], s: "q - h B4~ | q B4 h C5~ | q C5 h A4~ | q A4 h B4", b: "q G2 D3+B3 D3+B3 | A2 E3+C4 E3+C4 | D3 F#3+C4 F#3+C4 | G2 D3+B3 D3+B3", bpm: 126, excerpt: true }, options: KINDS, answer: 1, why: "המנגינה מתחלפת תמיד על 2, והבס תמיד על 1." },
        { kind: "quiz", prompt: "מה רושמים במפה?", music: { sig: 1, meter: [3, 4], s: "q D5 G5 D5 | G5 D5 G5 | E5 A5 E5 | A5 E5 A5", b: "q G2 D3+B3 D3+B3 | G2 D3+B3 D3+B3 | A2 E3+C4 E3+C4 | A2 E3+C4 E3+C4", bpm: 132, excerpt: true }, options: KINDS, answer: 2, why: "המנגינה מתנדנדת בזוגות מעל ואלס. 2 מול 3." },
        { kind: "quiz", prompt: "מה רושמים במפה?", music: { sig: 1, meter: [3, 4], s: "h B4 q G4 | h C5 q A4 | q D5 C5 A4 | h. G4", b: "q G2 D3+B3 D3+B3 | A2 E3+C4 E3+C4 | D3 F#3+C4 F#3+C4 | h. G2+D3+B3", bpm: 126 }, options: KINDS, answer: 0, why: "שתי הידיים מתחילות יחד בכל תיבה." },
      ],
    },
    {
      id: "ear",
      title: "מכל הספר",
      instructions: "חידון קצר, רק באוזן.",
      items: [
        { kind: "which", prompt: "איזה ציר זה?", play: SON, bpm: 84, options: ["סון", "רומבה", "בוסה נובה"], answer: 0, why: "ההקשה השלישית ב״ו״ של 2, והאחרונה על 4." },
        { kind: "which", prompt: "מה מול מה?", play: ["xxxx*3", "x x x"], pulse: false, bar: 3, bpm: 66, options: ["3 מול 2", "4 מול 3", "5 מול 3"], answer: 1, why: "שש הקשות במקצב המשותף." },
        { kind: "which", prompt: "איך מתחלקות שש־עשרה המשבצות?", play: threeGroups(1), bpm: 80, options: ["5-5-6", "5-6-5", "4-4-8"], answer: 1, why: "הקבוצה הארוכה באמצע." },
        { kind: "which", prompt: "מה אורך הדמות שחוזרת?", play: crossed("X.xx.", 5), bpm: 88, options: ["שלוש", "ארבע", "חמש"], answer: 2, why: "ההדגשה זזה משבצת אחת מאוחר יותר בכל פעמה." },
      ],
    },
    {
      id: "build",
      title: "לכתוב",
      instructions: "ארבעה כלים שכבר יש לכם.",
      items: [
        { kind: "build", prompt: "שמאל מנגנת ואלס. כתבו לימין *הזזה*: הקשה אחת בכל תיבה, תמיד על 3.", play: [". . x | . . x | . . x | . . x", "x . . | x . . | x . . | x . ."], hand: 0, bar: 3, bpm: 120, start: ". . . | . . . | . . . | . . .", want: [{ rule: "hit", cells: [2] }, { rule: "every", n: 3 }], why: "רגע לפני כל ״אחת״. נשמע כמו קדמה שלא נגמרת." },
        { kind: "build", prompt: "עכשיו *קיבוץ*: ימין כל *שתי* פעמות, מ״אחת״, לאורך ארבע תיבות.", play: ["x . x | . x . | x . x | . x .", "x . . | x . . | x . . | x . ."], hand: 0, bar: 3, bpm: 120, start: ". . . | . . . | . . . | . . .", want: [{ rule: "hit", cells: [0] }, { rule: "every", n: 2 }], why: "המיולה לאורך שני זוגות של תיבות." },
        { kind: "build", prompt: "טרסיו, *מכווץ* פי שניים ופעמיים. תיבה אחת.", from: { play: "x... ..x. .... x...", bpm: 84 }, play: `${TRESILLO} ${TRESILLO}`, bpm: 84, start: "x... .... .... ....", want: [{ rule: "hit", cells: [0, 3, 6, 8, 11, 14] }, { rule: "count", n: 6 }], why: "3-3-2, 3-3-2." },
      ],
    },
    {
      id: "slip",
      title: "עורך קפדן",
      instructions: "משהו לא תואם את מה שכתוב. או שהכול תקין.",
      items: [
        { kind: "slip", prompt: "*הזזה*: הידיים לא אמורות להיפגש.", play: [". x . | . x . | x . . | . x .", "x . . | x . . | x . . | x . ."], bar: 3, bpm: 120, want: [{ rule: "together", at: [] }], plant: "together", fix: [". x . | . x . | . x . | . x .", "x . . | x . . | x . . | x . ."], why: "בתיבה השלישית ימין נחתה על ״אחת״, והמתח נעלם מוקדם מדי." },
        { kind: "slip", prompt: "*5-5-6*.", play: "x... .x.. ...x ....", bpm: 80, want: [{ rule: "gaps", gaps: [5, 5, 6] }], plant: "gaps", fix: threeGroups(2), why: "זה 5-6-5. הארוכה באמצע." },
        { kind: "slip", prompt: "*סון ברשת של שלוש*.", play: SIX_CLAVE, bpm: 84, want: [{ rule: "gaps", gaps: [2, 3, 2, 2, 3] }], plant: null, why: "הכול במקום." },
      ],
    },
    {
      id: "drum",
      title: "לנגן את הקטע",
      instructions: "שתי ידיים. שמאל היא הבס, ימין היא המנגינה.",
      items: [
        { kind: "drum", prompt: "*הזזה*.", play: PARTS[1].beat.play, bar: 3, bpm: 116, session: { bars: 12, lead: 4, silent: [8, 9, 10, 11] }, why: "שמאל בית, ימין חולקת." },
        { kind: "drum", prompt: "*קיבוץ*.", play: PARTS[2].beat.play, bar: 3, bpm: 116, session: { bars: 12, lead: 4, silent: [8, 9, 10, 11] }, why: "2 מול 3, והוואלס לא זז." },
        { kind: "drum", prompt: "*קדנצה*. שימו לב לתיבה השלישית: שם חוזרים הביתה.", play: PARTS[3].beat.play, bar: 3, bpm: 116, session: { bars: 12, lead: 4, silent: [8, 9] }, why: "החזרתם את השלוש בזמן." },
        { kind: "drum", prompt: "*הכול.* שש־עשרה תיבות, מההתחלה ועד הסוף. בקדנצה הרגל נעלמת.", play: PIECE_BEAT.play, bar: 3, bpm: 116, session: { bars: 16, lead: 1, silent: [12, 13] }, why: "קטע שלם, עם כל מה שיש בספר. כל הכבוד." },
      ],
    },
    {
      id: "open",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "המפה שלכם.", steps: ["בחרו קטע של דקה מהקלטה שאתם אוהבים.", "ציירו עמודה לכל תיבה, וסמנו: הסכמה, הזזה או קיבוץ.", "סמנו איפה המתח בשיא, ומה פותר אותו.", "כתבו קטע משלכם עם אותה מפה, וצלילים אחרים."] },
      ],
    },
  ],
};
