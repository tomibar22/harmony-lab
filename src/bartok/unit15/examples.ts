import type { Example } from "../lesson";

const six = (tonic: string) => ({ rule: "scale" as const, tonic, scale: "hexaSymmetric" as const });
const V = { meter: [4, 4] as [number, number], bpm: 72 };

export const STEPS: Example[] = [
  { label: "לה–מי", meter: [4, 4], s: "q C5 A4 G4 A4 | h A4 E4", b: "w A2+E3 | A2+E3", bpm: 88, is: [{ rule: "scale", tonic: "A", scale: "minorPentatonic" }], note: "קוורטה למטה, מהבית אל מי. סיום פלגלי, של שיר עתיק. המנגינה מתכנסת פנימה." },
  { label: "סול–דו", meter: [4, 4], s: "q E4 F4 G4 B4 | h G4 C5", b: "w G2+D3 | h G2+F3 C3+E3", bpm: 88, is: [{ rule: "close", notes: "C E", bass: "C" }], note: "קוורטה למעלה, מסול אל דו. סיום אותנטי. סול הוא הצליל העילי השלישי של דו, ולכן דו נשמע כמו המקור שלו." },
];

export const TWINS: Example[] = [
  { label: "פה מינור, לה מז'ור", ...V, s: "h F4+Ab4+C5 E4+A4+C#5 | w F4+Ab4+C5", b: "h F2+C3 A2+E3 | w F2+C3", is: [six("C"), { rule: "kinds", are: ["m", "M", "m"] }], note: "פה זז למי, לה♭ ללה, דו לדו♯. שלושה צעדים של חצי טון, והכול התחלף." },
  { label: "דו מז'ור, לה♭ מינור", ...V, s: "h E4+G4+C5 Eb4+Ab4+Cb5 | w E4+G4+C5", b: "h C3+G3 Ab2+Eb3 | w C3+G3", is: [six("B"), { rule: "kinds", are: ["M", "m", "M"] }], note: "מהבהיר ביותר לכהה ביותר, וחזרה. מלחיני סרטים משתמשים במהלך הזה לרגעים על־טבעיים." },
  { label: "פה♯ מינור, סי♭ מז'ור", ...V, s: "h F#4+A4+C#5 F4+Bb4+D5 | w F#4+A4+C#5", b: "h F#2+C#3 Bb2+F3 | w F#2+C#3", is: [six("A"), { rule: "kinds", are: ["m", "M", "m"] }], note: "אותו רעיון בסולם שלישי. תמיד מינור, ומז'ור טרצה גדולה מעליו." },
];

export const LINE: Example[] = [
  { label: "מנגינה אחת, שני סולמות", meter: [4, 4], s: "q F4 Ab4 C5 Ab4 | A4 C#5 E5 C#5 | C5 Ab4 h F4", b: "w F2+C3 | A2+E3 | F2+C3", bpm: 92, is: [six("C")], note: "תיבה בפה מינור, תיבה בלה מז'ור, ושוב פה מינור. הקו זורם כאילו זה סולם אחד, ובאמת זה סולם אחד: מודל 1:3." },
  { label: "שניהם יחד", meter: [4, 4], s: "w A4+C#5+E5 | Bb4+D5+F#5", b: "w F2+C3+Ab3 | C2+G2+E3", bpm: 60, is: [{ rule: "kinds", are: ["acoustic"], cols: [1] }], note: "פה מינור מתחת, לה מז'ור מעל. זה המתח הגדול ביותר. אחריו אקורד אקוסטי על דו, והכול נפתח." },
];
