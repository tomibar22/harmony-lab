import type { TcWorkbook } from "../workbook/tasks";

const STEP = ["קווינטה", "טרצה", "סקונדה", "טריטון"];
const CYCLES = ["קווינטות", "טרצות", "סקונדות", "טריטון"];

export const TC05: TcWorkbook = {
  unit: 5,
  title: "משולשים ומחזורי שורשים",
  lede: "קודם שומעים את הצעד, אחר כך מוצאים אותו בתווים, ובסוף כותבים אותו.",
  exercises: [
    {
      id: "ear",
      title: "לאן זז השורש",
      instructions: "שני אקורדים. כמה הצליל השני רחוק מהראשון?",
      items: [
        { kind: "ear", prompt: "באיזה מרווח זז השורש?", meter: [4, 4], s: "h F#4+A4+D5 F#4+A#4+C#5", b: "h D3 F#2", bpm: 60, options: STEP, answer: 1, is: [{ rule: "roots", cycle: ["thirds"] }], why: "מרה לפה♯. שני אקורדים מז'וריים, צליל משותף אחד." },
        { kind: "ear", prompt: "באיזה מרווח זז השורש?", meter: [4, 4], s: "h A4+C5+F5 B4+D5+G5", b: "h F2 G2", bpm: 60, options: STEP, answer: 2, is: [{ rule: "roots", cycle: ["seconds"] }], why: "מפה לסול. הכול עולה טון." },
        { kind: "ear", prompt: "באיזה מרווח זז השורש?", meter: [4, 4], s: "h G4+Bb4+Eb5 F4+Bb4+D5", b: "h Eb3 Bb2", bpm: 60, options: STEP, answer: 0, is: [{ rule: "roots", cycle: ["fifths"] }], why: "ממי♭ לסי♭. סי♭ משותף לשניהם." },
        { kind: "ear", prompt: "באיזה מרווח זז השורש?", meter: [4, 4], s: "h A4+C#5+E5 G4+Bb4+Eb5", b: "h A2 Eb3", bpm: 60, options: STEP, answer: 3, is: [{ rule: "roots", cycle: ["tritone"] }], why: "מלה למי♭. הרחוק ביותר שאפשר." },
      ],
    },
    {
      id: "cycle",
      title: "באיזה מחזור",
      instructions: "מתחת לכל אקורד, החל מהשני, סמנו איך השורש הגיע אליו.",
      items: [
        { kind: "label", key: "מצב יסוד", prompt: "כל האקורדים במצב יסוד.", ask: "cycle", palette: CYCLES, meter: [4, 4], s: "h B4+D5+G5 G4+C5+E5 | A4+C#5+E5 Bb4+D5+F5 | w B4+D5+F#5", b: "h G2 C3 | A2 Bb2 | w B2", bpm: 66, why: "קווינטה, טרצה, ושתי סקונדות של חצי טון." },
        { kind: "label", key: "עם היפוכים", prompt: "הבס כבר לא תמיד השורש.", ask: "cycle", palette: CYCLES, meter: [4, 4], s: "h F4+Bb4+D5 G4+C5+E5 | A4+C5+F5 A4+C#5+F#5 | w Ab4+C5+F5", b: "h Bb2 E3 | A2 F#2 | w Ab2", bpm: 66, why: "סי♭, דו, פה, פה♯ מינור, פה מינור." },
        { kind: "label", key: "רחוק", prompt: "כאן יש גם טריטון.", ask: "cycle", palette: CYCLES, meter: [4, 4], s: "h G#4+B4+E5 F4+Bb4+D5 | F#4+B4+D5 G4+B4+D5 | w F4+Ab4+Db5", b: "h E3 Bb2 | B2 G2 | w Db3", bpm: 66, why: "טריטון בהתחלה ובסוף. באמצע סקונדה וטרצה." },
      ],
    },
    {
      id: "root",
      title: "איפה השורש",
      instructions: "סמנו את השורש של כל משולש. שימו לב להיפוכים.",
      items: [
        { kind: "label", key: "דיאזים", prompt: "מה השורש?", ask: "root", palette: ["רה", "פה♯", "לה", "סי", "דו♯"], meter: [4, 4], s: "h F#4+A4+D5 E4+A4+C#5 | F#4+A4+C#5 F#4+B4+D5 | w E4+G#4+C#5", b: "h A2 C#3 | A2 D3 | w E3", bpm: 66, why: "חמישה היפוכים. הבס מנגן לה, דו♯, לה, רה ומי, ואף אחד מהם לא השורש." },
        { kind: "label", key: "במולים", prompt: "מה השורש?", ask: "root", palette: ["לה♭", "דו", "רה♭", "מי♭", "פה"], meter: [4, 4], s: "h F4+Ab4+Db5 Eb4+Ab4+C5 | F4+Ab4+C5 G4+Bb4+Eb5 | w G4+C5+Eb5", b: "h F2 C3 | Ab2 Bb2 | w G2", bpm: 66, why: "רה♭, לה♭, פה מינור, מי♭, דו מינור. לבס יש קו משלו, ולשורש דרך אחרת." },
      ],
    },
    {
      id: "build",
      title: "צליל אחד, הרבה אקורדים",
      instructions: "הקליד האפור נשאר. השלימו אותו למשולש צפוף.",
      items: [
        { kind: "keys", key: "רה כטרצה", prompt: "רה הוא הטרצה של משולש מז'ורי.", given: "D4", range: ["G3", "B4"], flats: true, want: [{ rule: "chords", are: ["M"] }, { rule: "rootline", notes: "Bb" }], model: "Bb3 D4 F4", why: "סי♭ מז'ור." },
        { kind: "keys", key: "רה כקווינטה", prompt: "רה הוא הקווינטה של משולש מינורי.", given: "D4", range: ["G3", "B4"], flats: true, want: [{ rule: "chords", are: ["m"] }, { rule: "rootline", notes: "G" }], model: "G3 Bb3 D4", why: "סול מינור." },
        { kind: "keys", key: "לה כטרצה", prompt: "לה הוא הטרצה של משולש מינורי.", given: "A3", range: ["E3", "G4"], want: [{ rule: "chords", are: ["m"] }, { rule: "rootline", notes: "F#" }], model: "F#3 A3 C#4", why: "פה♯ מינור." },
        { kind: "keys", key: "פה♯ כקווינטה", prompt: "פה♯ הוא הקווינטה של משולש מז'ורי.", given: "F#4", range: ["B3", "D5"], want: [{ rule: "chords", are: ["M"] }, { rule: "rootline", notes: "B" }], model: "B3 D#4 F#4", why: "סי מז'ור. ובאותו אופן פה♯ הוא גם טרצה של רה וגם שורש של פה♯." },
      ],
    },
    {
      id: "write",
      title: "לכתוב את הקול החסר",
      instructions: "כל אקורד צריך להיות משולש מז'ורי או מינורי שלם.",
      items: [
        { kind: "write", key: "רק טרצות", prompt: "כתבו את הבס. השורשים זזים תמיד בטרצה, והסיום על לה מז'ור.", open: ["b"], meter: [4, 4], s: "h E4+G4 Eb4+C5 | G#4+B4 E4+G#4 | w E4+C#5", b: "h C3 Ab2 | E3 C#3 | w A2", bpm: 60, want: [{ rule: "chords", are: ["Mm"] }, { rule: "roots", cycle: ["thirds"] }, { rule: "close", notes: "A C# E" }], why: "דו, לה♭, מי, דו♯ מינור, לה." },
        { kind: "write", key: "תנועה נגדית", prompt: "כתבו את הקול העליון. הוא זז תמיד בכיוון הפוך מהבס.", open: ["s"], meter: [4, 4], s: "h C5 D5 | Eb5 G5 | w E5", a: "h E4+G4 F4+Bb4 | Ab4+C5 B4+D5 | w G4+C5", b: "h C3 Bb2 | Ab2 G2 | w C3", bpm: 66, want: [{ rule: "chords", are: ["Mm"] }, { rule: "contrary" }], why: "הבס יורד עד סול, ולמעלה עולים עד השיא באותו מקום." },
        { kind: "write", key: "סול נשאר", prompt: "סול נשאר למעלה. השלימו בבס את הצליל השלישי, ואף פעם לא אותו צליל פעמיים ברצף.", open: ["b"], meter: [4, 4], s: "h G4 G4 | G4 G4 | w G4", a: "h E4 Eb4 | B3 Bb3 | w E4", b: "h C3 Bb2 | D3 Eb3 | w C3", bpm: 60, want: [{ rule: "chords", are: ["Mm"] }, { rule: "still", voices: ["b"] }], why: "לכל זוג יש שתי השלמות. בחירה אחת משנה גם את האקורד וגם את הקו." },
      ],
    },
    {
      id: "hunt",
      title: "המחזור נשבר",
      instructions: "הקישו על המקום שבו קרה משהו, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "טרצות", prompt: "השורשים היו אמורים לזוז תמיד בטרצות.", want: [{ rule: "chords", are: ["M"] }, { rule: "roots", cycle: ["thirds"] }], plant: "roots", meter: [4, 4], s: "h E4+G4+C5 G4+Bb4+Eb5 | F#4+A#4+C#5 E4+A4+C#5 | w F#4+B4+D#5", b: "h C3 Eb3 | F#2 A2 | w B2", bpm: 66, fix: { s: "h E4+G4+C5 G4+Bb4+Eb5 | F#4+A#4+C#5 E4+A4+C#5 | w E4+G4+C5", b: "h C3 Eb3 | F#2 A2 | w C3" }, why: "מלה לסי זו סקונדה. עוד טרצה קטנה הייתה מחזירה לדו." },
        { kind: "hunt", key: "רק מז'ור", prompt: "כל האקורדים היו אמורים להיות מז'וריים.", want: [{ rule: "chords", are: ["M"] }], plant: "chords", meter: [4, 4], s: "h F#4+A4+D5 F#4+B4+D#5 | G4+Bb4+D5 G#4+B4+E5 | w F#4+A4+D5", b: "h D3 B2 | G2 E3 | w D3", bpm: 66, fix: { s: "h F#4+A4+D5 F#4+B4+D#5 | G4+B4+D5 G#4+B4+E5 | w F#4+A4+D5", b: "h D3 B2 | G2 E3 | w D3" }, why: "סי♭ הופך את סול למינורי, והצבע מתכהה לרגע." },
        { kind: "hunt", key: "קווינטות", prompt: "השורשים היו אמורים לרדת בקווינטות. האקורדים יכולים להיות מז'וריים או מינוריים.", want: [{ rule: "chords", are: ["Mm"] }, { rule: "roots", cycle: ["fifths"] }], plant: null, meter: [4, 4], s: "h F#4+B4+D5 G#4+B4+E5 | A4+C5+E5 A4+D5+F#5 | w B4+D5+G5", b: "h B2 E3 | A2 D3 | w G2", bpm: 66, why: "סי, מי, לה, רה, סול. המז'ור והמינור מתחלפים, והמחזור נשאר." },
      ],
    },
    {
      id: "quiz",
      title: "לבחור דרך",
      instructions: "נגנו, השוו וענו.",
      items: [
        { kind: "quiz", key: "תחליף", prompt: "רוצים להגיע לדו, אבל רך יותר מ־V–I. איזו גרסה זזה בטרצה?", scores: [{ meter: [4, 4], s: "h G4+B4+D5 G4+C5+E5", b: "h G2 C3", bpm: 60 }, { meter: [4, 4], s: "h G4+B4+E5 G4+C5+E5", b: "h E3 C3", bpm: 60 }, { meter: [4, 4], s: "h A4+D5+F5 G4+C5+E5", b: "h D3 C3", bpm: 60 }], options: ["הראשונה", "השנייה", "השלישית"], answer: 1, is: [{ rule: "roots", cycle: ["thirds"] }], why: "iii–I. סול ומי נשארים, ורק סי עולה לדו." },
        { kind: "quiz", key: "מה מחזיק", prompt: "מה מחזיק את הרצף הזה יחד?", music: { meter: [4, 4], s: "h F4+A4+C5 E4+A4+C5 | Eb4+Ab4+C5 E4+G4+C5", b: "h F2 A2 | Ab2 C3", bpm: 60 }, options: ["צליל משותף", "סולם אחד", "מחזור קווינטות"], answer: 0, is: [{ rule: "hold", notes: "C" }], why: "דו נשאר בקול העליון בכל ארבעת האקורדים." },
        { kind: "quiz", key: "איך לרכך", prompt: "רצף של משולשים עולה בקווינטות מקבילות, ורוצים שהקולות יישמעו עצמאיים. מה הכי יעזור?", options: ["בס שיורד מולם", "אותו רצף לאט יותר", "להכפיל את השורש"], answer: 0, why: "תנועה נגדית שוברת את הגוש, גם אם המקבילות נשארות למעלה." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "כתבו כורל של שמונה אקורדים בלי אף דומיננטה.",
          steps: [
            "בחרו צליל ראשון ואחרון בקול העליון, וקו ברור ביניהם.",
            "לכל צליל בחרו אחד מששת המשולשים שלו. אל תישארו בסולם אחד.",
            "ודאו שבין כל שני אקורדים יש צליל משותף או צעד של חצי טון.",
            "כתבו בס בתנועה נגדית לקו העליון, גם אם צריך היפוכים.",
          ],
        },
      ],
    },
  ],
};
