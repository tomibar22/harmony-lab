import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const SW = { meter: [4, 4] as [number, number], bpm: 120, swing: true as const, click: true as const, count: true as const };
const BO = { meter: [4, 4] as [number, number], bpm: 126, count: true as const };
const TOP = ["s" as const];
const [X, Y] = ["Db4+F4+Ab4+C5", "Db4+F4+G4+C5"];
const BASS = "q Bb2 Db3 F3 E3 | Eb3 Db3 Bb2 G2";
const HITS = [
  { s: `h ${X} ${X} | ${Y} ${Y}`, b: BASS },
  { s: `q. ${X} e ${X} h - | q. ${Y} e ${Y} h -`, b: BASS },
  { s: `q - ${X} - ${X} | q - ${Y} - ${Y}`, b: BASS },
];

export const JZ17: TcWorkbook = {
  unit: 17,
  title: "ליווי",
  lede: "להקשיב למקום של האקורד בתיבה.",
  exercises: [
    {
      id: "ear",
      title: "איפה נפל האקורד?",
      instructions: "תיבה אחת של ספירה, ואז שתי תיבות. הבס הולך על כל פעמה.",
      items: [
        { kind: "ear", prompt: "איזה קצב מנגנים האקורדים?", ...SW, sig: -5, ...HITS[1], options: ["1 ו־3", "1 ואחרי 2", "2 ו־4"], answer: 1, scores: HITS, is: [{ rule: "strikes", at: [[1, 2.5]], voices: TOP }], why: "צ׳רלסטון. אחרי האקורד השני יש שתי פעמות של שקט." },
        { kind: "ear", prompt: "איזה קצב מנגנים האקורדים?", ...SW, sig: -5, ...HITS[2], options: ["1 ו־3", "1 ואחרי 2", "2 ו־4"], answer: 2, scores: HITS, is: [{ rule: "strikes", at: [[2, 4]], voices: TOP }], why: "האקורד נופל בדיוק עם הקליק." },
        { kind: "ear", prompt: "סווינג או בוסה?", ...BO, sig: 2, s: "q F#4+A4+C#5 e - F#4+A4+C#5~ F#4+A4+C#5 e - q F#4+A4+C#5 | q - F#4+B4+C#5 e - q F#4+B4+C#5 e -", b: "q. D3 e A2 q. A2 e D3 | q. D3 e A2 q. A2 e D3", options: ["בוסה", "סווינג"], answer: 0, is: [{ rule: "strikes", at: [[1, 2.5, 4], [2, 3.5]], voices: TOP }], why: "השמיניות שוות, והאקורדים הולכים על הקלאבה." },
      ],
    },
    {
      id: "tap",
      title: "איפה הקדמה?",
      instructions: "הקישו על כל מקום שבו האקורד מגיע לפני התיבה שלו.",
      items: [
        { kind: "tap", key: "ארבע תיבות", prompt: "חפשו אקורד אחרי 4 שכבר שייך לתיבה הבאה.", find: { cols: [2, 7] }, ...SW, sig: 1, s: "q. G4+B4+C5+E5 e - q - e - F#4+B4+C5+E5~ | q F#4+B4+C5+E5 q - F#4+A4+C5+E5 q - | q. F#4+A4+B4+D5 e - q - e - G4+B4+C5+E5~ | w G4+B4+C5+E5", b: "w A2 | D3 | G2 | A2", changes: "Am7 | D7 | Gmaj7 | Am7", why: "שתי הקדמות: אל D7 ואל Am7. אל Gmaj7 הגענו בזמן." },
      ],
    },
    {
      id: "keys",
      title: "אקורד עם קול עליון",
      instructions: "הצליל העליון קבוע, כי הוא חלק ממנגינה. בנו מתחתיו.",
      items: [
        { kind: "keys", key: "Cm7", prompt: "רה למעלה. הוסיפו את 3 ו־7. שלושה צלילים בסך הכול.", given: "D5", range: ["D4", "E5"], flats: true, want: [{ rule: "fits", to: "Cm7" }, { rule: "count", n: 3 }, { rule: "top", notes: "D" }], model: "Eb4 Bb4 D5", why: "מי♭ וסי♭. רה היא 9." },
        { kind: "keys", key: "F7", prompt: "רה נשאר למעלה. שוב 3 ו־7.", given: "D5", range: ["D4", "E5"], flats: true, want: [{ rule: "fits", to: "F7" }, { rule: "count", n: 3 }, { rule: "top", notes: "D" }], model: "Eb4 A4 D5", why: "רק סי♭ ירד ללה. רה הוא עכשיו 13." },
        { kind: "keys", key: "B♭maj7", prompt: "ועכשיו דו למעלה.", given: "C5", range: ["C4", "E5"], flats: true, want: [{ rule: "fits", to: "Bbmaj7" }, { rule: "count", n: 3 }, { rule: "top", notes: "C" }], model: "D4 A4 C5", why: "רה ולה. הקול העליון ירד מרה לדו, וסגר משפט." },
      ],
    },
    {
      id: "write",
      title: "ללוות סולו",
      instructions: "פעם אחת אתם הליווי, ופעם אחת הקול שמעליו.",
      items: [
        { kind: "write", key: "סול מז׳ור", prompt: "הסולו כתוב, וגם האקורד הראשון. כתבו מתחתיו 3 ו־7 של כל אקורד. 7 יורדת ל־3.", open: ["t", "b"], hints: { t: [1], b: [1] }, ...SW, sig: 1, s: "e - E5 G5 E5 C5 B4 A4 G4 | F#4 A4 C5 E5 h D5 | w B4", t: "h - G3 | - F#3 | w F#3", b: "h - C3 | - C3 | w B2", changes: "Am7 | D7 | Gmaj7", want: [{ rule: "clear", min: 1 }, { rule: "line", notes: "G F# F#", voices: ["t"] }, { rule: "line", notes: "C C B", voices: ["b"] }], why: "סול–דו, פה♯–דו, פה♯–סי. בכל פעם זז קול אחד בלבד." },
        { kind: "write", key: "מנגינה מעל 3 ו־7", prompt: "הפעם 3 ו־7 כתובים, ואתם כותבים את הקול העליון. בכל אקורד צליל של הסולם שלו, בלי לחזור על צליל ובלי קפיצה גדולה מטרצה. בסוף 9 של E♭maj7.", open: ["s"], hints: { s: [0] }, ...BO, bpm: 92, sig: -3, s: "h C5 D5 | F5 D5 | C5 D5 | w F5", a: "h Ab4 Ab4 | Ab4 Ab4 | Ab4 Ab4 | w G4", b: "h Eb4 Eb4 | D4 D4 | D4 D4 | w D4", changes: "Fm7 | Bb7 | . | Ebmaj9", want: [{ rule: "inside", voices: TOP }, { rule: "leap", max: 4, voices: TOP }, { rule: "still", voices: TOP }, { rule: "lands", tones: "9", beats: [1], voices: TOP, cols: [6] }], why: "נגנו את זה שוב, ובכל תיבה שנו רק את הקצב. המנגינה תישאר." },
      ],
    },
    {
      id: "hunt",
      title: "מי נפל לא במקום?",
      instructions: "הקישו על המקום הבעייתי, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "צ׳רלסטון", prompt: "בכל תיבה: 1 ואחרי 2.", want: [{ rule: "strikes", at: [[1, 2.5]], voices: TOP }], plant: "strikes", ...SW, sig: 2, s: "q. G4+B4+D5 e G4+B4+D5 h - | q G4+A4+C#5 G4+A4+C#5 h - | q. F#4+A4+C#5 e F#4+A4+C#5 h -", b: "w E2 | A2 | D2", changes: "Em7 | A7 | Dmaj7", fix: { s: "q. G4+B4+D5 e G4+B4+D5 h - | q. G4+A4+C#5 e G4+A4+C#5 h - | q. F#4+A4+C#5 e F#4+A4+C#5 h -", b: "w E2 | A2 | D2" }, why: "בתיבה השנייה האקורד נפל על 2 במקום אחריו. חצי פעמה, וכל הריקוד נעלם." },
        { kind: "hunt", key: "רגיסטר", prompt: "הליווי צריך להישאר מתחת לסולו.", want: [{ rule: "clear", min: 1 }], plant: "clear", ...SW, sig: -2, s: "e - G4 Bb4 D5 F5 D5 Bb4 G4 | q A4 D5 h Eb5 | w D5", b: "h - Eb3+Bb3 | A3+Eb4+G4+C5 - | w D3+A3", changes: "Cm7 | F7 | Bbmaj7", fix: { s: "e - G4 Bb4 D5 F5 D5 Bb4 G4 | q A4 D5 h Eb5 | w D5", b: "h - Eb3+Bb3 | Eb3+A3 - | w D3+A3" }, why: "בתיבה השנייה הסולו ירד ללה, והאקורד נשאר למעלה." },
        { kind: "hunt", key: "קלאבה", prompt: "1, אחרי 2 ו־4. בתיבה השנייה: 2 ואחרי 3.", want: [{ rule: "strikes", at: [[1, 2.5, 4], [2, 3.5]], voices: TOP }], plant: null, ...BO, s: "q C4+E4+G4+A4 e - C4+E4+G4+A4~ C4+E4+G4+A4 e - q C4+E4+G4+A4 | q - C4+E4+G4+A4 e - q C4+E4+G4+A4 e -", b: "w A2 | F2", why: "שלוש ועוד שתיים, בלי אף סטייה." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "עם הקלטה, או עם חבר.",
      items: [
        { kind: "open", prompt: "ללוות מישהו.", steps: ["בחרו הקלטה איטית עם סולו שאתם אוהבים.", "נגנו איתה רק שני אקורדים בכל ארבע תיבות.", "הקליטו את עצמכם. האם שמעתם את הסולן, או את עצמכם?", "כתבו קצב אחד של שתי תיבות ששמעתם מהפסנתרן המקורי."] },
      ],
    },
  ],
};
