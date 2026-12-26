import { CpWorkbook } from "../workbook/lineLogic";

/** Counterpoint, unit 11: fifth species in three voices. All original. */
export const CP11: CpWorkbook = {
  unit: 11,
  title: "סוג חמישי בשלושה קולות",
  lede: "קו פורח אחד ושני קולות שקטים. כל פתרון חוקי מתקבל.",
  exercises: [
    {
      id: "ear", title: "מי פורח?", instructions: "שני קולות זזים פעם בתיבה, ואחד חופשי.",
      items: [
        { kind: "ear", key: ["דו", "major"], ends: false, voices: ["cf C5 D5 F5 E5 G5", "1 C5 G4 F4 A4 G4", "5 rh C4h | C4h B3h | B3q A3e G3e A3h | A3q B3q C4h | C4q D4q E4q D4q"], prompt: "איזה קול פורח?", options: ["העליון", "האמצעי", "התחתון"], answer: 2, why: "הבס זז ברבעים ובשמיניות, ושני הקולות מעליו מחזיקים תווים שלמים." },
        { kind: "ear", key: ["סול", "minor"], voices: ["cf G4 Bb4 A4 C5 Bb4 D5 C5 Bb4 A4 G4", "5 rh G4h | Eb4q F4q G4q D4q | C4q Bb3q C4h | C4q D4e Eb4e F4h | F4h Eb4h | D4q C4q D4q Eb4e F4e | F4h G4q A4q | G4q A4q G4h | G4q F4e E4e F#4h | G4w", "1 G3 G3 A3 F3 G3 Bb3 A3 Bb3 D4 G3"], prompt: "איזה קול פורח?", options: ["העליון", "האמצעי", "התחתון"], answer: 1, why: "הסופרן והבס בתווים שלמים. כל התנועה ביניהם." },
        { kind: "ear", key: ["רה", "major"], starts: false, voices: ["5 F#5h D5h | D5q E5e D5e C#5h | D5w", "1 A4 | G4 | F#4", "cf F#3 E3 D3"], scores: [["5 F#5h D5h | D5q C#5e B4e C#5h | D5w", "1 A4 | G4 | F#4", "cf F#3 E3 D3"], ["5 F#5h D5h | D5q E5e D5e C#5h | D5w", "1 A4 | G4 | F#4", "cf F#3 E3 D3"]], prompt: "איזה סיום שמעתם?", options: ["סיום 1", "סיום 2"], answer: 1, why: "אחרי ההשהיה הקו עולה למי לפני שהוא יורד לדו♯." },
      ],
    },
    {
      id: "read", title: "קוראים מרקם", instructions: "הקו הפורח מלא בצלילים. מצאו מה חשוב בו.",
      items: [
        { kind: "tap", key: ["רה", "major"], voices: ["5 rh A4h | A4h B4q A4q | A4q G4q A4h | A4h D5h | D5h C#5q B4e C#5e | D5q E5q D5h | D5h C#5q F#5q | D5q C#5q B4h | B4q A4e G4e A4h | F#4w", "cf D4 E4 F#4 D4 G4 F#4 A4 F#4 E4 D4", "1 D3 C#3 D3 F#3 E3 B3 A3 D4 C#4 D4"], voice: 0, ask: "suspension", prompt: "הקישו על כל השהיה דיסוננטית.", why: "בתיבות 5, 7 ו־9. רק האחרונה מעוטרת." },
        { kind: "tap", key: ["סול", "major"], voices: ["5 rh G4h | E4h A4h | A4q G4e F#4e G4h | G4h A4h | B4q C5e D5e E5q D5q | D5h C5h | C5q D5e C5e B4h | B4h F#4q G4q | G4h F#4h | G4w", "1 B3 C4 C4 D4 F#4 E4 F#4 D4 C4 D4", "cf G2 A2 C3 B2 D3 E3 D3 B2 A2 G2"], voice: 0, ask: "resolution", prompt: "הקישו על הפתרון של כל השהיה.", why: "בתיבות 6, 7 ו־9. בתיבה 7 הקו עובר דרך רה לפני שהוא מגיע לסי." },
        { kind: "label", key: ["דו", "major"], voices: ["1 C5 B4 D5 C5 B4 A4 G4 B4 C5", "5 rh G4h | G4h F4q G4q | A4q B4q A4h | A4h G4q E4q | E4q D4q C4q D4e E4e | F4q D4q C4q D4q | E4q F4q G4h | G4q F4e E4e F4h | E4w", "cf C3 D3 F3 E3 G3 F3 E3 D3 C3"], voice: 1, ask: "role", prompt: "הקו באמצע. מה התפקיד של כל דיסוננס?", why: "הדיסוננסים כאן נבדקים מול שני הקולות. מספיק שאחד מהם מתנגש." },
      ],
    },
    {
      id: "quiet", title: "הקול השקט", instructions: "הקו הפורח והקאנטוס נתונים. הוסיפו קול בתווים שלמים שמתאים לשניהם.",
      items: [
        { kind: "write", key: ["דו", "major"], voices: ["5 rh C5h | C5h B4h | A4h F4q A4q | B4q C5q D5q E5e F5e | E5q B4q B4h | B4h A4q B4q | C5q D5q C5h | C5q B4e A4e B4h | C5w", "1 E4 D4 C4 G4 E4 F4 G4 F4 E4", "cf C3 D3 F3 E3 G3 F3 E3 D3 C3"], open: [1], hints: { 1: [0, 8] }, prompt: "קול אמצעי." },
        { kind: "write", key: ["רה", "minor"], voices: ["1 D5 C5 E5 D5 D5 C5 Bb4 A4 C#5 D5", "5 rh F4q Bb4q | A4q C5q C5q Bb4q | C5q Bb4q C5h | C5q Bb4e C5e Bb4h | Bb4h A4q G4q | A4h F4h | F4h E4q D4e C4e | D4q E4q D4q F4q | G4q E4e F4e G4h | A4w", "cf D3 F3 E3 G3 F3 A3 G3 F3 E3 D3"], open: [0], hints: { 0: [0, 4, 9] }, prompt: "קול עליון, מעל קו פורח באמצע." },
      ],
    },
    {
      id: "decorate", title: "מקשטים", instructions: "ההשהיות כתובות בחצאים. שנו את המקצב, ועטרו לפחות שתיים. בדקו כל קישוט מול שני הקולות.",
      items: [
        { kind: "write", rhythm: true, key: ["דו", "major"], voices: ["5 rh E5h | D5h F5h | F5q D5e C5e D5h | D5q E5q C5h | C5q B4e A4e B4h | B4q D5q A4h | A4h G4h | A4q B4e A4e B4h | C5w", "1 G4 F4 A4 G4 D4 D4 E4 F4 G4", "cf C3 D3 F3 E3 G3 F3 E3 D3 C3"], open: [0], start: { 0: "5 rh E5h | D5h F5h | F5h D5h | D5h C5h | C5h B4h | B4h A4h | A4h G4h | A4h B4h | C5w" }, ask: { ornament: 2 }, prompt: "הקול העליון." },
        { kind: "write", rhythm: true, key: ["לה", "minor"], voices: ["cf A4 C5 B4 D5 C5 E5 D5 C5 B4 A4", "5 rh C4h | C4q A4q F4h | F4h E4h | D4q C4q D4q E4q | F4q G4e F4e E4h | E4q F4q G4h | G4h B4h | B4q C5q A4h | A4q G4e F#4e G#4h | A4w", "1 A3 F3 G3 B3 A3 G3 B3 C4 E4 A3"], open: [1], start: { 1: "5 rh C4h | C4h F4h | F4h E4h | D4h E4h | F4h E4h | E4h G4h | G4h B4h | B4h A4h | A4h G#4h | A4w" }, ask: { ornament: 2 }, prompt: "הקול האמצעי." },
      ],
    },
    {
      id: "fill", title: "משלימים קו", instructions: "המקצב נתון, וחלק מהתווים. השלימו את השאר.",
      items: [
        { kind: "write", key: ["סול", "major"], voices: ["5 rh G4h | G4h F#4q G4q | A4q B4q C5q B4e A4e | G4h B4h | B4h C5q D5q | C5q E5q D5q C5q | B4h A4q G4e A4e | B4q A4q G4h | G4h F#4h | G4w", "1 B3 C4 C4 D4 F#4 E4 F#4 D4 C4 D4", "cf G2 A2 C3 B2 D3 E3 D3 B2 A2 G2"], open: [0], hints: { 0: [1, 2, 5, 7, 10, 12, 15, 18, 21, 25, 27, 28] }, prompt: "הקול העליון." },
        { kind: "write", key: ["סי♭", "major"], voices: ["cf Bb4 C5 Eb5 D5 F5 G5 Eb5 D5 C5 Bb4", "1 D4 F4 Eb4 F4 A4 G4 G4 A4 A4 Bb4", "5 rh Bb3h | Bb3h A3q F3q | G3q A3q Bb3q C4q | Bb3q D4e Eb4e D4h | D4q F4e Eb4e D4q C4q | Bb3q A3q G3h | G3h G4h | G4q D4q F4h | F4h F3h | Bb3w"], open: [2], hints: { 2: [1, 2, 5, 8, 9, 12, 13, 17, 20, 22, 24, 25, 26] }, prompt: "הבס." },
      ],
    },
    {
      id: "hunt", title: "מה לא מסתדר?", instructions: "בכל קטע שגיאה אחת לכל היותר. בדקו כל קול מול שני האחרים.",
      items: [
        { kind: "hunt", key: ["דו", "major"], voices: ["5 rh C5h | D5h B4h | A4h F4q A4q | B4q C5q D5q E5e F5e | E5q B4q B4h | B4h A4q B4q | C5q D5q C5h | C5q B4e A4e B4h | C5w", "1 E4 D4 C4 G4 E4 F4 G4 F4 E4", "cf C3 D3 F3 E3 G3 F3 E3 D3 C3"], plant: "parallel-octaves", fix: ["5 rh C5h | C5h B4h | A4h F4q A4q | B4q C5q D5q E5e F5e | E5q B4q B4h | B4h A4q B4q | C5q D5q C5h | C5q B4e A4e B4h | C5w", "1 E4 D4 C4 G4 E4 F4 G4 F4 E4", "cf C3 D3 F3 E3 G3 F3 E3 D3 C3"],
          why: "הסופרן והבס עוברים יחד מדו לרה. כשקושרים את דו, יש השהיה במקום אוקטבות." },
        { kind: "hunt", key: ["רה", "major"], voices: ["5 rh A4h | A4h B4q C#5q | A4q G4q A4h | A4h D5h | D5h C#5q B4e C#5e | D5q E5q D5h | D5h C#5q F#5q | D5q C#5q B4h | B4q A4e G4e A4h | F#4w", "cf D4 E4 F#4 D4 G4 F#4 A4 F#4 E4 D4", "1 D3 C#3 D3 F#3 E3 B3 A3 D4 C#4 D4"], plant: "doubled-leading-tone", fix: ["5 rh A4h | A4h B4q A4q | A4q G4q A4h | A4h D5h | D5h C#5q B4e C#5e | D5q E5q D5h | D5h C#5q F#5q | D5q C#5q B4h | B4q A4e G4e A4h | F#4w", "cf D4 E4 F#4 D4 G4 F#4 A4 F#4 E4 D4", "1 D3 C#3 D3 F#3 E3 B3 A3 D4 C#4 D4"],
          why: "דו♯ נמצא בבס, ובסוף תיבה 2 הסופרן מגיע אליו גם הוא. חוזרים ללה, והצליל המוביל נשאר לבד." },
        { kind: "hunt", key: ["סול", "minor"], voices: ["cf G4 Bb4 A4 C5 Bb4 D5 C5 Bb4 A4 G4", "5 rh G4h | Eb4q F4q G4q D4q | C4q Bb3q C4h | C4q D4e Eb4e F4h | F4h Eb4h | Eb4q D4q D4q Eb4e F4e | F4h G4q A4q | G4q A4q G4h | G4q F4e E4e F#4h | G4w", "1 G3 G3 A3 F3 G3 Bb3 A3 Bb3 D4 G3"], plant: "doubled-resolution", fix: ["cf G4 Bb4 A4 C5 Bb4 D5 C5 Bb4 A4 G4", "5 rh G4h | Eb4q F4q G4q D4q | C4q Bb3q C4h | C4q D4e Eb4e F4h | F4h Eb4h | D4q C4q D4q Eb4e F4e | F4h G4q A4q | G4q A4q G4h | G4q F4e E4e F#4h | G4w", "1 G3 G3 A3 F3 G3 Bb3 A3 Bb3 D4 G3"],
          why: "מי♭ נקשר אל תיבה 6 ונפתר לרה, אבל רה כבר נשמע בסופרן. שם עדיף לוותר על ההשהיה." },
        { kind: "hunt", key: ["דו", "major"], voices: ["cf C5 D5 F5 E5 G5 F5 E5 D5 C5", "1 C5 G4 F4 A4 G4 C5 B4 B4 C5", "5 rh C4h | C4h B3h | B3q A3e G3e A3h | A3q B3q C4h | C4q D4e C4e B3h | B3h A3h | A3q G3e F3e G3h | G3h G4h | C4w"], plant: null,
          why: "ארבע השהיות בבס, שתיים מהן מעוטרות, וכל פתרון מתאים לשני הקולות. הכול תקין." },
        { kind: "hunt", key: ["דו", "major"], voices: ["1 C5 B4 D5 C5 B4 A4 G4 B4 C5", "5 rh G4h | G4h F4q G4q | A4q B4q A4h | A4h G4q F4q | E4q D4q C4q D4e E4e | F4q D4q C4q D4q | E4q F4q G4h | G4q F4e E4e F4h | E4w", "cf C3 D3 F3 E3 G3 F3 E3 D3 C3"], plant: "parallel-fifths", fix: ["1 C5 B4 D5 C5 B4 A4 G4 B4 C5", "5 rh G4h | G4h F4q G4q | A4q B4q A4h | A4h G4q E4q | E4q D4q C4q D4e E4e | F4q D4q C4q D4q | E4q F4q G4h | G4q F4e E4e F4h | E4w", "cf C3 D3 F3 E3 G3 F3 E3 D3 C3"],
          why: "פה–דו ואחריו מי–סי בין שני הקולות העליונים, במעבר לתיבה 5. מי במקום פה פותר את זה." },
        { kind: "hunt", key: ["סול", "major"], voices: ["5 rh G4h | G4h C5h | A4q G4e F#4e G4h | G4h A4h | B4q C5e D5e E5q D5q | D5h C5h | C5q D5e C5e B4h | B4h F#4q G4q | G4h F#4h | G4w", "1 B3 C4 C4 D4 F#4 E4 F#4 D4 C4 D4", "cf G2 A2 C3 B2 D3 E3 D3 B2 A2 G2"], plant: "resolution", fix: ["5 rh G4h | E4h A4h | A4q G4e F#4e G4h | G4h A4h | B4q C5e D5e E5q D5q | D5h C5h | C5q D5e C5e B4h | B4h F#4q G4q | G4h F#4h | G4w", "1 B3 C4 C4 D4 F#4 E4 F#4 D4 C4 D4", "cf G2 A2 C3 B2 D3 E3 D3 B2 A2 G2"],
          why: "סול נקשר אל תיבה 2 ומתנגש עם לה שבבס, ואז קופץ לדו. הוא היה צריך לרדת לפה♯." },
      ],
    },
    {
      id: "full", title: "תרגיל שלם", instructions: "בחרו מקצב לכל תיבה, וכתבו קו שמתאים לשני הקולות.",
      items: [
        { kind: "write", rhythm: true, key: ["רה", "minor"], voices: ["5 rh F5h | F5q D5q C5h | C5q E5q F5q E5q | D5h C5q Bb4e C5e | D5q C5q D5h | D5h C5h | E5q F5q G5q F5e E5e | D5h C5q Bb4e A4e | B4h C#5h | D5w", "1 A4 A4 C5 Bb4 A4 F4 E4 F4 G4 F4", "cf D3 F3 E3 G3 F3 A3 G3 F3 E3 D3"], open: [0], ask: { suspension: 1 }, prompt: "הקול העליון, עם לפחות השהיה דיסוננטית אחת." },
        { kind: "write", rhythm: true, key: ["פה", "major"], voices: ["cf F4 A4 G4 Bb4 C5 D5 C5 A4 G4 F4", "5 rh A3h | A3h C4h | C4h Bb3q C4q | D4h F4q G4e A4e | G4q F4q G4h | G4h F4q E4e D4e | E4q F4q A4h | A4q F4e E4e F4h | F4h E4h | F4w", "1 F3 C3 E3 D3 E3 F3 A3 A3 C4 F3"], open: [1], ask: { suspension: 1 }, prompt: "הקול האמצעי, עם לפחות השהיה דיסוננטית אחת." },
        { kind: "write", rhythm: true, key: ["רה", "major"], voices: ["cf D5 E5 G5 F#5 A5 G5 F#5 E5 D5", "1 D5 A4 G4 B4 A4 D5 C#5 C#5 D5", "5 rh D4h | D4h C#4h | C#4q B3e A3e B3h | B3q C#4q D4h | D4q E4e D4e C#4h | C#4h B3h | B3q A3e G3e A3h | A3h A4h | D4w"], open: [2], ask: { suspension: 2 }, prompt: "הבס, עם לפחות שתי השהיות דיסוננטיות." },
      ],
    },
    {
      id: "notebook", title: "למחברת", instructions: "משימה פתוחה, בלי בדיקה.",
      items: [
        { kind: "open", prompt: "כתבו שלושה קולות משלכם: שניים בתווים שלמים ואחד פורח.", steps: ["כתבו שני קולות שקטים, שמונה תיבות.", "הוסיפו השהיות בחצאים.", "קשטו שלוש מהן, כל אחת אחרת.", "נגנו כל קול לבד, ואז את שלושתם."] },
      ],
    },
  ],
};
