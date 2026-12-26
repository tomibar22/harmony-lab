import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const C = { meter: [4, 4] as [number, number], bpm: 96 };
const SW = { meter: [4, 4] as [number, number], bpm: 120, swing: true as const, click: true as const, count: true as const };
const TOP = ["s" as const];

export const JZ07: TcWorkbook = {
  unit: 7,
  title: "מינור מלודי",
  lede: "סולם אחד, הרבה אקורדים. למצוא אותו ולהשתמש בו.",
  exercises: [
    {
      id: "ear",
      title: "איזה סולם?",
      instructions: "הקשיבו לטרצה, ואחר כך לסוף הסולם.",
      items: [
        { kind: "ear", prompt: "איזה סולם מתנגן מעל האקורד המינורי?", ...C, sig: -2, s: "e G4 A4 Bb4 C5 D5 E5 F#5 G5 | w D5", b: "w G2+Bb2+E3 | G2+Bb2+E3", options: ["מינור מלודי", "דורי", "מז׳ור"], answer: 0, is: [{ rule: "all", tonic: "G", scale: "melodicMinor", voices: TOP }], why: "טרצה קטנה למטה, מי ופה♯ למעלה." },
        { kind: "ear", prompt: "איזה סולם מתנגן מעל הדומיננטה?", ...C, s: "e C4 Db4 Eb4 E4 Gb4 Ab4 Bb4 C5 | w Ab4", b: "w C3+Bb3+E4 | C3+Bb3+E4", options: ["לידי דומיננטי", "alt", "מיקסולידי"], answer: 1, is: [{ rule: "all", tonic: "Db", scale: "melodicMinor", voices: TOP }], why: "כמעט כל הצלילים נעים בצעדים קטנים בהתחלה, ובטונים שלמים בסוף. זה רה♭ מינור מלודי." },
        { kind: "ear", prompt: "ואיזה סולם מעל הדומיננטה הזאת?", ...C, s: "e C4 D4 E4 F#4 G4 A4 Bb4 C5 | w F#4", b: "w C3+Bb3+E4 | C3+Bb3+E4", options: ["לידי דומיננטי", "alt", "מיקסולידי"], answer: 0, is: [{ rule: "all", tonic: "G", scale: "melodicMinor", voices: TOP }], why: "בהיר, עם קוורטה מוגבהת. זה סול מינור מלודי." },
      ],
    },
    {
      id: "source",
      title: "מאיזה מינור?",
      instructions: "הקישו על אקורד ובחרו את המינור המלודי שלו.",
      items: [
        { kind: "label", key: "ארבעה אקורדים", prompt: "alt חצי טון מעל, m7♭5 טרצה קטנה מעל, 7♯11 קווינטה מעל.", ask: { given: ["פה", "רה♭", "פה", "סול"] }, palette: ["רה♭", "פה", "סול", "לה"], ...C, s: "w Ab4+C5+D5 | E4+Bb4+Eb5 | Ab4+D5+E5 | E4+Bb4+F#5", b: "w D3 | C3 | Bb2 | C3", changes: "Dm7b5 | C7alt | Bb7#11 | C7#11", why: "Dm7♭5 ו־B♭7♯11 באים מאותו סולם, פה מינור. שני האקורדים על דו באים משני סולמות שונים." },
      ],
    },
    {
      id: "keys",
      title: "לבנות מהסולם",
      instructions: "השורש אפור. הוסיפו לפי הסימן.",
      items: [
        { kind: "keys", key: "Fm(maj7)", prompt: "בנו שורש, 3, ‏5 ו־7.", given: "F3", range: ["F3", "G4"], flats: true, want: [{ rule: "fits", to: "FmM7" }, { rule: "has", notes: "C" }, { rule: "count", n: 4 }], model: "F3 Ab3 C4 E4", why: "לה♭, דו, מי. משולש מוגדל מעל פה." },
        { kind: "keys", key: "A♭maj7♯5", prompt: "בנו שורש, 3, ‏♯5 ו־7.", given: "Ab3", range: ["G3", "A4"], flats: true, want: [{ rule: "fits", to: "Abmaj7#5" }, { rule: "count", n: 4 }], model: "Ab3 C4 E4 G4", why: "דו, מי, סול: משולש דו מז׳ור מעל לה♭." },
        { kind: "keys", key: "D7alt", prompt: "בנו שורש, 7, ‏3 ו־♯9.", given: "D3", range: ["D3", "G4"], want: [{ rule: "fits", to: "D7alt" }, { rule: "has", notes: "F" }, { rule: "count", n: 4 }], model: "D3 C4 F#4 F4", why: "דו, פה♯, פה. בפריסה טובה פה יושב למעלה, מעל פה♯." },
      ],
    },
    {
      id: "bass",
      title: "להחליף בס",
      instructions: "יד ימין מחזיקה ארבעה צלילים של סול מינור מלודי. כתבו בס שנותן את הסימנים.",
      items: [
        { kind: "write", key: "סול מינור", prompt: "Gm6, ‏C13, ‏F♯7alt, ‏B♭maj7♯11, ואז חזרה.", open: ["b"], ...C, sig: -2, s: "h E4+A4+Bb4+D5 E4+A4+Bb4+D5 | E4+A4+Bb4+D5 E4+A4+Bb4+D5 | w E4+A4+Bb4+D5", b: "h G2 C3 | F#2 Bb2 | w G2", changes: "Gm6 C13 | F#7alt Bbmaj7#11 | Gm6", want: [{ rule: "fits" }, { rule: "member", at: "low", are: ["1"] }], why: "סול, דו, פה♯, סי♭, סול. דרגות 1, ‏4, ‏7, ‏3 ו־1 של סול מינור מלודי." },
      ],
    },
    {
      id: "hunt",
      title: "צליל מסולם אחר",
      instructions: "כל תיבה בסולם שלה. הקישו על צליל שלא שייך, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "סול מינור", prompt: "Am7♭5 בדו מינור מלודי, D7alt במי♭ מינור מלודי.", want: [{ rule: "inside", voices: TOP }], plant: "inside", ...SW, sig: -2, s: "e C5 Eb5 G5 F5 Eb5 C5 B4 A4 | Bb4 Ab4 F#4 E4 F4 Ab4 Bb4 C5 | w D5", b: "w A2+G3+C4+Eb4 | D3+C4+F#4 | G2+Bb3+E4", changes: "Am7b5 | D7alt | Gm6", fix: { s: "e C5 Eb5 G5 F5 Eb5 C5 B4 A4 | Bb4 Ab4 F#4 Eb4 F4 Ab4 Bb4 C5 | w D5", b: "w A2+G3+C4+Eb4 | D3+C4+F#4 | G2+Bb3+E4" }, why: "מי הוא 9 של רה. ב־alt אין 9 רגילה, רק מי♭ ופה." },
        { kind: "hunt", key: "לידי דומיננטי", prompt: "B♭7♯11 ואז A7alt, בדרך לרה מינור.", want: [{ rule: "inside", voices: TOP }], plant: null, ...SW, sig: -1, s: "e F5 E5 D5 C5 Ab4 G4 F4 D4 | F4 G4 Bb4 C5 C#5 Eb5 C#5 Bb4 | w A4", b: "w Bb2+Ab3+D4 | A2+G3+C#4 | D3+F3+B3", changes: "Bb7#11 | A7alt | Dm6", why: "פה מינור מלודי, ואז סי♭ מינור מלודי." },
      ],
    },
    {
      id: "line",
      title: "קו על ii–V–i",
      instructions: "כתבו מנגינה בתוך שלושת הסולמות.",
      items: [
        { kind: "write", key: "רה מינור", prompt: "Em7♭5 בסול מינור מלודי, A7alt בסי♭ מינור מלודי, Dm6. בלי לחזור על צליל, ובלי קפיצה גדולה מקווינטה.", open: ["s"], hints: { s: [0] }, ...SW, sig: -1, s: "q Bb4 D5 F#5 E5 | F5 Eb5 C#5 Bb4 | w A4", b: "w E3+D4+G4 | A2+G3+C#4 | D3+F3+B3", changes: "Em7b5 | A7alt | Dm6", want: [{ rule: "inside", voices: TOP }, { rule: "leap", max: 7, voices: TOP }, { rule: "still", voices: TOP }, { rule: "lands", tones: "1 3 5 6 7 9", beats: [1], cols: [8], voices: TOP }], why: "נסו לפחות פעם אחת לשים על Em7♭5 את פה♯, ה־9 הטבעית. זה הצליל שמבדיל את הסולם הזה מלוקרי." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "על הפסנתר.",
      items: [
        { kind: "open", prompt: "שנים־עשר מינורים.", steps: ["נגנו מינור מלודי מכל צליל, בעלייה ובירידה.", "אחרי כל סולם נגנו ביד שמאל את ה־alt שלו: חצי טון מתחת לשורש.", "בחרו פריסה אחת של ארבעה צלילים מהמעבדה, והעבירו אותה לכל שנים־עשר הסולמות.", "סמנו באילו סולמות היד עוד מהססת, ומחר התחילו מהם."] },
      ],
    },
  ],
};
