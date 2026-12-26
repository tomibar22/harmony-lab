import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const M = { meter: [4, 4] as [number, number], bpm: 69 };

export const JZ02: TcWorkbook = {
  unit: 2,
  title: "9, 11 ו־13",
  lede: "לשמוע צבעים, לבנות אותם, ולכתוב מהם קו.",
  exercises: [
    {
      id: "ear",
      title: "איזה צבע?",
      instructions: "השלד זהה בכל האפשרויות. הקשיבו לצליל העליון.",
      items: [
        { kind: "ear", prompt: "דומיננטה שנפתרת. מה נוסף לה?", ...M, s: "h Eb4+A4+D5 Eb4+A4+Db5 | w D4+A4+C5", b: "h F2 F2 | w Bb2", options: ["13 ואז ♭13", "♭13 ואז 13", "9 ואז ♭9"], answer: 0, is: [{ rule: "fits", to: "F13 F7b13 Bbmaj9" }], why: "רה ירד לרה♭ בדרך לדו. קו כרומטי שיורד אל 9 של האקורד הבא." },
        { kind: "ear", prompt: "אקורד מז'ורי אחד. מה הצליל העליון?", ...M, s: "w B4+F#5+C#6", b: "w G3", options: ["9", "11", "♯11"], answer: 2, is: [{ rule: "fits", to: "Gmaj7#11" }], why: "דו♯ מעל סול. הצליל בהיר ומרחף, ואין התנגשות עם סי." },
        { kind: "ear", prompt: "באיזו מהדומיננטות יש ♯9?", ...M, s: "w F#4+C5+F5", b: "w D3", options: ["הראשונה", "השנייה", "השלישית"], answer: 1, is: [{ rule: "fits", to: "D7#9" }], scores: [{ ...M, s: "w F#4+C5+E5", b: "w D3" }, { ...M, s: "w F#4+C5+F5", b: "w D3" }, { ...M, s: "w F#4+C5+Eb5", b: "w D3" }], why: "פה♯ למטה ופה למעלה. הראשונה הייתה עם 9 והשלישית עם ♭9." },
      ],
    },
    {
      id: "top",
      title: "מי למעלה?",
      instructions: "הקישו על אקורד ובחרו איזה מספר יש לצליל העליון שלו.",
      items: [
        { kind: "label", key: "בהיר", prompt: "ששת הסימנים כתובים. ספרו מהשורש.", ask: { member: "high" }, palette: ["9", "11", "13", "3", "5"], ...M, s: "w Ab4+Eb5+G5 | Ab4+D5+G5 | G4+D5+F5 | G4+C5+F5 | Gb4+C5+Eb5 | F4+C5+Eb5", b: "w F3 | Bb2 | Eb3 | Ab2 | Ab2 | Db3", changes: "Fm9 | Bb13 | Ebmaj9 | Abmaj13 | Ab7 | Dbmaj9", why: "סול הוא 9 של פה ו־13 של סי♭. פה הוא 9 של מי♭ ו־13 של לה♭. מי♭ הוא 5 של לה♭ ו־9 של רה♭." },
        { kind: "label", key: "כהה", prompt: "דומיננטות עם צלילים משונים.", ask: { member: "high" }, palette: ["♭9", "♯9", "♯11", "♭13", "13"], ...M, s: "w C#4+G4+Bb4 | C4+F#4+Bb4 | Bb3+F4+Bb4 | B3+E#4+Bb4", b: "w A2 | D3 | G2 | C#3", changes: "A7b9 | D7b13 | G7#9 | C#13", why: "סי♭ הוא ♭9 של לה, ♭13 של רה, ♯9 של סול ו־13 של דו♯. צליל אחד, ארבעה צבעים." },
      ],
    },
    {
      id: "keys",
      title: "לבנות מסימן",
      instructions: "השורש אפור. הוסיפו 3, ‏7 ואת הצבע שבסימן.",
      items: [
        { kind: "keys", key: "Fm9", prompt: "בנו Fm9: ‏3, ‏7 ו־9.", given: "F3", range: ["F3", "A4"], flats: true, want: [{ rule: "fits", to: "Fm9" }, { rule: "count", n: 4 }], model: "F3 Ab3 Eb4 G4", why: "לה♭, מי♭, סול." },
        { kind: "keys", key: "B♭13", prompt: "בנו B♭13: ‏3, ‏7 ו־13.", given: "Bb3", range: ["A3", "A5"], flats: true, want: [{ rule: "fits", to: "Bb13" }, { rule: "count", n: 4 }], model: "Bb3 Ab4 D5 G5", why: "לה♭, רה, סול. אם שמתם את הטרצה למטה, גם זה נכון." },
        { kind: "keys", key: "E7♭9", prompt: "בנו E7♭9: ‏3, ‏7 ו־♭9.", given: "E3", range: ["E3", "A4"], want: [{ rule: "fits", to: "E7b9" }, { rule: "count", n: 4 }], model: "E3 G#3 D4 F4", why: "סול♯, רה, פה. בלי השורש זה אקורד מוקטן כמעט שלם." },
        { kind: "keys", key: "A♭maj7♯11", prompt: "בנו A♭maj7♯11: ‏3, ‏7 ו־♯11.", given: "Ab3", range: ["G3", "E5"], flats: true, want: [{ rule: "fits", to: "Abmaj7#11" }, { rule: "count", n: 4 }], model: "Ab3 C4 G4 D5", why: "דו, סול, רה. ♯11 של לה♭ היא רה." },
      ],
    },
    {
      id: "write",
      title: "קו של צבעים",
      instructions: "השלד כתוב. הוסיפו קול עליון לפי המספרים שמעל התווים.",
      items: [
        { kind: "write", key: "לה♭ מז'ור", prompt: "9, ואז 13, ואז 9, ואז 13.", ...M, sig: -4, open: ["s"], s: "h C5 C5 | Bb4 F4", a: "h Ab3+Db4 G3+Db4 | G3+C4 G3+C4", b: "h Bb2 Eb3 | Ab2 Ab2", words: ["9", "13", "9", "13"], changes: "Bbm9 Eb13 | Abmaj9 Abmaj13", want: [{ rule: "fits" }, { rule: "member", at: "high", are: ["9", "13", "9", "13"] }, { rule: "leap", max: 7, voices: ["s"] }], why: "דו נשאר במקום כשהאקורד מתחלף, ואז סי♭ ופה. שוב: מי שהיה 9 נהיה 13." },
        { kind: "write", key: "לה מינור", prompt: "קו שיורד: 9, ואז ♭13, ואז 9.", ...M, open: ["s"], hints: {}, s: "h C#5 C5 | w B4", a: "h D4+F4+A4 D4+G#4 | w C4+G4", b: "h B2 E3 | w A2", words: ["9", "♭13", "9"], changes: "Bm7b5 E7b13 | Am9", want: [{ rule: "fits" }, { rule: "member", at: "high", are: ["9", "♭13", "9"] }, { rule: "leap", max: 2, voices: ["s"] }], why: "דו♯, דו, סי. שלושה צלילים שיורדים בחצאי טונים וטון, וכל אחד מהם צבע." },
      ],
    },
    {
      id: "hunt",
      title: "הצבע הלא נכון",
      instructions: "הקישו על אקורד שלא מתאים לסימן שלו, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "רה מז'ור", prompt: "Em9–A13–Dmaj9.", want: [{ rule: "fits" }], plant: "fits", ...M, sig: 2, s: "h G4+D5+F#5 G4+C#5+F5 | w F#4+C#5+E5", b: "h E3 A2 | w D3", changes: "Em9 A13 | Dmaj9", fix: { s: "h G4+D5+F#5 G4+C#5+F#5 | w F#4+C#5+E5", b: "h E3 A2 | w D3" }, why: "13 של לה היא פה♯. פה רגיל הוא ♭13." },
        { kind: "hunt", key: "דו מז'ור", prompt: "אקורד אחד שמחליף גוונים.", want: [{ rule: "fits" }], plant: null, ...M, s: "h E4+B4+D5 E4+B4+A5 | w E4+B4+F#5", b: "h C3 C3 | w C3", changes: "Cmaj9 Cmaj13 | Cmaj7#11", why: "9, ‏13 ו־♯11. כל אחד במקומו." },
        { kind: "hunt", key: "סול מינור", prompt: "Am7♭5–D7♭9–Gm9.", want: [{ rule: "fits" }], plant: "fits", ...M, sig: -2, s: "h G4+C5+Eb5 F#4+C5+E5 | w F4+Bb4+D5", b: "h A2 D3 | w G2", changes: "Am7b5 D7b9 | Gm7", fix: { s: "h G4+C5+Eb5 F#4+C5+Eb5 | w F4+Bb4+D5", b: "h A2 D3 | w G2" }, why: "♭9 של רה היא מי♭. מי רגיל הוא 9, והוא שייך לדרך אל המז'ור." },
      ],
    },
    {
      id: "choose",
      title: "אקורד למנגינה",
      instructions: "המנגינה נתונה. בחרו מה מתאים מתחתיה.",
      items: [
        { kind: "quiz", key: "פה♯", prompt: "המנגינה על פה♯, והאקורד הוא דומיננטה על דו. איזה סימן?", options: ["C7♯11", "C13", "C7♭9"], answer: 0, why: "פה♯ הוא קוורטה מוגדלת מעל דו." },
        { kind: "quiz", key: "דו", prompt: "המנגינה על דו, והאקורד הוא דומיננטה על מי, בדרך ללה מינור.", options: ["E13", "E7♭13", "E7♯9"], answer: 1, why: "דו הוא ♭13 של מי, והוא גם הטרצה של לה מינור." },
        { kind: "quiz", key: "סי♭", prompt: "המנגינה על סי♭, והאקורד הוא Cmaj7. מה עושים?", options: ["מחליפים את האקורד ל־C7", "מוסיפים גם סי", "משאירים"], answer: 0, why: "סי♭ הוא ספטימה קטנה. הוא לא צבע של Cmaj7, אלא אקורד אחר." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "על הפסנתר, לאט.",
      items: [
        { kind: "open", prompt: "צליל אחד, שנים־עשר אקורדים.", steps: ["בחרו צליל אחד ביד ימין והחזיקו אותו.", "ביד שמאל נגנו שלד של דומיננטה על כל אחד משנים־עשר השורשים.", "רשמו ליד כל שורש איזה מספר הצליל שלכם.", "סמנו את שלושת האקורדים שהכי אהבתם, וחברו אותם למהלך."] },
      ],
    },
  ],
};
