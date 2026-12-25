import type { Example } from "../lesson";
import type { VoiceName } from "../../engine/voiceLeading";
import type { ScaleId } from "../engine/scales";
import type { Want } from "../engine/rules";

/** one voice that stays inside one scale */
const lives = (voice: VoiceName, tonic: string, scale: ScaleId = "ionian", cols?: number[]): Want => ({ rule: "scale", tonic, scale, voices: [voice], ...(cols && { cols }) });

export const ENTER: Example[] = [
  { label: "אחת אחרי השנייה", meter: [4, 4], s: "w - | q E5 G#5 F#5 D#5 | B4 A4 G#4 D#5 | w E5", b: "q C3 G3 F3 B2 | C3 G3 F3 B2 | C3 G3 F3 B2 | w C3+G3", bpm: 92, is: [lives("s", "E"), lives("b", "C")], note: "קודם דו מז'ור מתיישב לבד. כשהמנגינה נכנסת במי מז'ור, האוזן כבר יודעת איפה הרצפה." },
  { label: "שתיהן יחד", meter: [4, 4], s: "q A#4 C#5 B4 E#5 | F#5 D#5 C#5 G#4 | w A#4", b: "h C3+E3+G3 F2+C3+A3 | G2+D3+B3 C3+E3+G3 | w C3+E3+G3", bpm: 84, is: [lives("s", "F#"), lives("b", "C")], note: "אקורדים פשוטים בדו, ומנגינה פשוטה בפה♯. כל יד לבדה תמימה לגמרי." },
];

export const CLEAR: Example[] = [
  { label: "מעורפל", meter: [4, 4], s: "q E5 G5 D5 C5 | A4 C5 h E5", b: "q F3 C3 D3 G3 | A3 G3 h F3", bpm: 92, is: [lives("s", "C"), lives("b", "F"), { rule: "scale", tonic: "C", scale: "ionian" }], note: "התכוונו לפה מז'ור למטה ולדו מז'ור למעלה. אבל כל הצלילים נכנסים לסולם אחד, והאוזן שומעת רק אותו." },
  { label: "ברור", meter: [4, 4], s: "q E5 B4 F5 D5 | G5 B4 h C5", b: "q F3 Bb3 E3 G3 | A3 Bb3 h F3", bpm: 92, is: [lives("s", "C"), lives("b", "F"), { rule: "has", notes: "B F", voices: ["s"] }, { rule: "has", notes: "Bb E", voices: ["b"] }], note: "עכשיו לכל יד יש הטריטון שלה: סי ופה למעלה, סי♭ ומי למטה. אי אפשר לטעות בין השתיים." },
];

export const ROOM: Example[] = [
  { label: "צפוף", meter: [4, 4], s: "q D4 G4 F#4 C#4 | E4 C#4 h D4", a: "q C4 F4 E4 B3 | D4 B3 h C4", bpm: 84, is: [lives("s", "D"), lives("a", "C")], note: "שתי טונליות באותו מקום. הקולות דורכים זה על זה, ונשארת רק עכירות." },
  { label: "מרווח", meter: [4, 4], s: "q D5 G5 F#5 C#5 | E5 C#5 h D5", b: "q C3 F3 E3 B2 | D3 B2 h C3", bpm: 84, is: [lives("s", "D"), lives("b", "C")], note: "בדיוק אותם צלילים, שתי אוקטבות זו מזו. עכשיו שומעים שני אנשים, לא ערפל." },
  { label: "שלוש טונליות", meter: [4, 4], s: "q F#5 A5 G5 C#5 | w F#5", a: "q G4 B4 A4 F#4 | w G4", b: "h C3+E3 F2+C3 | w C3+E3", bpm: 72, is: [lives("s", "D"), lives("a", "G"), lives("b", "C")], note: "דו, סול ורה, קווינטה מעל קווינטה. זו הדרך הרכה ביותר לשים שלושה בתים יחד." },
];

export const WAYS: Example[] = [
  { label: "אקורדים מול אקורדים", meter: [4, 4], s: "h F#4+A4+D5 G4+B4+D5 | E4+A4+C#5 F#4+A4+D5", b: "h Bb2+F3 Eb3+Bb3 | F2+C3 Bb2+F3", bpm: 72, is: [lives("s", "D"), lives("b", "Bb")], note: "כל יד מנגנת את העמודים שלה: טוניקה, סובדומיננטה, דומיננטה, טוניקה. למטה בסי♭, למעלה ברה." },
  { label: "קנון בטריטון", meter: [4, 4], s: "q C5 D5 E5 G5 | F5 D5 h B4 | w C5", b: "h - q F#3 G#3 | A#3 C#4 B3 G#3 | h E#3 F#3", bpm: 84, is: [lives("s", "C"), lives("b", "F#"), { rule: "line", notes: "F# G# A# C# B G# E# F#", voices: ["b"] }], note: "חיקוי מדויק, החל מפה♯. הטונליות השנייה נולדת מעצמה, בלי אף אקורד." },
  { label: "אקורדים מול קו", meter: [4, 4], s: "h F4+Ab4+Db5 Gb4+Bb4+Db5 | Eb4+Ab4+C5 F4+Ab4+Db5", b: "e G2 D3 B2 D3 C3 E3 F#3 D3 | B2 D3 A2 F#2 h G2", bpm: 80, is: [lives("s", "Db"), lives("b", "G")], note: "אקורדים שקטים ברה♭, ומתחתם קו בודד בסול. קו אחד מספיק כדי לייצג טונליות." },
  { label: "מראה", meter: [4, 4], s: "q D5 F#5 E5 G#5 | A5 F#5 h D5", b: "q D3 Bb2 C3 Ab2 | G2 Bb2 h D3", bpm: 84, is: [lives("s", "D", "lydian"), lives("b", "D", "locrian"), { rule: "mirror", axis: "D4" }], note: "שני סולמות מאותו צליל: לידי למעלה, והמראה שלו, לוקרי, למטה. הבית אחד, והצבעים מנוגדים." },
];

export const TURN: Example[] = [
  { label: "להתפצל", meter: [4, 4], s: "h G4+C5+E5 G4+B4+D5 | F#4+A4+D5 E4+A4+C#5", b: "h C3+E3+G3 C3+F3+A3 | Bb2+D3+F3 Bb2+Eb3+G3", bpm: 66, is: [{ rule: "chords", are: ["M"], cols: [0] }, { rule: "chords", are: ["poly"], cols: [2, 3] }], note: "מתחילים יחד בדו. יד ימין עולה בקווינטות לסול, לרה וללה. יד שמאל יורדת לפה, לסי♭ ולמי♭. בסוף ביניהן טריטון." },
  { label: "להתכנס", meter: [4, 4], s: "h E4+A4+C#5 F#4+A4+D5 | G4+B4+D5 G4+C5+E5", b: "h Bb2+Eb3+G3 Bb2+D3+F3 | C3+F3+A3 C3+E3+G3", bpm: 66, is: [{ rule: "close", notes: "C E G", bass: "C" }, { rule: "chords", are: ["poly"], cols: [0, 1] }], note: "אותה דרך לאחור. שני העולמות נפגשים, והסיום נשמע נקי כמו שלא נשמע דו מז'ור כבר הרבה זמן." },
];
