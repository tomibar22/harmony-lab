import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const C = { meter: [4, 4] as [number, number], bpm: 80 };

export const JZ19: TcWorkbook = {
  unit: 19,
  title: "לשנות הרמוניה, ועד קולטריין",
  lede: "מה הוחלף, למה, ולאן אפשר עוד ללכת.",
  exercises: [
    {
      id: "ear",
      title: "מה השתנה?",
      instructions: "קודם המקור בראש: F6, ‏Dm7, ‏Gm7, ‏C7, ‏F6. ואז הקשיבו לבס.",
      items: [
        { kind: "ear", prompt: "מה עשו כאן?", ...C, sig: -1, s: "h A4 A4 | Bb4 G4 | w A4", t: "h D4 C4 | D4 E4 | w D4", b: "h F3 F#3 | G3 C3 | w F2", options: ["הוסיפו מוקטן מחבר", "החליפו בתחליף טריטון", "הוסיפו ii–V"], answer: 0, is: [{ rule: "fits", loose: true, to: "F6 F#dim7 Gm7 C7 F6" }], why: "הבס מטפס פה, פה♯, סול." },
        { kind: "ear", prompt: "מה עשו כאן?", ...C, sig: -1, s: "h A4 F4 | Bb4 Bb4 | w A4", t: "h D4 C4 | F4 E4 | w D4", b: "h F3 D3 | G2 Gb2 | w F2", options: ["הוסיפו מוקטן מחבר", "החליפו בתחליף טריטון", "לא השתנה כלום"], answer: 1, is: [{ rule: "fits", loose: true, to: "F6 Dm7 Gm7 Gb7 F6" }], why: "G♭7 במקום C7. הבס יורד סול, סול♭, פה." },
        { kind: "ear", prompt: "ארבעה אקורדים מז׳וריים. מה המרחק ביניהם?", ...C, s: "w G4+Bb4+D5 | F#4+A#4+D#5 | F#4+B4+D5 | G4+Bb4+D5", b: "w Eb3 | B2 | G2 | Eb3", options: ["טרצות גדולות", "קווינטות", "טונים שלמים"], answer: 0, is: [{ rule: "fits", loose: true, to: "Ebmaj7 Bmaj7 Gmaj7 Ebmaj7" }], why: "מי♭, סי, סול, מי♭. אחרי שלושה צעדים חזרנו." },
      ],
    },
    {
      id: "label",
      title: "איזה כלי זה?",
      instructions: "הקישו על אקורד מסומן ובחרו מאיפה הוא בא.",
      items: [
        { kind: "label", key: "סי♭ מז׳ור", prompt: "המקור, תיבה אחרי תיבה: B♭maj7 | Cm7–F7 | B♭maj7 | F7.", ask: { given: [null, "מוקטן מחבר", null, "תחליף טריטון", null, "דומיננטה משנית", "ii שנוסף", null] }, palette: ["מוקטן מחבר", "תחליף טריטון", "דומיננטה משנית", "ii שנוסף"], ...C, sig: -2, s: "h D4+A4+C5 D4+Ab4+B4 | Eb4+Bb4+D5 Eb4+A4+B4 | D4+A4+C5 F4+B4+D5 | Eb4+Bb4+D5 F4+C5+Eb5", b: "h Bb2 B2 | C3 B2 | Bb2 G2 | C3 F2", changes: "Bbmaj7 Bdim7 | Cm7 B7 | Bbmaj7 G7 | Cm7 F7", why: "B°7 מחבר, B7 מחליף את F7, ‏G7 הוא V של Cm7, ו־Cm7 האחרון הוא ii לפני F7." },
        { kind: "label", key: "באיזה בית אנחנו?", prompt: "שלושה מרכזים. לאיזה מהם שייך כל אקורד?", ask: { given: ["סול♭", "סי♭", "סי♭", "רה", "רה", "סול♭", "סול♭"] }, palette: ["סול♭", "רה", "סי♭"], ...C, s: "h F4+Bb4+Db5 F4+A4+C5 | F4+A4+D5 G4+A4+C#5 | F#4+A4+C#5 F4+Ab4+Cb5 | w F4+Bb4+Db5", b: "h Gb2 F2 | Bb2 A2 | D3 Db3 | w Gb2", changes: "Gbmaj7 F7 | Bbmaj7 A7 | Dmaj7 Db7 | Gbmaj7", why: "כל דומיננטה כבר שייכת לבית שאליו היא הולכת." },
      ],
    },
    {
      id: "keys",
      title: "אקורד חדש לאותו צליל",
      instructions: "הצליל העליון הוא המנגינה. בנו מתחתיו 3 ו־7 של האקורד החדש.",
      items: [
        { kind: "keys", key: "Fm7", prompt: "דו במנגינה.", given: "C5", range: ["C4", "D5"], flats: true, want: [{ rule: "fits", to: "Fm7" }, { rule: "count", n: 3 }, { rule: "top", notes: "C" }], model: "Eb4 Ab4 C5", why: "דו היא 5." },
        { kind: "keys", key: "D7", prompt: "אותו דו.", given: "C5", range: ["C4", "D5"], want: [{ rule: "fits", to: "D7", loose: true }, { rule: "has", notes: "F# A C" }, { rule: "count", n: 3 }, { rule: "top", notes: "C" }], model: "F#4 A4 C5", why: "כאן דו כבר היא 7, ולכן הוספנו 3 ו־5." },
        { kind: "keys", key: "A♭maj7", prompt: "ושוב דו.", given: "C5", range: ["C4", "D5"], flats: true, want: [{ rule: "has", notes: "Eb G C" }, { rule: "count", n: 3 }, { rule: "top", notes: "C" }], model: "Eb4 G4 C5", why: "דו היא 3, ומתחתיה 5 ו־7. צליל אחד, ושלושה עולמות." },
      ],
    },
    {
      id: "write",
      title: "בס חדש",
      instructions: "המנגינה לא משתנה. אתם כותבים את השורשים.",
      items: [
        { kind: "write", key: "ירידה כרומטית", prompt: "כתבו את השורשים שלפי הסימנים. לפני שמתחילים: אילו שניים הם תחליפים?", open: ["b"], hints: { b: [0] }, ...C, sig: -3, s: "h Bb4 Bb4 | Ab4 Ab4 | w G4", a: "h F4 E4 | Eb4 D4 | w D4", b: "h G3 Gb3 | F3 E3 | w Eb3", changes: "Gm7 Gb7 | Fm7 E7 | Ebmaj7", want: [{ rule: "line", notes: "G Gb F E Eb", voices: ["b"] }, { rule: "leap", max: 1, voices: ["b"] }], why: "G♭7 במקום C7, ‏E7 במקום B♭7. הבס יורד חמישה חצאי טונים ברצף." },
        { kind: "write", key: "מעגל של שלושה", prompt: "בחרנו להתחיל במי♭. כתבו את שורשי הבתים ואת הדומיננטה שלפני כל אחד. הכול בלי קפיצה גדולה מקווינטה.", open: ["b"], hints: { b: [0] }, ...C, s: "h G4+D5 E4+A#4 | D#4+A#4 C4+F#4 | F#4+B4 D4+Ab4 | w D4+G4", b: "h Eb3 F#3 | B2 D3 | G2 Bb2 | w Eb3", changes: "Ebmaj7 F#7 | Bmaj7 D7 | Gmaj7 Bb7 | Ebmaj7", want: [{ rule: "line", notes: "Eb F# B D G Bb Eb", voices: ["b"] }, { rule: "leap", max: 7, voices: ["b"] }], why: "עולים בטרצה קטנה, יורדים בקווינטה. שלוש פעמים, וחזרנו." },
      ],
    },
    {
      id: "hunt",
      title: "המעגל נשבר",
      instructions: "הקישו על האקורד שלא מתאים, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "בתים מפה", prompt: "כל אקורד צריך להתאים לסימן.", want: [{ rule: "fits", loose: true }], plant: "fits", ...C, s: "w E4+A4+C5 | F4+Ab4+C5 | G#4+C5+E5 | E4+A4+C5", b: "w F2 | Db3 | A2 | F2", changes: "Fmaj7 | Dbmaj7 | Amaj7 | Fmaj7", fix: { s: "w E4+A4+C5 | F4+Ab4+C5 | G#4+C#5+E5 | E4+A4+C5", b: "w F2 | Db3 | A2 | F2" }, why: "באקורד הבית לה הטרצה היא דו♯. דו טבעי הוא שארית מהבית הקודם." },
        { kind: "hunt", key: "דומיננטות משניות", prompt: "7 של כל דומיננטה יורדת ל־3 של האקורד הבא, וכל אקורד מתאים לסימן.", want: [{ rule: "fits", loose: true }, { rule: "guide" }], plant: null, ...C, sig: 2, s: "h C#4+F#4 A3+D#4 | G#3+D4 G3+C#4 | w F#3+C#4", b: "h D3 B2 | E3 A2 | w D3", changes: "Dmaj7 B7 | E7 A7 | Dmaj7", why: "D, ‏B7, ‏E7, ‏A7, ‏D: כל אחד הוא V של הבא." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "מנגינה פשוטה שכולם מכירים.",
      items: [
        { kind: "open", prompt: "להלביש מחדש.", steps: ["קחו שיר ילדים או ניגון של ארבע תיבות.", "כתבו לו הרמוניה פשוטה, ואז ארבע גרסאות: כלי אחד בכל פעם.", "בגרסה האחרונה נסו לעבור בשלושה מרכזים. המנגינה כנראה תתנגד. איפה?", "נגנו למישהו את כולן, ושאלו איזו היא המקורית."] },
      ],
    },
  ],
};
