import type { Example } from "../lesson";

const C = { meter: [4, 4] as [number, number], bpm: 66 };

export const SUS: Example[] = [
  { label: "נפתר", ...C, s: "h F4+C5+E5 F4+B4+E5 | w E4+B4+D5", b: "h G2 G2 | w C3", changes: "G7sus G13 | Cmaj9", is: [{ rule: "fits" }], note: "דו הוא הקוורטה של סול. הוא יורד לסי, הטרצה, ורק אז האקורד הולך הביתה. כך עשו גם בתקופת הבארוק." },
  { label: "מדלג על הטרצה", ...C, s: "w F4+A4+C5+E5 | E4+G4+B4+D5", b: "w G2 | C3", changes: "G7sus | Cmaj9", is: [{ rule: "fits" }], note: "הקוורטה הולכת ישר אל האקורד הבא. הכיוון ברור, אבל אין בו טריטון, ולכן הנחיתה רכה." },
  { label: "לא נפתר בכלל", ...C, sig: -1, s: "w F4+A4+C5 | Ab4+C5+Eb5 | Gb4+Bb4+Db5 | A4+C5+F5", b: "w G2 | Bb2 | Ab2 | G2", changes: "G7sus | Bb7sus | Ab7sus | G7sus", is: [{ rule: "fits" }], note: "ארבעה אקורדי sus ברצף. אף אחד לא מחכה לפתרון, והם פשוט צבע. כך נשמעים שירים שלמים משנות השישים." },
];

export const HOW: Example[] = [
  { label: "משולש מעל בס", ...C, s: "w F4+A4+C5", b: "w G2", changes: "G7sus", is: [{ rule: "fits" }], note: "משולש פה מז'ור מעל סול. בדפי תווים כותבים גם F/G. לא צריך לחשוב על קוורטה: פשוט יורדים טון מהשורש ומנגנים משולש." },
  { label: "ספטאקורד מעל בס", ...C, s: "w F4+A4+C5+E5", b: "w G2", changes: "G7sus", is: [{ rule: "fits" }], note: "Fmaj7 מעל סול. מי הוא 13, והוא מוסיף ברק." },
  { label: "ii ו־V יחד", ...C, s: "w F4+A4+C5+D5", b: "w G2", changes: "G7sus", is: [{ rule: "fits" }], note: "אלה הצלילים של Dm7 מעל סול. כלומר sus הוא שני האקורדים של ii–V בבת אחת, והוא יכול להחליף את שניהם." },
  { label: "עם טרצה למעלה", ...C, s: "w F4+C5+E5+B5", b: "w G2", changes: "G7sus", is: [{ rule: "fits" }, { rule: "has", notes: "C B" }], note: "גם דו וגם סי. כשהטרצה נמצאת מעל הקוורטה, במרחק ספטימה גדולה, זה כבר לא מפריע. בסדר הפוך, עם הטרצה מתחת לקוורטה, שתיהן נחבטות." },
];

export const PHRYGIAN: Example[] = [
  { label: "האקורד", ...C, s: "w F4+A4+B4+E5", b: "w E3", changes: "Esusb9", is: [{ rule: "fits" }], note: "מי בבס, ומעליו פה: חצי טון מעל השורש, אוקטבה למעלה. יחד עם הקוורטה לה נוצר צליל ספרדי וכהה." },
  { label: "כמשולש מעל בס", ...C, s: "w F4+A4+C5", b: "w E3", changes: "Esusb9", is: [{ rule: "fits" }], note: "משולש פה מז'ור מעל מי, חצי טון מתחת לשורש שלו. ב־sus רגיל הבס נמצא טון מעל המשולש, וכאן חצי טון מתחתיו." },
  { label: "בדרך למינור", ...C, s: "w F4+A4+B4+E5 | E4+G4+B4+C5", b: "w E3 | A2", changes: "Esusb9 | Am9", is: [{ rule: "fits" }], note: "Esus♭9 במקום E7♭9. אין טרצה גדולה, ולכן אין משיכה חריפה, רק צל." },
  { label: "עומד במקום", ...C, s: "h F4+A4+B4+E5 E4+G4+B4+D5 | F4+A4+B4+E5 G4+A4+B4+F5 | w F4+A4+B4+E5", b: "w E3 | E3 | E3", bpm: 72, is: [{ rule: "scale", tonic: "E", scale: "phrygian" }, { rule: "bass", notes: "E" }], note: "הבס לא זז, והיד הימנית מטיילת במודוס הפריגי של מי. אין לאן להגיע, וזה כל העניין." },
];
