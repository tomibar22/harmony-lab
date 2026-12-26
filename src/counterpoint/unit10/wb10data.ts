import { CpWorkbook } from "../workbook/lineLogic";

/** Counterpoint, unit 10: fifth species in two voices. All original. */
export const CP10: CpWorkbook = {
  unit: 10,
  title: "סוג חמישי בשני קולות",
  lede: "כל הסוגים בקו אחד. בתרגילי הכתיבה בוחרים גם את המקצב. כל פתרון חוקי מתקבל.",
  exercises: [
    {
      id: "ear",
      title: "איך מגיעים לפתרון?",
      instructions: "אותה השהיה, ובכל פעם דרך אחרת אל הפתרון.",
      items: [
        {
          kind: "ear", key: ["רה", "major"], starts: false, ends: false, voices: ["5 rh D5h | D5q C#5e B4e C#5h | C#5h B4h", "cf F#4 E4 D4"],
          prompt: "מה קורה בין ההשהיה לפתרון?", options: ["כלום, הפתרון פשוט", "זוג שמיניות", "קפיצה למטה"], answer: 1,
          why: "רה, ואז דו♯–סי בשמיניות, ודו♯ על הפעמה השלישית.",
        },
        {
          kind: "ear", key: ["סי♭", "major"], starts: false, ends: false, voices: ["5 rh Bb4h | Bb4q G4q A4h | A4h G4h", "cf D4 C4 Bb3"],
          prompt: "מה קורה בין ההשהיה לפתרון?", options: ["כלום, הפתרון פשוט", "זוג שמיניות", "קפיצה למטה"], answer: 2,
          why: "סי♭ קופץ לסול, ומשם עולה צעד אל לה.",
        },
        {
          kind: "ear", key: ["פה", "major"], starts: false, ends: false, voices: ["5 F5h Bb4q C5e D5e | E5h C5h", "cf D4 C4"], scores: [["5 F5q D5e C5e Bb4q D5q | E5h C5h", "cf D4 C4"], ["5 F5h Bb4q C5e D5e | E5h C5h", "cf D4 C4"]],
          prompt: "איזה קטע שמעתם? הקשיבו למקום של השמיניות.", options: ["קטע 1", "קטע 2"], answer: 1,
          why: "חצי ארוך בהתחלה, והשמיניות בסוף התיבה.",
        },
        {
          kind: "ear", key: ["סול", "minor"], voices: ["cf G4 Bb4 A4 C5 Bb4 D5 C5 Bb4 A4 G4", "5 rh G4h | G4h F4q Eb4q | C4q Bb3q A3h | A3h G3q A3q | Bb3h C4q D4e Eb4e | Eb4q D4q F4h | F4q G4e F4e Eb4h | Eb4h D4q C4q | D4q E4q F#4h | G4w"], plant: "resolution",
          prompt: "השהיה אחת בבס לא נפתרת בזמן. באיזו תיבה?", options: ["תיבה 3", "תיבה 6", "תיבה 8"], answer: 1,
          why: "מי♭ נקשר מתיבה 5. רה מגיע כבר ברבע השני, ועל הפעמה השלישית, המקום של הפתרון, נמצא פה.",
        },
      ],
    },
    {
      id: "species",
      title: "מאיזה סוג?",
      instructions: "לכל תיבה: שני חצאים בלי קשת הם סוג שני, ארבעה רבעים הם סוג שלישי, שני חצאים שנקשרו מהתיבה הקודמת הם סוג רביעי. כל השאר מעורב.",
      items: [
        {
          kind: "label", key: ["פה", "major"], voices: ["cf F4 A4 G4 Bb4 C5 D5 C5 A4 G4 F4", "5 rh F3h | F3h A3h | Bb3q C4q D4q E4q | D4h Bb3h | Bb3h A3h | Bb3q C4e D4e E4q F4q | E4q C4q Bb3q C4q | D4h F4h | F4h E4h | F4w"], ask: "species", voice: 1,
          prompt: "סמנו כל תיבה לפי התו הראשון שלה.", why: "רביעי בתיבות 2, 5 ו־9, שלישי בתיבות 3 ו־7, שני בתיבות 4 ו־8. תיבה 6 מעורבת.",
        },
        {
          kind: "tap", key: ["דו", "major"], voices: ["5 rh C5h | C5h B4q A4q | A4q G4q A4h | A4q B4e A4e G4h | G4h B4h | B4h A4q D5q | E5h C5h | C5q B4e A4e B4h | C5w", "cf C4 D4 F4 E4 G4 F4 E4 D4 C4"], voice: 0, ask: "suspension",
          prompt: "הקישו על כל השהיה דיסוננטית.", why: "ארבע: בתיבות 2, 4, 6 ו־8. הקשתות אל תיבות 3 ו־5 קונסוננטיות.",
        },
        {
          kind: "tap", key: ["סול", "major"], voices: ["5 rh G4h | G4q E4q F#4h | F#4q G4q E4q A4q | B4q C5e D5e E5q D5q | B4h A4q G4e F#4e | G4q A4q B4h | B4q C5q B4q A4q | G4q A4q G4h | G4q F#4e E4e F#4h | G4w", "cf G3 A3 C4 B3 D4 E4 D4 B3 A3 G3"], voice: 0, ask: "resolution",
          prompt: "עכשיו את הפתרונות עצמם. לא את הקישוטים שלפניהם.", why: "בתיבה 2 דרך קפיצה למטה, בתיבה 3 דרך שכן עליון, ובתיבה 9 דרך שמיניות. כולם מגיעים על הפעמה השלישית.",
        },
      ],
    },
    {
      id: "fill",
      title: "משלימים קו",
      instructions: "המקצב נתון, וחלק מהתווים. השלימו את השאר.",
      items: [
        {
          kind: "write", key: ["רה", "minor"], voices: ["5 rh A4h | A4h C5h | C5q D5q E5h | E5h G5q A5e Bb5e | A5q F5q E5q D5q | C5h E5h | E5q D5q D5h | D5h C5q Bb4e A4e | B4q C#5q C#5h | D5w", "cf D4 F4 E4 G4 F4 A4 G4 F4 E4 D4"], open: [0], hints: { 0: [1, 6, 11, 16, 21, 22, 23] },
          prompt: "מעל הקאנטוס.",
        },
        {
          kind: "write", key: ["סי♭", "major"], voices: ["cf Bb4 C5 Eb5 D5 F5 G5 Eb5 D5 C5 Bb4", "5 rh Bb4h | A4h G4q F4q | Eb4q D4q C4q Bb3e C4e | D4h Eb4q F4q | D4q C4q Bb3q D4q | Eb4q D4q C4h | C4q Eb4e F4e G4h | G4h Bb4h | Bb4q C5e Bb4e A4h | Bb4w"], open: [1], hints: { 1: [1, 5, 10, 17, 23, 27, 28] },
          prompt: "מתחת לקאנטוס.",
        },
      ],
    },
    {
      id: "decorate",
      title: "מקשטים",
      instructions: "הקו כתוב כולו בחצאים. בחרו תיבות, שנו את המקצב, ועטרו לפחות שתי השהיות.",
      items: [
        {
          kind: "write", rhythm: true, key: ["סול", "minor"], voices: ["cf G4 Bb4 A4 C5 Bb4 D5 C5 Bb4 A4 G4", "5 rh G3h | G3h D4h | D4q A3q C4h | C4h D4q C4q | Eb4q F4q G4h | G4q A4e G4e F4h | F4h A4h | A4q Bb4e A4e G4h | G4q D4q F#4h | G4w"], open: [1], start: { 1: "5 rh G3h | G3h D4h | D4h C4h | C4h D4h | Eb4h G4h | G4h F4h | F4h A4h | A4h G4h | G4h F#4h | G4w" }, ask: { ornament: 2 },
          prompt: "הבס. הקשתות כבר במקום.",
        },
        {
          kind: "write", rhythm: true, key: ["מי♭", "major"], voices: ["5 rh Bb5h | Ab5h F5h | F5q Eb5e D5e Eb5q Ab5q | Bb5q Ab5q G5h | G5q Bb5e C6e Bb5h | Bb5h Ab5h | Ab5q Bb5e Ab5e G5h | G5q F5q Eb5h | Eb5q D5e C5e D5h | Eb5w", "cf Eb4 F4 Ab4 G4 Bb4 C5 Bb4 G4 F4 Eb4"], open: [0], start: { 0: "5 rh Bb5h | Ab5h F5h | F5h Eb5h | Bb5h G5h | G5h Bb5h | Bb5h Ab5h | Ab5h G5h | G5h Eb5h | Eb5h D5h | Eb5w" }, ask: { ornament: 2 },
          prompt: "הקול העליון.",
        },
      ],
    },
    {
      id: "hunt",
      title: "מה לא מסתדר?",
      instructions: "בכל קטע שגיאה אחת לכל היותר. הקשיבו גם למקצב.",
      items: [
        {
          kind: "hunt", key: ["סי♭", "major"], voices: ["5 rh Bb4h | Eb5q D5q C5h | G4q Bb4q A4q G4q | F4q G4q A4h | A4h D5q Eb5e F5e | G5q F5q Eb5q C5q | Bb4q A4q Bb4h | Bb4q A4e G4e A4h | Bb4w", "cf Bb3 C4 Eb4 D4 F4 Eb4 D4 C4 Bb3"], plant: "rhythm", fix: ["5 rh Bb4h | Eb5q D5q C5h | C5q Bb4q A4q G4q | F4q G4q A4h | A4h D5q Eb5e F5e | G5q F5q Eb5q C5q | Bb4q A4q Bb4h | Bb4q A4e G4e A4h | Bb4w", "cf Bb3 C4 Eb4 D4 F4 Eb4 D4 C4 Bb3"],
          why: "שני רבעים וחצי בתיבה 2, והחצי לא נקשר הלאה. הקו נעצר באמצע. קשירת דו מתקנת.",
        },
        {
          kind: "hunt", key: ["סי♭", "major"], voices: ["cf Bb4 C5 Eb5 D5 F5 G5 Eb5 D5 C5 Bb4", "5 rh Bb3q D4q | C4h F4h | Eb4q F4q G4h | G4h A4q Bb4e C5e | Bb4q A4q F4h | F4q G4e F4e Eb4h | Eb4h D4q C4q | Bb3q A3q Bb3q D4q | Eb4q F4e G4e A4h | Bb4w"], plant: "parallel-octaves", fix: ["cf Bb4 C5 Eb5 D5 F5 G5 Eb5 D5 C5 Bb4", "5 rh Bb3q D4q | C4h Eb4h | Eb4q F4q G4h | G4h A4q Bb4e C5e | Bb4q A4q F4h | F4q G4e F4e Eb4h | Eb4h D4q C4q | Bb3q A3q Bb3q D4q | Eb4q F4e G4e A4h | Bb4w"],
          why: "דו מול דו בתיבה 2, ומי♭ מול מי♭ בתיבה 3. אוקטבות על שתי פעמות חזקות.",
        },
        {
          kind: "hunt", key: ["סול", "major"], voices: ["5 rh G4h | G4q A4q F#4q E4q | E4q G4e A4e B4q C5q | D5q E5q D5h | D5q C5e D5e A4h | A4h G4h | F#4q E4q D4q E4q | G4q F#4q E4q D4e E4e | F#4q A4e G4e F#4h | G4w", "cf G3 A3 C4 B3 D4 E4 D4 B3 A3 G3"], plant: "eighths", fix: ["5 rh G4h | G4q A4q F#4q E4q | E4q G4e A4e B4q C5q | D5q E5q D5h | D5q C5e B4e A4h | A4h G4h | F#4q E4q D4q E4q | G4q F#4q E4q D4e E4e | F#4q A4e G4e F#4h | G4w", "cf G3 A3 C4 B3 D4 E4 D4 B3 A3 G3"],
          why: "בתיבה 5 השמינית רה קופצת אל לה. משמינית ממשיכים בצעד, ולכן סי במקום רה.",
        },
        {
          kind: "hunt", key: ["מי", "minor"], voices: ["cf E5 G5 F#5 A5 G5 B5 A5 G5 F#5 E5", "5 rh E5h | E5q C5q B4h | B4h D5q E5q | D5h C5h | C5h G4q F#4q | G4q A4q G4h | G4q F#4e E4e F#4q A4q | B4q C5q B4h | B4q D5e C#5e D#5h | E5w"], plant: null,
          why: "הכול תקין. שימו לב איך השמיניות זזות בין הרבע השני לרביעי.",
        },
        {
          kind: "hunt", key: ["רה", "minor"], voices: ["5 rh A4h | A4h C5h | C5q D5q E5h | E5h G5q A5e Bb5e | A5q F5q E5q D5q | D5h E5h | E5q D5q D5h | D5h C5q Bb4e A4e | B4q C#5q C#5h | D5w", "cf D4 F4 E4 G4 F4 A4 G4 F4 E4 D4"], plant: "resolution", fix: ["5 rh A4h | A4h C5h | C5q D5q E5h | E5h G5q A5e Bb5e | A5q F5q E5q D5q | C5h E5h | E5q D5q D5h | D5h C5q Bb4e A4e | B4q C#5q C#5h | D5w", "cf D4 F4 E4 G4 F4 A4 G4 F4 E4 D4"],
          why: "רה נקשר אל תיבה 6, מתנגש עם לה, ואז עולה למי. עם דו במקומו יש קונסוננס, ואין מה לפתור.",
        },
        {
          kind: "hunt", key: ["סול", "minor"], voices: ["cf G4 Bb4 A4 C5 Bb4 D5 C5 Bb4 A4 G4", "5 rh G4h | G4h F4q Eb4q | C4q Bb3q A3h | A3h G3q A3q | Bb3h C4q D4e Eb4e | F4q D4q F4h | F4q G4e F4e Eb4h | Eb4h D4q Eb4q | D4q E4q F#4h | G4w"], plant: "parallel-fifths", fix: ["cf G4 Bb4 A4 C5 Bb4 D5 C5 Bb4 A4 G4", "5 rh G4h | G4h F4q Eb4q | C4q Bb3q A3h | A3h G3q A3q | Bb3h C4q D4e Eb4e | F4q D4q F4h | F4q G4e F4e Eb4h | Eb4h D4q C4q | D4q E4q F#4h | G4w"],
          why: "מי♭ מול סי♭ בסוף תיבה 8, ורה מול לה מיד אחריו: קווינטות מקבילות.",
        },
      ],
    },
    {
      id: "full",
      title: "תרגיל שלם",
      instructions: "בחרו לכל תיבה מקצב, ואז צלילים. התחילו לאט.",
      items: [
        {
          kind: "write", rhythm: true, key: ["רה", "major"], voices: ["5 rh A5h | A5q G5q F#5q D5q | C#5h B4q A4q | B4q E5q D5h | D5q C#5e B4e A4h | A4h C#5h | D5h F#5q G5q | G5q F#5q E5h | E5h D5q C#5q | C#5q E5e D5e C#5h | D5w", "cf D4 F#4 E4 G4 F#4 A4 B4 G4 F#4 E4 D4"], open: [0], ask: { suspension: 1 },
          prompt: "מעל הקאנטוס, עם לפחות השהיה דיסוננטית אחת.",
        },
        {
          kind: "write", rhythm: true, key: ["סי♭", "major"], voices: ["cf Bb4 C5 Eb5 D5 F5 G5 Eb5 D5 C5 Bb4", "5 rh Bb4h | Bb4h A4h | G4q F4q G4h | G4h Bb4q C5q | Bb4h A4q G4e F4e | Eb4h D4q C4q | Eb4q F4q G4h | G4h Bb4h | Bb4q A4e G4e A4h | Bb4w"], open: [1], ask: { suspension: 2 },
          prompt: "מתחת לקאנטוס, עם לפחות שתי השהיות דיסוננטיות.",
        },
        {
          kind: "write", rhythm: true, key: ["מי♭", "major"], voices: ["5 rh Bb5h | Ab5q G5q F5h | F5h Eb5h | Eb5q F5q G5h | G5q Ab5e Bb5e C6q Bb5q | G5q F5q Eb5h | Eb5h D5q C5q | Bb4q Eb5q F5q G5q | Ab5q F5e Eb5e D5h | Eb5w", "cf Eb4 F4 Ab4 G4 Bb4 C5 Bb4 G4 F4 Eb4"], open: [0], ask: { half: "first" },
          prompt: "מעל הקאנטוס, עם שיא בחצי הראשון.",
        },
      ],
    },
    {
      id: "notebook",
      title: "למחברת",
      instructions: "משימה פתוחה, בלי בדיקה.",
      items: [
        {
          kind: "open",
          prompt: "כתבו קו פורח על קאנטוס שלכם, ונגנו אותו בלי הקאנטוס.",
          steps: [
            "בחרו קאנטוס מיחידה 1, או כתבו חדש.",
            "כתבו מעליו קו בסוג חמישי.",
            "נגנו או שירו את הקו לבד. אם הוא מחזיק כמלודיה, הוא טוב.",
            "סמנו שתי תיבות שהייתם משנים.",
          ],
        },
      ],
    },
  ],
};
