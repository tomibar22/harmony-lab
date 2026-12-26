import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const M = ["1:2", "1:3", "1:5"];

export const BB10: TcWorkbook = {
  unit: 10,
  title: "שלושה מודלים",
  lede: "חצי טון, ואחריו צעד גדול יותר. איזה?",
  exercises: [
    {
      id: "ear",
      title: "איזה מודל?",
      instructions: "הקשיבו לצעד הגדול שאחרי כל חצי טון.",
      items: [
        { kind: "ear", prompt: "איזה מודל שמעתם?", meter: [4, 4], s: "q G4 Ab4 Bb4 B4 | C#5 D5 E5 F5 | h G5 G5", bpm: 112, options: M, answer: 0, is: [{ rule: "scale", tonic: "G", scale: "octatonic" }], why: "חצי טון וטון לאורך כל הדרך." },
        { kind: "ear", prompt: "איזה מודל שמעתם?", meter: [4, 4], s: "q D4 D#4 F#4 G4 | A#4 B4 h D5", bpm: 112, options: M, answer: 1, is: [{ rule: "scale", tonic: "D", scale: "hexaSymmetric" }], why: "חצי טון וטרצה קטנה." },
        { kind: "ear", prompt: "איזה מודל שמעתם?", meter: [4, 4], s: "q E4 F4 A#4 B4 | E5 F5 h E5", bpm: 112, options: M, answer: 2, is: [{ rule: "scale", tonic: "E", scale: "oneFive" }], why: "חצי טון וקוורטה." },
      ],
    },
    {
      id: "label",
      title: "מודל שמתחלף",
      instructions: "בחרו כמה חצאי טונים יש מהצליל הקודם. המנגינה מתחילה במודל אחד וממשיכה באחרים.",
      items: [
        { kind: "label", key: "שלושתם", prompt: "איפה מתחלף הצעד הגדול?", ask: "step", palette: ["1", "2", "3", "5"], meter: [4, 4], s: "q A3 Bb3 C4 C#4 | D#4 E4 G4 Ab4 | B4 C5 F5 F#5", bpm: 92, why: "קודם 2, אחר כך 3, ולבסוף 5. חצי הטון נשאר קבוע." },
      ],
    },
    {
      id: "tap",
      title: "מחוץ למודל",
      instructions: "הקישו על כל צליל שלא שייך.",
      items: [
        { kind: "tap", key: "1:2 על רה", prompt: "רה, מי♭, פה, פה♯, סול♯, לה, סי, דו.", find: { out: ["D", "octatonic"] }, meter: [4, 4], s: "q D4 F4 E4 F#4 | A4 G#4 B4 Bb4 | C5 B4 h A4", bpm: 96, why: "מי וסי♭. שניהם נמצאים באמצע של צעד גדול." },
        { kind: "tap", key: "1:3 על מי", prompt: "מי, פה, סול♯, לה, דו, דו♯.", find: { out: ["E", "hexaSymmetric"] }, meter: [4, 4], s: "q E4 G#4 A4 B4 | C5 C#5 A4 G4 | G#4 F4 h E4", bpm: 96, why: "סי וסול." },
      ],
    },
    {
      id: "keys",
      title: "לבנות מודל",
      instructions: "הצליל האפור הוא הבית.",
      items: [
        { kind: "keys", key: "1:5 על סול", prompt: "ארבעה צלילים בסך הכול.", given: "G4", range: ["F4", "G5"], want: [{ rule: "all", tonic: "G", scale: "oneFive" }, { rule: "count", n: 4 }], model: "G4 G#4 C#5 D5", why: "סול, סול♯, דו♯, רה." },
        { kind: "keys", key: "1:3 על פה", prompt: "שישה צלילים בסך הכול.", given: "F4", range: ["F4", "G5"], want: [{ rule: "all", tonic: "F", scale: "hexaSymmetric" }, { rule: "count", n: 6 }], model: "F4 F#4 A4 A#4 C#5 D5", why: "פה, פה♯, לה, לה♯, דו♯, רה. שני משולשים מוגדלים." },
        { kind: "keys", key: "אקורד מתוך 1:2", prompt: "המודל הוא 1:2 על דו. בנו מתוכו מז׳ור־מינור על מי♭, בסדר 3+5+3.", given: "G4", range: ["F4", "A5"], flats: true, want: [{ rule: "chords", are: ["majmin"] }, { rule: "stack", semis: [3, 5, 3] }, { rule: "scale", tonic: "C", scale: "octatonic" }], model: "G4 Bb4 Eb5 Gb5", why: "סול, סי♭, מי♭, סול♭. מי♭ נמצא על הציר של דו." },
      ],
    },
    {
      id: "write",
      title: "להמשיך",
      instructions: "כתבו את הצלילים החסרים.",
      items: [
        { kind: "write", key: "סיבוב", prompt: "5 למטה, 2 למעלה, וחוזר חלילה. המשיכו עד שמגיעים לרה.", open: ["s"], hints: { s: [0, 1, 2] }, meter: [4, 4], s: "q D6 A5 B5 F#5 | G#5 D#5 F5 C5 | w D5", bpm: 96, want: [{ rule: "line", notes: "D6 A5 B5 F#5 G#5 D#5 F5 C5 D5" }], why: "הפעמות החזקות עוברות על רה, סי, סול♯ ופה, ציר שלם." },
        { kind: "write", key: "בס על ציר", prompt: "ביד הימנית משולשים מז׳וריים. כתבו לכל אחד את השורש שלו בבס.", open: ["b"], hints: { b: [0] }, meter: [4, 4], s: "h B4+D5+G5 D5+F5+Bb5 | G#4+C#5+E#5 G#4+B4+E5", b: "h G2 Bb2 | C#3 E3", bpm: 72, want: [{ rule: "bass", notes: "G Bb C# E" }, { rule: "chords", are: ["M"] }], why: "סול, סי♭, דו♯, מי. ארבעת השורשים של ציר הדומיננטה, וכולם מתוך מודל 1:2 על סול." },
      ],
    },
    {
      id: "hunt",
      title: "איפה המודל נשבר?",
      instructions: "הקישו על המקום שבו התוכנית נשברה, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "1:2 על מי", prompt: "התוכנית: רק צלילי מודל 1:2 על מי.", want: [{ rule: "scale", tonic: "E", scale: "octatonic" }], plant: "scale", meter: [4, 4], s: "q E4 F4 G4 G#4 | B4 A#4 B4 C#5 | D5 C5 h B4", bpm: 104, fix: { s: "q E4 F4 G4 G#4 | B4 A#4 B4 C#5 | D5 C#5 h B4" }, why: "דו לא שייך. אחרי סי בא טון, ולכן דו♯." },
        { kind: "hunt", key: "1:3", prompt: "התוכנית: רק צעדים של 1 ושל 3.", want: [{ rule: "moves", semis: [1, 3] }], plant: null, meter: [4, 4], s: "q Bb3 B3 D4 Eb4 | F#4 G4 F#4 Eb4 | D4 B3 h Bb3", bpm: 104, why: "עולים על המודל ויורדים באותה דרך." },
        { kind: "hunt", key: "ציר", prompt: "התוכנית: ארבעה משולשים על ציר הסובדומיננטה של דו.", want: [{ rule: "fn", tonic: "C", are: ["S", "S", "S", "S"] }], plant: "fn", meter: [4, 4], s: "h A4+C5+F5 C5+Eb5+Ab5 | B4+D#5+F#5 Ab4+Db5+F5", b: "h F2 Ab2 | B2 Db3", bpm: 72, fix: { s: "h A4+C5+F5 C5+Eb5+Ab5 | B4+D#5+F#5 A4+D5+F#5", b: "h F2 Ab2 | B2 D3" }, why: "רה♭ שייך לציר הדומיננטה. את הסיבוב משלים רה." },
      ],
    },
    {
      id: "quiz",
      title: "לחבר",
      instructions: "ענו, ואחר כך בדקו בפסנתר.",
      items: [
        { kind: "quiz", key: "איזה סולם", prompt: "אקורד G7 עומד לפני דו. באיזה סולם 1:2 תבחרו כדי לאלתר עליו?", options: ["1:2 על סול", "1:2 על דו", "1:2 על רה"], answer: 0, why: "סול, לה♭, סי♭, סי, דו♯, רה, מי, פה. כל צלילי האקורד בפנים, והסולם הוא של ציר הדומיננטה." },
        { kind: "quiz", key: "חלוקה", prompt: "במודל 1:5 שני טריטונים. מה המרחק ביניהם?", options: ["חצי טון", "טון", "קוורטה"], answer: 0, why: "דו–פה♯, ודו♯–סול." },
        { kind: "quiz", key: "בלי סולם", prompt: "באיזה מודל אין אף משולש מז׳ורי או מינורי?", options: ["1:5", "1:3", "1:2"], answer: 0, why: "ארבעת הצלילים שלו לא מכילים טרצות בכלל." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "כתבו שלוש מנגינות של ארבע תיבות, אחת בכל מודל, עם אותו מקצב בדיוק.",
          steps: [
            "קבעו מקצב פשוט ואל תשנו אותו.",
            "התחילו ב־1:5. יש לכם ארבעה צלילים בלבד, אז השתמשו בשתיקות.",
            "ב־1:3 חפשו מקום להשמיע מז׳ור ומינור על אותו שורש.",
            "ב־1:2 סיימו על הצליל התחתון של זוג, ואחר כך על העליון. איזה סוף יציב יותר?",
          ],
        },
      ],
    },
  ],
};
