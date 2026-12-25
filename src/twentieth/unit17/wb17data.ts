import type { TcWorkbook } from "../workbook/tasks";

const M = "M" as const, m = "m" as const;

export const TC17: TcWorkbook = {
  unit: 17,
  title: "מרכז ומודולציה",
  lede: "איפה הבית, ואיך עוברים לבית אחר.",
  exercises: [
    {
      id: "ear",
      title: "לשמוע בית",
      instructions: "שירו בלב את הצליל שמרגיש יציב, ואז ענו.",
      items: [
        { kind: "ear", prompt: "האם סיימנו באותו מרכז שבו התחלנו?", meter: [4, 4], s: "h D4+G4+B4 E4+G4+C5 | D4+F#4+A4 D4+G4+B4 | D#4+F#4+B4 E4+G#4+B4", b: "h G2 C3 | D3 G2 | B2 E3", bpm: 76, options: ["כן", "לא"], answer: 1, is: [{ rule: "close", notes: "E G# B", bass: "E" }], why: "התחלנו בסול מז'ור וסיימנו במי מז'ור." },
        { kind: "ear", prompt: "הצליל האחרון של המנגינה, האם הוא הבית?", meter: [4, 4], s: "q D5 F#5 A5 F#5 | G5 E5 C#5 E5 | D5 A4 B4 C#5 | w E5", bpm: 100, options: ["כן, הגענו", "לא, נשארנו באוויר"], answer: 1, is: [{ rule: "scale", tonic: "D", scale: "ionian" }], why: "הבית הוא רה. המנגינה נעצרת צעד אחד מעליו." },
        { kind: "ear", prompt: "איך עברנו אל המרכז החדש?", meter: [4, 4], s: "h F#4+A4+D5 E4+A4+C#5 | F#4+A4+D5 G4+Bb4+Eb5 | F4+Bb4+D5 G4+Bb4+Eb5", b: "h D3 A2 | D3 Eb3 | Bb2 Eb3", bpm: 72, options: ["כל הקולות גלשו בחצי טון", "דרך אקורד משותף", "בקפיצה של טרצה"], answer: 0, is: [{ rule: "parallel", cols: [2, 3] }], why: "רה מז'ור עולה כולו למי♭ מז'ור, ואז סי♭ מאשר את הבית החדש." },
        { kind: "ear", prompt: "באיזה מרחק עומדים העמודים מהטוניקה?", meter: [4, 4], s: "h E4+A4+C#5 F4+A4+C5 | E#4+G#4+C#5 E4+A4+C#5", b: "h A2 F2 | C#3 A2", bpm: 72, options: ["קווינטה", "טרצה", "סקונדה"], answer: 1, is: [{ rule: "roots", cycle: ["thirds"] }], why: "לה במרכז, פה ודו♯ סביבו, טרצה גדולה מכל צד." },
      ],
    },
    {
      id: "label",
      title: "אותו אקורד, תפקיד אחר",
      instructions: "הקישו על כל אקורד ובחרו את הדרגה שלו.",
      items: [
        { kind: "label", key: "בסול מז'ור", prompt: "הבית הוא סול. מה הדרגה של כל אקורד?", ask: { degree: ["G", "ionian"] }, palette: ["I", "ii", "iii", "IV", "V", "vi"], meter: [4, 4], s: "h E4+G4+B4 E4+G4+C5 | E4+A4+C5 D4+G4+B4", b: "h E3 C3 | A2 G2", bpm: 76, why: "מי מינור הוא הסובמדיאנטה, ודו הוא הסובדומיננטה. לה מינור הוא הסופרטוניקה, והבית בסוף." },
        { kind: "label", key: "בדו מז'ור", prompt: "בדיוק אותם אקורדים, והבית הוא דו. מה הדרגות עכשיו?", ask: { degree: ["C", "ionian"] }, palette: ["I", "ii", "iii", "IV", "V", "vi"], meter: [4, 4], s: "h E4+G4+B4 E4+G4+C5 | E4+A4+C5 D4+G4+B4", b: "h E3 C3 | A2 G2", bpm: 76, why: "כל אקורד קיבל תפקיד חדש. עכשיו הסוף הוא דומיננטה, ומחכים להמשך." },
      ],
    },
    {
      id: "tap",
      title: "איפה זה קורה",
      instructions: "הקישו על כל המקומות שמתאימים.",
      items: [
        { kind: "tap", key: "לעזוב", prompt: "מתחילים בדו מז'ור. סמנו כל אקורד שכבר לא שייך אליו.", find: { out: ["C", "ionian"] }, meter: [4, 4], s: "h E4+G4+C5 F4+A4+C5 | F4+A4+D5 E4+G#4+B4 | E4+A4+C#5 F#4+A4+D5 | w E4+A4+C#5", b: "h C3 F2 | D3 E3 | A2 D3 | w A2", bpm: 80, why: "מי מז'ור מביא סול♯, ומכאן הכול בלה מז'ור. רה מינור הוא האקורד האחרון מהבית הישן." },
        { kind: "tap", key: "גשרים", prompt: "סמנו את האקורדים שחיים גם בפה מז'ור וגם בסול מז'ור.", find: { cols: [3, 5] }, meter: [4, 4], s: "h F4+A4+C5 F4+Bb4+D5 | F4+A4+D5 E4+A4+C5 | F#4+A4+D5 E4+G4+C5 | w D4+G4+B4", b: "h F2 Bb2 | D3 A2 | D3 C3 | w G2", bpm: 80, why: "רק לה מינור ודו מז'ור. ברה מינור יש פה, וברה מז'ור יש פה♯, ולכן כל אחד מהם שייך רק לצד אחד." },
      ],
    },
    {
      id: "keys",
      title: "לבנות גשר ועמוד",
      instructions: "הקישו על הקלידים ובנו את האקורד.",
      items: [
        { kind: "keys", key: "גשר", prompt: "בנו משולש שחי גם בדו מז'ור וגם ברה מז'ור.", range: ["C3", "C5"], want: [{ rule: "chords", are: [M, m] }, { rule: "scale", tonic: "C", scale: "ionian" }, { rule: "scale", tonic: "D", scale: "ionian" }], model: "E3 G3 B3", why: "יש שניים בלבד: מי מינור וסול מז'ור. בכל אחר יש דו או פה, או דו♯ או פה♯." },
        { kind: "keys", key: "עמוד", prompt: "הטוניקה היא לה♭. בנו את העמוד שנמצא טרצה גדולה מתחתיה, משולש מז'ורי.", flats: true, range: ["C3", "C5"], want: [{ rule: "chords", are: [M] }, { rule: "rootline", notes: "E" }], model: "E3 G#3 B3", why: "ארבעה חצאי טונים מתחת ללה♭ נמצא מי. מולו, מלמעלה, עומד דו." },
      ],
    },
    {
      id: "write",
      title: "לעבור בית",
      instructions: "המקצב כבר כתוב. בחרו את הצלילים.",
      items: [
        { kind: "write", key: "מנגינה", prompt: "שתי תיבות בדו מז'ור, ושתיים במי מז'ור. כתבו מנגינה שעוברת יחד עם האקורדים ומסיימת במי.", open: ["s"], meter: [4, 4], s: "h E5 G5 | A5 F5 | F#5 D#5 | w E5", b: "w C3+E3+G3 | w F2+C3+A3 | w B2+F#3+D#4 | w E3+G#3+B3", bpm: 80, want: [{ rule: "scale", tonic: "C", scale: "ionian", cols: [0, 1, 2, 3] }, { rule: "scale", tonic: "E", scale: "ionian", cols: [4, 5, 6] }, { rule: "leap", max: 9, voices: ["s"] }, { rule: "top", notes: "E", cols: [6] }], why: "פה הוא הצליל האחרון של הבית הישן, ופה♯ הראשון של החדש." },
        { kind: "write", key: "שורשים", prompt: "כתבו בבס את השורש של כל אקורד. שימו לב לאן הבית עבר.", open: ["b"], meter: [4, 4], s: "h F#4+A4+D5 G4+B4+D5 | F#4+A4+D5 G4+Bb4+D5 | G4+C5+Eb5 F4+A4+C5 | w F4+Bb4+D5", b: "h D3 G2 | D3 G2 | C3 F2 | w Bb2", bpm: 80, want: [{ rule: "bass", notes: "D G D G C F Bb" }], why: "סול מז'ור הופך לסול מינור, וזה הגשר. בסי♭ מז'ור הוא הסובמדיאנטה." },
      ],
    },
    {
      id: "hunt",
      title: "מי לא שמע שעברנו",
      instructions: "הקישו על המקום שבו קרה משהו, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "לה♭ מז'ור", prompt: "מהתיבה השנייה אנחנו כבר בלה♭ מז'ור.", want: [{ rule: "scale", tonic: "Ab", scale: "ionian", cols: [2, 3, 4, 5] }], plant: "scale", meter: [4, 4], s: "h E4+G4+C5 F4+A4+C5 | F4+Ab4+C5 F4+Bb4+D5 | Eb4+G4+Bb4 Eb4+Ab4+C5", b: "h C3 F2 | F2 Bb2 | Eb3 Ab2", bpm: 72, fix: { s: "h E4+G4+C5 F4+A4+C5 | F4+Ab4+C5 F4+Bb4+Db5 | Eb4+G4+Bb4 Eb4+Ab4+C5", b: "h C3 F2 | F2 Bb2 | Eb3 Ab2" }, why: "רה במקום רה♭. סי♭ מז'ור מושך למקום אחר, וסי♭ מינור היה משאיר אותנו בבית." },
        { kind: "hunt", key: "עמודים", prompt: "רה במרכז, ועמודים בטרצה גדולה: סי♭ ופה♯. השורשים: רה, סי♭, רה, פה♯, רה.", want: [{ rule: "rootline", notes: "D Bb D F# D" }], plant: "rootline", meter: [4, 4], s: "h F#4+A4+D5 F4+Bb4+D5 | F#4+A4+D5 F4+A4+C5 | w F#4+A4+D5", b: "h D3 Bb2 | D3 F2 | w D3", bpm: 72, fix: { s: "h F#4+A4+D5 F4+Bb4+D5 | F#4+A4+D5 F#4+A#4+C#5 | w F#4+A4+D5", b: "h D3 Bb2 | D3 F#2 | w D3" }, why: "פה הוא טרצה קטנה מעל רה. העמוד המתוכנן, פה♯, רחוק ממנו טרצה גדולה." },
        { kind: "hunt", key: "צליל שחוזר", prompt: "רה בקול העליון פותח כל תיבה, והוא המרכז.", want: [{ rule: "top", notes: "D", cols: [0, 3, 6] }], plant: null, meter: [3, 4], s: "q D5 F5 C#5 | D5 Ab4 B4 | D5 Eb5 E5 | h. D5", bpm: 92, why: "הדרך עוברת דרך צלילים מכל הסוגים, והאוזן חוזרת לרה בכל פעם." },
      ],
    },
    {
      id: "quiz",
      title: "לחשוב על מרכז",
      instructions: "נגנו, השוו וענו.",
      items: [
        { kind: "quiz", key: "גשרים", prompt: "בכמה טונליות מז'וריות חי האקורד הזה, לה מינור?", music: { s: "w E4+A4+C5", b: "w A2" }, options: ["שלוש", "אחת", "שש"], answer: 0, is: [{ rule: "chords", are: [m] }], why: "דו, סול ופה. בכל משולש מז'ורי או מינורי זה אותו מספר." },
        { kind: "quiz", key: "יציבות", prompt: "באיזו גרסה פה♯ מז'ור מרגיש כמו בית, ולא רק כמו ביקור?", scores: [{ meter: [4, 4], s: "h E4+G4+C5 F4+A4+C5 | F#4+A#4+C#5 E4+G4+C5", b: "h C3 F2 | F#2 C3", bpm: 72 }, { meter: [4, 4], s: "h E4+G4+C5 F#4+A#4+C#5 | F#4+B4+D#5 E#4+G#4+C#5 | w F#4+A#4+C#5", b: "h C3 F#2 | B2 C#3 | w F#2", bpm: 72 }], options: ["הראשונה", "השנייה"], answer: 1, is: [{ rule: "scale", tonic: "F#", scale: "ionian", cols: [1, 2, 3, 4] }], why: "בשנייה באים אחריו סי ודו♯, שני העמודים שלו. בראשונה הוא מבקר לרגע, וחוזרים לדו." },
        { kind: "quiz", key: "בס", prompt: "האקורד למעלה לא זז. מה עושה הבס?", music: { meter: [4, 4], s: "h F4+A4+C5 F4+A4+C5 | F4+A4+C5 F4+A4+C5", b: "h F2 D3 | Bb2 G2", bpm: 72 }, options: ["נותן לו שורש אחר בכל פעם", "מכפיל את הקול העליון", "מנגן נקודת עוגב"], answer: 0, is: [{ rule: "hold", notes: "F A C" }], why: "פה, רה, סי♭, סול. בכל פעם אותם שלושה צלילים שייכים למישהו אחר." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "כתבו שמונה תיבות שיוצאות מרה וחוזרות אליו, בלי הקדנצה המוכרת.",
          steps: [
            "תיבות 1 ו־2: בנו את רה עם שני עמודים שאינם קווינטות.",
            "תיבות 3 ו־4: עברו למרכז אחר דרך גשר, ואשרו אותו בשלושה אקורדים.",
            "תיבות 5 ו־6: אקורד אחד למעלה, ובס שמחליף לו שורשים.",
            "תיבות 7 ו־8: חזרו לרה בגלישה של חצי טון.",
          ],
        },
      ],
    },
  ],
};
