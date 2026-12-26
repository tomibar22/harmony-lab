import type { StWorkbook } from "../workbook/tasks";

const HEAR = ["הכול מתוך הסולם", "יש דומיננטה משנית"];

export const ST08: StWorkbook = {
  unit: 8,
  title: "דומיננטות בדרך",
  lede: "לשמוע לאן כל דומיננטה מצביעה.",
  exercises: [
    {
      id: "ear",
      title: "שמעתם צליל זר?",
      instructions: "ארבעה אקורדים. חפשו צליל שלא שייך לסולם.",
      items: [
        { kind: "ear", prompt: "יש כאן דומיננטה משנית?", sig: 3, meter: [4, 4], bpm: 76, s: "h C#5 B4 | B4 A4", a: "h E4 A4 | G#4 E4", t: "h A3 F#4 | E4 C#4", b: "h A2 D#3 | E3 A2", options: HEAR, answer: 1, why: "רה♯ בבס דחף אל מי. V/V, V, I." },
        { kind: "ear", prompt: "יש כאן דומיננטה משנית?", sig: 3, meter: [4, 4], bpm: 76, s: "h C#5 B4 | B4 A4", a: "h E4 F#4 | G#4 E4", b: "h A2 D3 | E3 A2", options: HEAR, answer: 0, why: "אותה מנגינה, אבל הפעם הבס עבר ברה הרגיל. ii6, V, I." },
        { kind: "ear", prompt: "יש כאן דומיננטה משנית?", sig: 3, meter: [4, 4], bpm: 76, s: "h E5 E5 | F#5 E5", a: "h C#5 G4 | A4 A4", t: "h A3 C#4 | D4 C#4", b: "h A2 A2 | D3 A2", options: HEAR, answer: 1, why: "סול בקר הפך את האקורד הביתי לדומיננטה של רה." },
      ],
    },
    {
      id: "goal",
      title: "לאן זה הולך?",
      instructions: "המוזיקה נעצרת על דומיננטה משנית. מה האקורד הבא?",
      items: [
        { kind: "quiz", key: "דו מז׳ור", prompt: "סול♯ הוא הרמז.", music: { meter: [4, 4], bpm: 76, excerpt: true, s: "h E5 D5", a: "h G4 G#4", b: "h C3 E3" }, mark: [1], options: ["פה מז׳ור", "לה מינור", "סול מז׳ור"], answer: 1, why: "סול♯ עולה ללה. זה V7/vi." },
        { kind: "quiz", key: "סי♭ מז׳ור", prompt: "הבס ירד לצליל זר.", music: { sig: -2, meter: [4, 4], bpm: 76, excerpt: true, s: "h D5 D5", a: "h F4 F4+Bb4", b: "h Bb2 Ab2" }, mark: [1], options: ["מי♭ מז׳ור", "פה מז׳ור", "סול מינור"], answer: 0, why: "לה♭ ממשיך לרדת לסול, ורה עולה למי♭. זה IV6." },
      ],
    },
    {
      id: "write",
      title: "לכתוב את הבס",
      instructions: "הקולות העליונים נתונים. השלימו את הבס.",
      items: [
        { kind: "write", key: "רה מינור", prompt: "שרשרת קווינטות, כל האקורדים במצב יסוד: i, iv7, VII7, III7, VI7, iiø7, V7, i.", open: ["b"], hints: { b: [0, 1] }, sig: -1, meter: [4, 4], bpm: 76, s: "q F5 F5 E5 E5 | D5 D5 h C#5 | w D5", a: "q A4 Bb4 Bb4 A4 | A4 G4 h G4 | w F4", b: "q D3 G3 C3 F3 | Bb2 E3 h A2 | w D3", want: [{ rule: "bass", notes: "D G C F Bb E A D" }], why: "כל צליל קווינטה מתחת לקודם, או קווארטה מעליו." },
        { kind: "write", key: "סי♭ מז׳ור", prompt: "I, V65/V, V, I.", open: ["b"], sig: -2, meter: [4, 4], bpm: 76, s: "h D5 C5 | C5 Bb4", a: "h F4 Bb4 | A4 F4", t: "h D4 G4 | F4 D4", b: "h Bb2 E3 | F3 Bb2", want: [{ rule: "bass", notes: "Bb E F Bb" }], why: "מי בקר הוא הטרצה של דו7, והוא עולה חצי טון לפה." },
      ],
    },
    {
      id: "peel",
      title: "לקלף",
      instructions: "הפעם הבס יורד בחצאי טונים.",
      items: [
        { kind: "peel", key: "דו מז׳ור", prompt: "כל הצלילים העוברים של הבס.", voice: "b", find: { role: "P" }, tonic: "C", meter: [4, 4], bpm: 76, s: "q E5 E5 F5 F5 | h D5 B4 | w C5", a: "q G4 C5 C5 C5 | h B4 F4 | w E4", b: "q C3 Bb2 A2 Ab2 | h G2 G2 | w C3", deep: { s: "0 1 2 2H | 0 1 | 0", b: "0 1 1 1 | 0 1 | 0" }, roots: "0:I 1:V42/IV 1:IV6 1:iv6 | 0:V 1:V7 | 0:I", why: "סי♭, לה ולה♭ ממלאים את הדרך מדו לסול. שלושה אקורדים, תנועה אחת." },
      ],
    },
    {
      id: "skel",
      title: "מה נשאר מהשרשרת?",
      instructions: "הקשיבו, ובחרו את השלד.",
      items: [
        { kind: "skel", prompt: "הרבה חצאי טונים, מעט תחנות.", ends: "free", tonic: "F", sig: -1, meter: [4, 4], bpm: 76, s: "q A4 G4 F#4 F4 | h E4 F4", a: "q C4 C#4 C4 B3 | h Bb3 A3", b: "q F3 A2 D3 G2 | h C3 F3", deep: { s: "0 1 1 1 | 0 0", b: "0 1 1 1 | 0 0" }, roots: "0:I 1:V7/vi 1:V7/ii 1:V7/V | 0:V7 0:I", not: [{ s: "h A4 Bb4 A4", b: "h F3 Bb2 F3" }, { s: "h C5 Bb4 A4", b: "h F3 C3 F3" }], answer: 1, why: "בית, דומיננטה, בית. השרשרת רק חיברה ביניהם." },
      ],
    },
    {
      id: "grow",
      title: "להצמיח",
      instructions: "הבס כבר עובר דרך V/V. הוסיפו תנועה במנגינה.",
      items: [
        { kind: "grow", key: "סול מז׳ור", prompt: "שני שכנים וקפיצה אחת באקורד.", need: { N: 2, A: 1 }, seed: { tonic: "G", sig: 1, meter: [4, 4], bpm: 80, s: "h B4 A4 | w A4 | G4", a: "h G4 G4 | w F#4 | D4", t: "h D4 E4 | w D4 | B3", b: "h G3 C#3 | w D3 | G2", roots: "0:I 0:V65/V 0:V 0:I", ends: "free" }, why: "שימו לב שמעל V/V הקפיצות נופלות על צלילי לה7." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "בפסנתר, מתוך מהלך פשוט.",
      items: [{ kind: "open", prompt: "להאיר כל אקורד.", steps: ["נגנו I, vi, ii, V, I.", "הוסיפו לפני כל אקורד את הדומיננטה שלו.", "חפשו בס או קול עליון שזז בצעדים.", "נגנו שוב את המהלך הפשוט. שומעים אותו בתוך המורכב?"] }],
    },
  ],
};
