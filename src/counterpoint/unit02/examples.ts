import type { Example, Fit } from "../lesson";

const part = { starts: false, ends: false } as const;

export const MAIN: Example[] = [
  {
    label: "מתחת לקאנטוס", key: ["פה", "major"],
    voices: ["cf F4 A4 G4 A4 C5 D5 C5 Bb4 F4 G4 F4", "1 F4 D4 E4 F4 E4 D4 A3 Bb3 A3 E3 F3"],
    note: "הקאנטוס למעלה. הקול החדש פותח יחד איתו, מתרחק, ונסגר אוקטבה מתחתיו.",
  },
  {
    label: "מעל הקאנטוס", key: ["רה", "minor"],
    voices: ["1 D5 C5 A5 F5 E5 D5 C5 Bb4 A4 C#5 D5", "cf D4 E4 F4 D4 G4 F4 A4 G4 F4 E4 D4"],
    note: "הקאנטוס למטה. הקול החדש מגיע לשיא מוקדם, ויורד ממנו בזמן שהקאנטוס עוד עולה.",
  },
];

export const CONSONANCES: Example[] = [
  {
    label: "טרצות וסקסטות", key: ["דו", "major"], ...part, voices: ["1 E5 D5 C5 B4 A4", "cf C4 F4 E4 G4 F4"],
    note: "דצימה, סקסטות וטרצות. הצלילים משתלבים, ובכל זאת שומעים שני קווים.",
  },
  {
    label: "רק זכים", key: ["דו", "major"], ...part, voices: ["1 G4 A4 G4 B4 A4 C5", "cf C4 A3 C4 B3 D4 C4"],
    note: "קווינטות ואוקטבות לסירוגין. כל מפגש מותר בפני עצמו, אבל הצליל חלול והתנועה נעצרת שוב ושוב.",
  },
  {
    label: "דיסוננס", key: ["דו", "major"], ...part, voices: ["1 E5 C5 B4", "cf C4 D4 G4"], breaks: "dissonance",
    note: "ספטימה באמצע. כשכל התווים שלמים אין לדיסוננס מאיפה לבוא ולאן להיפתר, ולכן אין לו מקום בסוג הראשון.",
  },
];

export const MOTIONS: Example[] = [
  { label: "נגדית", key: ["דו", "major"], ...part, voices: ["1 G4 A4 B4", "cf E4 D4 G3"], note: "קול אחד עולה והשני יורד. כאן הכי קל לשמוע שני קווים נפרדים." },
  { label: "אלכסונית", key: ["דו", "major"], ...part, voices: ["1 C5 C5", "cf E4 F4"], note: "קול אחד מחזיק את הצליל והשני זז. מותר פעם או פעמיים בתרגיל, לא יותר משני תווים קשורים." },
  { label: "ישרה", key: ["דו", "major"], ...part, voices: ["1 A4 B4", "cf C4 G4"], note: "שני הקולות באותו כיוון, אבל לא באותו גודל צעד, ולכן המרווח ביניהם משתנה." },
  { label: "מקבילה", key: ["דו", "major"], ...part, voices: ["1 E5 D5 C5", "cf G4 F4 E4"], note: "שני הקולות באותו כיוון ובאותו מרווח. נעים לאוזן, וגם מוותר על העצמאות אם מגזימים." },
];

export const PERFECTS: Example[] = [
  { label: "קווינטות מקבילות", key: ["דו", "major"], ...part, voices: ["1 G4 A4", "cf C4 D4"], breaks: "parallel-fifths", note: "שתי קווינטות ברצף. הקולות נשמעים כמו קול אחד מוכפל, והעצמאות נעלמת." },
  { label: "אוקטבות מקבילות", key: ["דו", "major"], ...part, voices: ["1 E5 D5", "cf E4 D4"], breaks: "parallel-octaves", note: "כאן זה חזק עוד יותר: הקול השני רק חוזר על הראשון." },
  { label: "גם בכיוון הפוך", key: ["דו", "major"], ...part, voices: ["1 C5 D5", "cf F4 G3"], allow: ["spacing"], breaks: "parallel-fifths", note: "הקולות זזים בכיוונים הפוכים, אבל המרווח הוא שוב קווינטה, הפעם מעל אוקטבה. התוצאה זהה." },
  { label: "תנועה ישרה לקווינטה", key: ["דו", "major"], ...part, voices: ["1 E4 A4", "cf C4 D4"], breaks: "direct", note: "רק המרווח השני זך, אבל שני הקולות מגיעים אליו מאותו כיוון. האוזן שומעת הדגשה פתאומית, כאילו היו כאן שתי קווינטות." },
  { label: "תנועה נגדית לקווינטה", key: ["דו", "major"], ...part, voices: ["1 B4 A4", "cf G3 D4"], note: "אותה קווינטה, והפעם הקולות באים אליה מכיוונים שונים. זו הדרך הנכונה." },
];

export const RUNS: Example[] = [
  { label: "שלוש טרצות", key: ["סול", "major"], ...part, voices: ["1 B4 A4 G4 A4", "cf G4 F#4 E4 C4"], note: "שלוש טרצות ברצף, ואז סקסטה. הרצף מחבר, והשינוי מחזיר את העצמאות." },
  { label: "חמש טרצות", key: ["סול", "major"], ...part, voices: ["1 B4 A4 G4 A4 B4", "cf G4 F#4 E4 F#4 G4"], breaks: "interval-run", note: "כבר אין כאן שני קווים. יש קו אחד עם צל." },
];

export const SPACE: Example[] = [
  { label: "הצלבה", key: ["דו", "major"], ...part, voices: ["1 F4 D4", "cf D4 F4"], breaks: "crossing", note: "הקול העליון ירד מתחת לתחתון. האוזן כבר לא יודעת מי ממשיך את מי." },
  { label: "חפיפה", key: ["דו", "major"], ...part, voices: ["1 G4 C5", "cf E4 A4"], allow: ["together"], breaks: "overlap", note: "אין הצלבה, אבל הקול התחתון עבר את הצליל שהקול העליון עמד עליו רגע קודם." },
  { label: "קפיצה כפולה", key: ["דו", "major"], ...part, voices: ["1 G4 E5", "cf C4 G4"], breaks: "together", note: "שני הקולות קופצים יחד לאותו כיוון. שניהם מאבדים את הרצף באותו רגע. עדיף שאחד יקפוץ והשני יזוז בצעד." },
  { label: "רחוק מדי", key: ["דו", "major"], ...part, voices: ["1 E5 F5", "cf C4 A3"], breaks: "spacing", note: "יותר מדואודצימה בין הקולות. הם כבר לא נשמעים שייכים זה לזה. ברוב הזמן נשארים בתוך דצימה." },
];

export const PEAKS: Example[] = [
  { label: "שני שיאים יחד", key: ["דו", "major"], voices: ["1 C5 B4 A4 B4 E5 C5 B4 C5", "cf C4 D4 F4 G4 C5 A4 D4 C4"], allow: ["together", "overlap", "interval-run"], breaks: "climax", note: "שני הקווים עולים, מגיעים ויורדים בדיוק באותו זמן. יש כאן צורה אחת במקום שתיים." },
  { label: "שיאים נפרדים", key: ["דו", "major"], voices: ["1 G4 G4 B4 A4 B4 E5 C5 D5 C5 B4 C5", "cf C4 E4 D4 F4 G4 E4 A4 G4 E4 D4 C4"], mark: [[0, 5], [1, 6]], note: "הקול העליון מגיע לשיא תיבה אחת לפני הקאנטוס. כשאחד יורד השני עוד עולה." },
];

export const TWO_WAYS: Example[] = [
  { label: "מלמעלה", key: ["דו", "major"], voices: ["1 G4 G4 B4 A4 B4 E5 C5 D5 C5 B4 C5", "cf C4 E4 D4 F4 G4 E4 A4 G4 E4 D4 C4"], note: "הקאנטוס בבס." },
  { label: "מלמטה", key: ["דו", "major"], voices: ["cf C4 E4 D4 F4 G4 E4 A4 G4 E4 D4 C4", "1 C4 G3 F3 D3 E3 E3 F3 G3 A3 B3 C4"], note: "אותו קאנטוס בקול העליון. הקול החדש הוא עכשיו הבס: הוא יורד לנקודה נמוכה אחת, ועולה ממנה בצעדים עד הסוף." },
];

export const ENDINGS: Example[] = [
  { label: "קול עליון, מז'ור", key: ["דו", "major"], starts: false, voices: ["1 C5 B4 C5", "cf E4 D4 C4"], note: "הקאנטוס יורד {2-1}, והקול העליון עולה {7-1}: סקסטה שנפתחת לאוקטבה." },
  { label: "קול תחתון, מז'ור", key: ["דו", "major"], starts: false, voices: ["cf F4 D4 C4", "1 A3 B3 C4"], note: "כאן {7} בקול התחתון: טרצה שנסגרת לפרימה. אפשר גם דצימה שנסגרת לאוקטבה." },
  { label: "קול עליון, מינור", key: ["לה", "minor"], starts: false, voices: ["1 A4 G#4 A4", "cf C4 B3 A3"], note: "במינור מגביהים את {7} לפני הסיום, בדיוק כמו בקאנטוס." },
  { label: "עם {6} מוגבה", key: ["לה", "minor"], starts: false, voices: ["1 F#4 G#4 A4", "cf D4 B3 A3"], note: "כש־{6} בא לפני {7} המוגבה, מגביהים גם אותו. בשאר התרגיל המינור נשאר טבעי." },
];

export const FITS: Fit[] = [
  {
    label: "מעל", key: ["דו", "major"], ...part, voices: ["1 G4 G4 B4 A4", "cf C4 E4 D4 F4"], gap: [0, 2], tries: ["F4", "A4", "B4", "C5", "D5"],
    good: { B4: "סקסטה. הקו קופץ טרצה, והקאנטוס זז בכיוון ההפוך.", F4: "טרצה, בצעד. שני הקולות יורדים יחד, וזה מותר: טרצה אינה מרווח זך.", D5: "אוקטבה בתנועה נגדית. מותר, וקצת חגיגי לאמצע הדרך." },
  },
  {
    label: "מתחת", key: ["פה", "major"], ...part, voices: ["cf A4 G4 Bb4 A4", "1 F4 E4 D4 F4"], gap: [1, 1], tries: ["D4", "E4", "G3", "C4", "Bb3"],
    good: { E4: "טרצה, בצעד. בחירה חלקה." },
  },
];
