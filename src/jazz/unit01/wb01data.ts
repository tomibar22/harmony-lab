import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const M = { meter: [4, 4] as [number, number], bpm: 76 };
const SORTS = ["maj7", "m7", "7"];

export const JZ01: TcWorkbook = {
  unit: 1,
  title: "ii–V–I בשלושה צלילים",
  lede: "שורש, טרצה, ספטימה. לשמוע אותם, לבנות אותם ולהוביל אותם.",
  exercises: [
    {
      id: "ear",
      title: "לשמוע את הסוג",
      instructions: "שלושה צלילים בלבד: שורש, 3 ו־7. נגנו כמה פעמים שצריך.",
      items: [
        { kind: "ear", prompt: "איזה סוג של אקורד?", ...M, s: "w F#4+C5", b: "w D3", options: ["maj7", "m7", "7"], answer: 2, is: [{ rule: "fits", to: "D7" }], why: "פה♯ ודו הם טריטון. כך נשמעת דומיננטה." },
        { kind: "ear", prompt: "איזה סוג של אקורד?", ...M, s: "w G4+D5", b: "w Eb3", options: ["maj7", "m7", "7"], answer: 0, is: [{ rule: "fits", to: "Ebmaj7" }], why: "רה הוא חצי טון מתחת לשורש. הצליל הזה מבריק ורגוע יחד." },
        { kind: "ear", prompt: "שלושה אקורדים. מה המהלך?", ...M, s: "h G4+D5 G4+C#5 | w F#4+C#5", b: "h E3 A2 | w D3", options: ["ii–V–I", "I–V–I", "שלוש דומיננטות"], answer: 0, is: [{ rule: "fits", to: "Em7 A7 Dmaj7" }], why: "Em7–A7–Dmaj7. קול אחד יורד בכל פעם." },
        { kind: "ear", prompt: "שלושה אקורדים. מה המהלך?", ...M, s: "h B3+F4 Bb3+E4 | w A3+Eb4", b: "h G2 C3 | w F2", options: ["ii–V–I", "V–I–ii", "שלוש דומיננטות"], answer: 2, is: [{ rule: "fits", to: "G7 C7 F7" }], why: "שני הקולות יורדים יחד בחצאי טונים, והטריטון נשאר בכל אקורד." },
      ],
    },
    {
      id: "sort",
      title: "לקרוא 3 ו־7",
      instructions: "הסימנים נמחקו. הקישו על כל אקורד ובחרו את הסוג שלו לפי שני הצלילים העליונים.",
      items: [
        { kind: "label", key: "שורשים רגילים", prompt: "ארבעה אקורדים בלי קשר ביניהם.", ask: "sort", palette: SORTS, ...M, s: "w Ab4+Eb5 | A4+E5 | A4+Eb5 | B4+F#5", b: "w F3 | F3 | F2 | G2", changes: "Fm7 | Fmaj7 | F7 | Gmaj7", why: "קווינטה זכה בין 3 ל־7 אומרת m7 או maj7, וטריטון אומר דומיננטה. כדי להבדיל בין השניים הראשונים בודקים את הטרצה מעל הבס." },
        { kind: "label", key: "במעגל", prompt: "כאן האקורדים הולכים בקווינטות.", ask: "sort", palette: SORTS, ...M, sig: -3, s: "h Ab4+Eb5 Ab4+D5 | G4+D5 G4+C5 | F#4+C5 F4+B4 | w Eb4+Bb4", b: "h F3 Bb2 | Eb3 Ab2 | D3 G2 | w C3", changes: "Fm7 Bb7 | Ebmaj7 Abmaj7 | D7 G7 | Cm7", why: "שני הראשונים הם ii–V של מי♭. אחר כך שתי דומיננטות שמובילות אל Cm7." },
      ],
    },
    {
      id: "keys",
      title: "לבנות על המקלדת",
      instructions: "הצליל האפור הוא השורש. הוסיפו רק את 3 ואת 7.",
      items: [
        { kind: "keys", key: "Gm7", prompt: "3 ו־7 של Gm7.", given: "G3", range: ["G3", "C5"], flats: true, want: [{ rule: "fits", to: "Gm7" }, { rule: "count", n: 3 }], model: "G3 Bb3 F4", why: "סי♭ ופה. שתיהן קטנות." },
        { kind: "keys", key: "Amaj7", prompt: "3 ו־7 של Amaj7.", given: "A3", range: ["A3", "C5"], want: [{ rule: "fits", to: "Amaj7" }, { rule: "count", n: 3 }], model: "A3 C#4 G#4", why: "דו♯ וסול♯. שתיהן גדולות." },
        { kind: "keys", key: "B♭7", prompt: "3 ו־7 של B♭7.", given: "Bb3", range: ["A3", "C5"], flats: true, want: [{ rule: "fits", to: "Bb7" }, { rule: "count", n: 3 }], model: "Bb3 D4 Ab4", why: "רה ולה♭. טריטון." },
        { kind: "keys", key: "F♯m7♭5", prompt: "כאן צריך גם את הקווינטה המוקטנת.", given: "F#3", range: ["F3", "C5"], want: [{ rule: "fits", to: "F#m7b5" }, { rule: "count", n: 4 }], model: "F#3 A3 C4 E4", why: "לה, דו, מי: משולש לה מינור מעל פה♯." },
      ],
    },
    {
      id: "write",
      title: "לכתוב ii–V–I",
      instructions: "הבס נתון. כתבו את הקול החסר, ואחר כך את שניהם. כל אקורד צריך את 3 ואת 7, והספטימה יורדת.",
      items: [
        { kind: "write", key: "פה מז׳ור", prompt: "הקול השני כבר כתוב. השלימו את העליון.", ...M, sig: -1, open: ["s"], s: "h F4 E4 | w E4", a: "h Bb3 Bb3 | w A3", b: "h G2 C3 | w F2", changes: "Gm7 C7 | Fmaj7", want: [{ rule: "fits" }, { rule: "guide" }, { rule: "leap", max: 2, voices: ["s"] }], why: "פה הוא הספטימה של Gm7. הוא יורד למי, הטרצה של C7, ומי נשאר כספטימה של Fmaj7." },
        { kind: "write", key: "מי♭ מז׳ור", prompt: "שני הקולות. הטרצה של האקורד הראשון למעלה.", ...M, sig: -3, open: ["s", "a"], hints: { s: [0], a: [0] }, s: "h Ab4 Ab4 | w G4 | h Ab4 Ab4 | w G4", a: "h Eb4 D4 | w D4 | h Eb4 D4 | w D4", b: "h F3 Bb2 | w Eb3 | h F2 Bb2 | w Eb3", changes: "Fm7 Bb7 | Ebmaj7 | Fm7 Bb7 | Ebmaj7", want: [{ rule: "fits" }, { rule: "guide" }, { rule: "leap", max: 2, voices: ["s", "a"] }], why: "לה♭ נשאר ויורד לסול. מי♭ יורד לרה ונשאר." },
      ],
    },
    {
      id: "hunt",
      title: "ספטימה שלא ירדה",
      instructions: "באחד המקומות אולי משהו נשבר. הקישו על האקורד שבו זה קורה ובחרו מה קרה, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "לה♭ מז׳ור", prompt: "ii–V–I עם צלילי הובלה.", want: [{ rule: "fits" }, { rule: "guide" }], plant: "guide", ...M, sig: -4, s: "h Db4+Ab4 Db5+G5 | w C5+G5", b: "h Bb2 Eb3 | w Ab2", changes: "Bbm7 Eb7 | Abmaj7", fix: { s: "h Db4+Ab4 Db4+G4 | w C4+G4", b: "h Bb2 Eb3 | w Ab2" }, why: "לה♭ היה צריך לרדת אל סול שלידו. בפועל האקורד קפץ, והקו נקטע." },
        { kind: "hunt", key: "לה מז׳ור", prompt: "ii–V–I עם צלילי הובלה.", want: [{ rule: "fits" }, { rule: "guide" }], plant: null, ...M, sig: 3, s: "h D4+A4 D4+G#4 | w C#4+G#4", b: "h B2 E3 | w A2", changes: "Bm7 E7 | Amaj7", why: "לה יורד לסול♯, ורה יורד לדו♯. הכול במקום." },
        { kind: "hunt", key: "סול מז׳ור", prompt: "האקורדים צריכים להתאים לסימנים.", want: [{ rule: "fits" }, { rule: "guide" }], plant: "fits", ...M, sig: 1, s: "h G4+C5 F#4+C5 | w F4+B4", b: "h A2 D3 | w G2", changes: "Am7 D7 | Gmaj7", fix: { s: "h G4+C5 F#4+C5 | w F#4+B4", b: "h A2 D3 | w G2" }, why: "ב־Gmaj7 הספטימה היא פה♯. עם פה רגיל זה G7." },
      ],
    },
    {
      id: "tap",
      title: "איפה הטריטון",
      instructions: "הקישו על כל הדומיננטות. אין סימנים, רק צלילים.",
      items: [
        { kind: "tap", key: "שמונה אקורדים", prompt: "חפשו טריטון בין שני הקולות העליונים.", find: { holds: "tritone" }, ...M, sig: 1, s: "h G4+D5 G4+C#5 | F#4+C#5 F4+B4 | E4+B4 E4+A#4 | D#4+A4 D4+G4", b: "h E3 A2 | D3 G2 | C3 F#2 | B2 E3", why: "A7, ‏G7, ‏F♯7 ו־B7. כל השאר בנויים על קווינטה זכה או קוורטה זכה בין הקולות." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "על הפסנתר, בלי למהר.",
      items: [
        { kind: "open", prompt: "ii–V–I בשנים־עשר סולמות.", steps: ["התחילו בדו מז׳ור, עם הספטימה של ה־ii למעלה.", "רדו בטון: סי♭, לה♭, סול♭, מי, רה. ה־I של כל סולם נותן את ה־ii של הבא.", "חזרו על הכול מסי, ששת הסולמות שנשארו.", "כשזה זורם, החליפו למצב השני: הטרצה למעלה."] },
      ],
    },
  ],
};
