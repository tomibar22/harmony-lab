import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const M = { meter: [4, 4] as [number, number], bpm: 72 };

export const JZ04: TcWorkbook = {
  unit: 4,
  title: "יד שמאל בלי שורש",
  lede: "ארבעה צלילים, שורש שלא נשמע, ותזוזות קטנות.",
  exercises: [
    {
      id: "ear",
      title: "לשמוע את השורש החסר",
      instructions: "הפריסה בלי שורש, והבס מצטרף אליה.",
      items: [
        { kind: "ear", prompt: "שלושה אקורדים. מה המהלך?", ...M, clefs: ["bass", "bass"], s: "h Ab3+C4+Eb4+G4 Ab3+C4+D4+G4 | w G3+Bb3+D4+F4", b: "h F2 Bb2 | w Eb2", options: ["ii–V–I במז׳ור", "ii–V–i במינור", "V–IV–I"], answer: 0, is: [{ rule: "fits", to: "Fm9 Bb13 Ebmaj9" }], why: "Fm9–B♭13–E♭maj9. הצבעים 9 ו־13 שייכים למז׳ור." },
        { kind: "ear", prompt: "שלושה אקורדים. מה המהלך?", ...M, clefs: ["bass", "bass"], s: "h G3+Bb3+D4+E4 G3+Bb3+C#4+F4 | w F3+A3+B3+E4", b: "h E2 A2 | w D2", options: ["ii–V–I במז׳ור", "ii–V–i במינור", "שלוש דומיננטות"], answer: 1, is: [{ rule: "fits", to: "Em7b5 A7alt Dm6" }], why: "Em7♭5–A7alt–Dm6. שומעים את סי♭ ופה בדומיננטה, ואת הסיום הכהה." },
        { kind: "ear", prompt: "הפריסה נשארת והבס זז. מה קרה?", ...M, clefs: ["bass", "bass"], s: "w Eb3+G3+A3+D4 | Eb3+G3+A3+D4", b: "w F2 | B2", options: ["F13 הפך ל־B7alt", "F13 הפך ל־Bmaj7", "שום דבר לא השתנה"], answer: 0, is: [{ rule: "fits", to: "F13 B7alt" }], why: "אותם ארבעה צלילים. מעל פה הם בהירים, ומעל סי הם משונים." },
      ],
    },
    {
      id: "root",
      title: "איזה אקורד זה?",
      instructions: "רק יד שמאל, בלי בס. כולם מתוך ii–V–I בסול מז׳ור או במי מינור. הקישו ובחרו סימן.",
      items: [
        { kind: "label", key: "סול מז׳ור", prompt: "Am9, ‏D13 ו־Gmaj9, בשתי הפריסות.", ask: "symbol", palette: ["Am9", "D13", "Gmaj9"], ...M, sig: 1, b: "h C4+E4+G4+B4 C4+E4+F#4+B4 | w B3+D4+F#4+A4 | h G3+B3+C4+E4 F#3+B3+C4+E4 | w F#3+A3+B3+D4", changes: "Am9 D13 | Gmaj9 | Am9 D13 | Gmaj9", why: "שתי התיבות הראשונות ב־A, והאחרונות ב־B. ב־D13 יש טריטון: דו ופה♯." },
        { kind: "label", key: "מי מינור", prompt: "ועכשיו במינור.", ask: "symbol", palette: ["F♯m7♭5", "B7alt", "Em6"], ...M, sig: 1, b: "h E3+F#3+A3+C4 D#3+G3+A3+C4 | w C#3+F#3+G3+B3 | h A3+C4+E4+F#4 A3+C4+D#4+G4 | w G3+B3+C#4+F#4", changes: "F#m7b5 B7alt | Em6 | F#m7b5 B7alt | Em6", why: "ב־alt יש דו וסול: ♭9 ו־♭13 של סי." },
      ],
    },
    {
      id: "keys",
      title: "לבנות פריסה",
      instructions: "השורש לא מנוגן. הצליל האפור הוא התחתון של הפריסה.",
      items: [
        { kind: "keys", key: "Cm9, פריסה A", prompt: "3–5–7–9 של דו מינור.", given: "Eb3", range: ["D3", "F4"], flats: true, want: [{ rule: "fits", to: "Cm9" }, { rule: "has", notes: "G" }, { rule: "count", n: 4 }], model: "Eb3 G3 Bb3 D4", why: "נראה כמו E♭maj7. זה באמת אותו דבר, עם בס אחר." },
        { kind: "keys", key: "E13, פריסה A", prompt: "7–9–3–13 של מי.", given: "D3", range: ["C3", "E4"], want: [{ rule: "fits", to: "E13" }, { rule: "has", notes: "F#" }, { rule: "count", n: 4 }], model: "D3 F#3 G#3 C#4", why: "רה, פה♯, סול♯, דו♯." },
        { kind: "keys", key: "A♭maj9, פריסה B", prompt: "7–9–3–5 של לה♭.", given: "G3", range: ["F3", "G4"], flats: true, want: [{ rule: "fits", to: "Abmaj9" }, { rule: "has", notes: "Eb" }, { rule: "count", n: 4 }], model: "G3 Bb3 C4 Eb4", why: "סול, סי♭, דו, מי♭." },
        { kind: "keys", key: "C7alt, פריסה A", prompt: "7–♭9–3–♭13 של דו.", given: "Bb2", range: ["A2", "C4"], flats: true, want: [{ rule: "fits", to: "C7alt" }, { rule: "has", notes: "Db Ab" }, { rule: "count", n: 4 }], model: "Bb2 Db3 E3 Ab3", why: "סי♭, רה♭, מי, לה♭." },
      ],
    },
    {
      id: "write",
      title: "הדרך הקצרה",
      instructions: "האקורד הראשון כתוב. המשיכו כל קול לאקורד הבא, בלי לזוז יותר מטון.",
      items: [
        { kind: "write", key: "רה♭ מז׳ור", prompt: "E♭m9–A♭13–D♭maj9. כתבו את ארבעת הקולות.", open: ["s", "a", "t", "b"], hints: { s: [0], a: [0], t: [0], b: [0] }, ...M, sig: -5, s: "h F4 F4 | w Eb4 | w Eb4", a: "h Db4 C4 | w C4 | w C4", t: "h Bb3 Bb3 | w Ab3 | w Ab3", b: "h Gb3 Gb3 | w F3 | w F3", changes: "Ebm9 Ab13 | Dbmaj9 | Dbmaj9", want: [{ rule: "fits" }, { rule: "guide" }, { rule: "count", n: 4 }, { rule: "smooth", max: 2 }], why: "ב־A♭13 רק רה♭ זז, אל דו. ואז שלושה קולות יורדים בטון או בחצי טון." },
      ],
    },
    {
      id: "hunt",
      title: "קפיצה מיותרת",
      instructions: "ארבעה קולות שזזים מעט. הקישו על אקורד שקפץ או שלא מתאים לסימן, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "לה מז׳ור", prompt: "Bm9–E13–Amaj9.", want: [{ rule: "fits" }, { rule: "smooth", max: 3 }], plant: "smooth", ...M, sig: 3, b: "h D3+F#3+A3+C#4 D3+F#3+G#3+C#4 | w G#3+B3+C#4+E4", changes: "Bm9 E13 | Amaj9", fix: { b: "h D3+F#3+A3+C#4 D3+F#3+G#3+C#4 | w C#3+E3+G#3+B3" }, why: "האקורד האחרון נכון, אבל בפריסה B. כל היד קפצה במקום לרדת בצעד." },
        { kind: "hunt", key: "סול♭ מז׳ור", prompt: "A♭m9–D♭13–G♭maj9.", want: [{ rule: "fits" }, { rule: "smooth", max: 3 }], plant: null, ...M, sig: -6, b: "h Gb3+Bb3+Cb4+Eb4 F3+Bb3+Cb4+Eb4 | w F3+Ab3+Bb3+Db4", changes: "Abm9 Db13 | Gbmaj9", why: "פריסה B לאורך כל הדרך." },
        { kind: "hunt", key: "פה מינור", prompt: "Gm7♭5–C7alt–Fm6.", want: [{ rule: "fits" }, { rule: "smooth", max: 3 }], plant: "fits", ...M, sig: -4, b: "h F3+G3+Bb3+Db4 E3+A3+Bb3+D4 | w D3+G3+Ab3+C4", changes: "Gm7b5 C7alt | Fm6", fix: { b: "h F3+G3+Bb3+Db4 E3+Ab3+Bb3+Db4 | w D3+G3+Ab3+C4" }, why: "לה ורה הם 13 ו־9 רגילות. ב־alt צריך לה♭ ורה♭." },
      ],
    },
    {
      id: "low",
      title: "A או B?",
      instructions: "בחרו לפי המקום על המקלדת.",
      items: [
        { kind: "quiz", key: "פה מז׳ור", prompt: "Gm9 בפריסה A מתחיל על סי♭ שמתחת לדו האמצעי ומגיע ללה שמעליו. בפריסה B הוא מתחיל על פה. מה עדיף ליד שמאל?", options: ["פריסה B", "פריסה A", "אין הבדל"], answer: 0, why: "B נשארת בין פה לרה, סביב דו האמצעי. A כבר נכנסת ליד ימין." },
        { kind: "quiz", key: "רה מז׳ור", prompt: "Em9 בפריסה A מתחיל על סול, ובפריסה B על רה שמתחתיו. מה נכון?", options: ["שתיהן אפשריות", "רק A", "רק B"], answer: 0, why: "רה מז׳ור יושב באמצע. הראשונה מעט גבוהה, השנייה מעט נמוכה, ושתיהן נשמעות טוב." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "על הפסנתר.",
      items: [
        { kind: "open", prompt: "יד שמאל לבד, במעגל.", steps: ["נגנו ii–V–I בפריסה A בסולמות דו, סי♭, לה♭.", "עברו לפריסה B: פה, מי♭, רה♭.", "אחרי שזה יושב, הוסיפו ביד ימין צליל אחד ארוך בכל תיבה.", "הקליטו את הבס בטלפון, ונגנו מעליו."] },
      ],
    },
  ],
};
