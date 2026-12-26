import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const SW = { meter: [4, 4] as [number, number], bpm: 126, swing: true as const, click: true as const, count: true as const };
const C = { meter: [4, 4] as [number, number], bpm: 84 };
const TOP = ["s" as const];
const SECTIONS = [
  { b: "h Eb2 C3 | F2 Bb2", changes: "Eb6 C7 | Fm7 Bb7", s: "h G4+C5+Eb5 G4+Bb4+E5 | Ab4+C5+Eb5 Ab4+D5+F5" },
  { b: "h G2 D3 | G2 D3", changes: "G7 | .", s: "w F4+B4+E5 | F4+B4+D5" },
];

export const JZ18: TcWorkbook = {
  unit: 18,
  title: "בלוז ו״ריתם״",
  lede: "לדעת תמיד איפה אתם בצורה.",
  exercises: [
    {
      id: "ear",
      title: "איפה אנחנו?",
      instructions: "הקשיבו לתחנה, לא לספירה.",
      items: [
        { kind: "ear", prompt: "ריתם במי♭. זה מתוך A או מתוך הגשר?", ...SW, sig: -3, ...SECTIONS[1], options: ["חלק A", "הגשר"], answer: 1, scores: SECTIONS, is: [{ rule: "fits", loose: true }], why: "דומיננטה אחת, רחוקה מהבית, שעומדת שתי תיבות." },
        { kind: "ear", prompt: "ריתם במי♭. זה מתוך A או מתוך הגשר?", ...SW, sig: -3, ...SECTIONS[0], options: ["חלק A", "הגשר"], answer: 0, scores: SECTIONS, is: [{ rule: "fits", loose: true }], why: "אקורד חדש כל חצי תיבה, והכול ליד הבית." },
        { kind: "ear", prompt: "בלוז בדו. ארבע תיבות. מה קרה בתיבה השנייה?", ...SW, s: "w Bb3+D4+E4 | A3+D4+Eb4 | Bb3+D4+E4 | Bb3+D4+E4", b: "h C3 G2 | F2 C3 | C3 G2 | C3 Bb2", options: ["עברנו לרביעית", "עברנו לחמישית", "נשארנו בבית"], answer: 0, is: [{ rule: "fits", loose: true, to: "C7 C7 F7 F7 C7 C7 C7 C7", cols: [0, 1, 2, 3, 4, 5, 6] }], why: "F7 כבר בתיבה 2, וחזרה מיד. בלוז עם חזרה." },
      ],
    },
    {
      id: "map",
      title: "המפה של הבלוז",
      instructions: "הקישו על אקורד ובחרו מה התפקיד שלו.",
      items: [
        { kind: "label", key: "בלוז בסי♭", prompt: "שש תיבות מהאמצע: מתיבה 4 עד 9.", ask: { given: [null, "V של IV", "הרביעית", "מוקטן מחבר", "הבית", "הבית", "V של ii", "ii"] }, palette: ["הבית", "הרביעית", "ii", "V של IV", "V של ii", "מוקטן מחבר"], ...C, sig: -2, s: "h F4+Ab4+C5 D4+Ab4+C5 | w Db4+G4+Bb4 | C#4+G4+Bb4 | D4+Ab4+C5 | h D4+Ab4+C5 D4+F4+B4 | w Eb4+G4+Bb4", b: "h F2 Bb2 | w Eb2 | E2 | Bb2 | h Bb2 G2 | w C3", changes: "Fm7 Bb7 | Eb7 | Edim7 | Bb7 | Bb7 G7 | Cm7", why: "בתיבה 4 מתכוננים לרביעית, בתיבה 6 חוזרים ממנה, ובתיבה 8 מתכוננים לסיום." },
      ],
    },
    {
      id: "form",
      title: "חסרה תיבה",
      instructions: "בלי לנגן. רק לחשוב על הצורה.",
      items: [
        { kind: "quiz", key: "בלוז בדו", prompt: "C7 | F7 | C7 | ? | F7. מה בתיבה 4, בגרסת הביבופ?", options: ["Gm7–C7", "Dm7–G7", "Fm7–B♭7"], answer: 0, why: "ii–V אל F7." },
        { kind: "quiz", key: "גשר בסול", prompt: "ריתם בסול. מהן ארבע הדומיננטות של הגשר?", options: ["B7, E7, A7, D7", "D7, G7, C7, F7", "G7, C7, F7, B♭7"], answer: 0, why: "מתחילים בדרגה השלישית, וחוזרים בקווינטות אל סול." },
        { kind: "quiz", key: "סוף הסיבוב", prompt: "שתי התיבות האחרונות של בלוז בפה: F7 D7 | Gm7 C7. למה הן שם?", options: ["כדי לחזור לתיבה 1", "כדי לסיים את השיר", "כדי לעבור לרביעית"], answer: 0, why: "קוראים לזה turnaround: סיבוב קטן שמחזיר להתחלה." },
      ],
    },
    {
      id: "write",
      title: "קו על הגשר",
      instructions: "ארבע התיבות הראשונות של גשר בפה: A7, ואז D7.",
      items: [
        { kind: "write", key: "A7–D7", prompt: "הרעיון הראשון כתוב. העתיקו אותו ל־D7: אותן דרגות, קוורטה מעל. בסוף נוחתים על הטרצה.", open: ["s"], hints: { s: [1, 2, 3, 4, 5, 6, 7, 8] }, ...SW, sig: -1, s: "e - E4 G4 B4 A4 G4 E4 D4 | h C#4 - | e - A4 C5 E5 D5 C5 A4 G4 | h F#4 -", b: "w A2+G3 | A2+G3 | D3+F#3 | D3+F#3", changes: "A7 | . | D7 | .", want: [{ rule: "line", notes: "E G B A G E D C# A C E D C A G F#", voices: TOP }, { rule: "leap", max: 9, voices: TOP }], why: "5, ‏7, ‏9, ‏1, ‏7, ‏5, ‏4, ‏3. ככה בונים אוצר מילים: רעיון אחד בכל הסולמות." },
        { kind: "write", key: "משלכם", prompt: "G7 ו־C7. כתבו קו חופשי: צלילים מהסולם של כל אקורד, ועל 1 של כל תיבה צליל מתוך 1, ‏3, ‏5, ‏7. בלי לחזור על צליל.", open: ["s"], ...SW, sig: -1, s: "q B4 A4 G4 A4 | B4 D5 F5 D5 | E5 D5 C5 D5 | w E5", b: "w G2+F3 | G2+F3 | C3+E3 | C3+E3", changes: "G7 | . | C7 | .", want: [{ rule: "inside", voices: TOP }, { rule: "lands", tones: "1 3 5 7", beats: [1], voices: TOP }, { rule: "leap", max: 9, voices: TOP }, { rule: "still", voices: TOP }], why: "אם הקו עובר מ־G7 ל־C7 בצעד קטן, אפשר לשמוע את ההחלפה גם בלי יד שמאל." },
      ],
    },
    {
      id: "hunt",
      title: "צליל שלא יודע איפה הוא",
      instructions: "הקישו על המקום הבעייתי, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "תיבות 4 ו־5", prompt: "בלוז בסול. כל צליל בקו צריך להתאים לאקורד שלו.", want: [{ rule: "inside", voices: TOP }], plant: "inside", ...SW, sig: 1, s: "e D5 F5 E5 D5 C5 B4 A4 G4 | E4 G4 B4 D5 q C5 G4", b: "w G2+F3 | C3+E3", changes: "G7 | C7", fix: { s: "e D5 F5 E5 D5 C5 B4 A4 G4 | E4 G4 Bb4 D5 q C5 G4", b: "w G2+F3 | C3+E3" }, why: "תיבה 5 היא C7, וצריך סי♭. סי טבעי שייך לתיבה הקודמת." },
        { kind: "hunt", key: "גשר ברה♭", prompt: "ארבע דומיננטות. יד שמאל צריכה להתאים לסימנים.", want: [{ rule: "fits", loose: true }], plant: null, ...C, sig: -5, b: "w F2+Eb3 | Bb2+D3 | Eb3+Db4 | Ab2+C4", changes: "F7 | Bb7 | Eb7 | Ab7", why: "7, ‏3, ‏7, ‏3, במעגל של קווינטות עד הבית." },
        { kind: "hunt", key: "תיבה 6", prompt: "בלוז במי♭. האקורדים צריכים להתאים לסימנים.", want: [{ rule: "fits", loose: true }], plant: "fits", ...C, sig: -3, s: "w C4+Gb4+Bb4 | C4+G4+Bb4 | Db4+G4+C5", b: "w Ab2 | A2 | Eb2", changes: "Ab7 | Adim7 | Eb7", fix: { s: "w C4+Gb4+Bb4 | C4+Gb4+A4 | Db4+G4+C5", b: "w Ab2 | A2 | Eb2" }, why: "ב־A°7 יש סול♭ ולא סול." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "בלוז אחד, כל השבוע.",
      items: [
        { kind: "open", prompt: "המפה בראש.", steps: ["נגנו בלוז בפה בגרסה הפשוטה, עד שלא צריך לספור.", "הוסיפו שינוי אחד ביום: תיבה 2, תיבה 4, תיבה 6, תיבה 8.", "כתבו מנגינה של שתי תיבות, וחזרו עליה שלוש פעמים לאורך הצורה.", "האזינו לבלוז אחד, וסמנו באיזו גרסה הפסנתרן בוחר."] },
      ],
    },
  ],
};
