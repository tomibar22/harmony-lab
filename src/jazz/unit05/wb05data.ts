import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const M = { meter: [4, 4] as [number, number], bpm: 76 };

export const JZ05: TcWorkbook = {
  unit: 5,
  title: "תחליף הטריטון",
  lede: "אותם שני צלילים, ובס שמחליט לאן ללכת.",
  exercises: [
    {
      id: "ear",
      title: "רגיל או מוחלף?",
      instructions: "הקשיבו לבס.",
      items: [
        { kind: "ear", prompt: "מה עשה הבס?", ...M, s: "h Ab4+Eb5 Ab4+D5 | w G4+D5", b: "h F3 E3 | w Eb3", options: ["ירד בחצאי טונים", "קפץ בקווינטות", "נשאר במקום"], answer: 0, is: [{ rule: "fits", to: "Fm7 E7 Ebmaj7" }], why: "פה, מי, מי♭. E7 בא במקום B♭7." },
        { kind: "ear", prompt: "מה עשה הבס?", ...M, s: "h C5+G5 C5+F#5 | w B4+F#5", b: "h A2 D3 | w G2", options: ["יש תחליף", "אין תחליף", "יש שני תחליפים"], answer: 1, is: [{ rule: "fits", to: "Am7 D7 Gmaj7" }], why: "Am7–D7–Gmaj7, המהלך הרגיל." },
        { kind: "ear", prompt: "ארבע דומיננטות וסיום. באיזו גרסה הבס יורד כולו בחצאי טונים?", ...M, s: "h C#5+G5 C5+Gb5 | B4+F5 Bb4+Fb5 | w A4+E5", b: "h A2 Ab2 | G2 Gb2 | w F2", options: ["הראשונה", "השנייה"], answer: 1, is: [{ rule: "fits", to: "A7 Ab7 G7 Gb7 Fmaj7" }], scores: [{ ...M, s: "h C#5+G5 C5+F#5 | B4+F5 Bb4+E5 | w A4+E5", b: "h A2 D3 | G2 C3 | w F2" }, { ...M, s: "h C#5+G5 C5+Gb5 | B4+F5 Bb4+Fb5 | w A4+E5", b: "h A2 Ab2 | G2 Gb2 | w F2" }], why: "לה, לה♭, סול, סול♭, פה. בראשונה הבס הלך בקווינטות." },
      ],
    },
    {
      id: "tap",
      title: "איפה הוחלף?",
      instructions: "הקישו על כל דומיננטה שבאה במקום אחרת. סימן ההיכר: הבס יורד ממנה בחצי טון.",
      items: [
        { kind: "tap", key: "סי♭ מז׳ור", prompt: "שני תחליפים מסתתרים כאן.", find: { cols: [1, 5] }, ...M, sig: -2, s: "h Eb4+Bb4 Eb4+A4 | D4+A4 D4+Ab4 | G4+Bb4 Gb4+Bb4 | w D4+F4+A4", b: "h C3 B2 | Bb2 Bb2 | Eb3 B2 | w Bb2", changes: "Cm7 B7 | Bbmaj7 Bb7 | Eb6 B7 | Bbmaj7", why: "פעמיים B7 במקום F7. ‏B♭7 שבאמצע הוא דומיננטה רגילה בדרך אל E♭." },
      ],
    },
    {
      id: "label",
      title: "אותו צליל, מספר חדש",
      instructions: "המנגינה עומדת והאקורד מתחלף. הקישו ובחרו איזה מספר יש לה בכל אקורד.",
      items: [
        { kind: "label", key: "לה ומי", prompt: "כל תיבה היא דומיננטה, ואחריה התחליף שלה.", ask: { member: "high" }, palette: ["1", "5", "9", "13", "♭9", "♯11", "♭13"], ...M, s: "h E5 E5 | A5 A5 | w D5", a: "h G4+C#5 G4+C#5 | F#4+C5 F#4+C5 | w F4+B4", b: "h A2 Eb3 | D3 Ab2 | w G2", changes: "A7 Eb7 | D7 Ab7 | G7", why: "מי הוא 5 של לה ו־♭9 של מי♭. לה הוא 5 של רה ו־♭9 של לה♭. אותו מעבר בכל פעם." },
      ],
    },
    {
      id: "keys",
      title: "שני שורשים",
      instructions: "השלד אפור. הוסיפו מתחתיו שורש.",
      items: [
        { kind: "keys", key: "השורש הרגיל", prompt: "דו ופה♯ הם 7 ו־3. הוסיפו את השורש של הדומיננטה שהולכת לסול.", given: "C4 F#4", range: ["C3", "G4"], want: [{ rule: "fits", to: "D7" }, { rule: "has", notes: "D" }, { rule: "count", n: 3 }], model: "D3 C4 F#4", why: "רה. דו הוא הספטימה שלו, ופה♯ הטרצה." },
        { kind: "keys", key: "התחליף", prompt: "אותם שני צלילים. עכשיו שימו את השורש של התחליף.", given: "C4 F#4", range: ["C3", "G4"], flats: true, want: [{ rule: "fits", to: "Ab7" }, { rule: "has", notes: "Ab" }, { rule: "count", n: 3 }], model: "Ab3 C4 F#4", why: "לה♭. עכשיו דו הוא הטרצה, ופה♯ הוא סול♭, הספטימה." },
        { kind: "keys", key: "לבד", prompt: "בנו שורש, 3 ו־7 של הדומיננטה שמחליפה את E7.", range: ["A3", "D5"], flats: true, want: [{ rule: "fits", to: "Bb7" }, { rule: "has", notes: "Bb" }, { rule: "count", n: 3 }], model: "Bb3 D4 Ab4", why: "סי♭, רה, לה♭. ב־E7 רה ולה♭ הם 7 ו־3." },
      ],
    },
    {
      id: "write",
      title: "לכתוב בס",
      instructions: "יד ימין נתונה. כתבו בס לפי ההוראה.",
      items: [
        { kind: "write", key: "ירידה כרומטית", prompt: "בס שיורד רק בחצאי טונים, מסול ועד מי♭.", open: ["b"], hints: { b: [0] }, ...M, sig: -3, s: "h F4+B4 E4+Bb4 | Eb4+A4 D4+Ab4 | w D4+G4", b: "h G3 Gb3 | F3 E3 | w Eb3", want: [{ rule: "fits", to: "G7 Gb7 F7 E7 Ebmaj7" }, { rule: "moves", semis: [1], voices: ["b"] }], why: "סול, סול♭, פה, מי, מי♭. ‏G♭7 ו־E7 הם התחליפים." },
        { kind: "write", key: "רגיל ואז מוחלף", prompt: "כתבו שורשים לפי הסימנים. פעם בקווינטות ופעם עם תחליף.", open: ["b"], ...M, sig: 2, s: "h G4+D5 G4+C#5 | w F#4+C#5 | h G4+D5 G4+Db5 | w F#4+C#5", b: "h E3 A2 | w D3 | h E3 Eb3 | w D3", changes: "Em7 A7 | Dmaj7 | Em7 Eb7 | Dmaj7", want: [{ rule: "fits" }, { rule: "member", at: "low", are: ["1"] }], why: "בפעם הראשונה הבס קופץ ללה, ובשנייה הוא מחליק דרך מי♭." },
      ],
    },
    {
      id: "hunt",
      title: "הבס הלא נכון",
      instructions: "כל אקורד צריך להתאים לסימן שלו. הקישו על מי שלא, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "פה מז׳ור", prompt: "Gm7–G♭7–Fmaj7.", want: [{ rule: "fits" }], plant: "fits", ...M, sig: -1, s: "h Bb4+F5 Bb4+Fb5 | w A4+E5", b: "h G2 A2 | w F2", changes: "Gm7 Gb7 | Fmaj7", fix: { s: "h Bb4+F5 Bb4+Fb5 | w A4+E5", b: "h G2 Gb2 | w F2" }, why: "התחליף של C7 הוא G♭7. לה בבס לא שייך אליו." },
        { kind: "hunt", key: "רה♭ מז׳ור", prompt: "שתי דומיננטות מוחלפות בדרך לרה♭.", want: [{ rule: "fits" }], plant: null, ...M, sig: -5, s: "h D#4+A4 D4+Ab4 | C#4+G4 Gb4+C5 | w F4+C5", b: "h B2 Bb2 | A2 Ab2 | w Db3", changes: "B7 Bb7 | A7 Ab7 | Dbmaj7", why: "B7 במקום F7, ו־A7 במקום E♭7. האחרונה רגילה." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "קחו שיר שאתם מכירים.",
      items: [
        { kind: "open", prompt: "להחליף בשיר אמיתי.", steps: ["בחרו שיר עם ii–V–I ברור, ומצאו בו שלוש דומיננטות.", "החליפו כל אחת בתחליף שלה, ונגנו את המנגינה מעל הבס החדש.", "רשמו איזה מספר קיבל כל צליל ארוך במנגינה.", "השאירו רק את ההחלפות שנשמעות לכם טוב יותר מהמקור."] },
      ],
    },
  ],
};
