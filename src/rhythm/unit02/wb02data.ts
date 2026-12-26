import type { RhWorkbook } from "../workbook/tasks";

const CAUSE = ["עוצמה", "גובה", "אורך", "הרמוניה"];

export const RH02: RhWorkbook = {
  unit: 2,
  title: "מה הופך צליל לחזק",
  lede: "לשמוע מאיפה באה ״אחת״, ואז להחליט עליה בעצמכם.",
  exercises: [
    {
      id: "cause",
      title: "מה יצר את המבטא?",
      instructions: "הקשיבו קודם בלי להסתכל. מה גרם לרגל שלכם לבחור?",
      items: [
        { kind: "ear", prompt: "מה מסמן כאן את הפעמה החזקה?", s: "e E4 E4 B4 E4 E4 B4 E4 E4 B4 E4 E4 B4 E4", bpm: 104, options: CAUSE, answer: 1, why: "הצליל הגבוה חוזר כל שלוש שמיניות, באותה עוצמה בדיוק." },
        { kind: "ear", prompt: "מה מסמן כאן את הפעמה החזקה?", s: "e A4 A4 q A4 e A4 A4 q A4 e A4 A4 q A4 e A4 A4 q A4", bpm: 104, options: CAUSE, answer: 2, why: "שני קצרים וארוך. הארוך נשמע כמו היעד של הקצרים." },
        { kind: "ear", prompt: "מה מסמן כאן את הפעמה החזקה?", s: "e D5 D5 D5 D5 D5 D5 D5 D5 D5 D5 D5 D5", b: "q. D3+A3 G2+B2 A2+E3 D3+F#3", bpm: 104, options: CAUSE, answer: 3, why: "האקורד מתחלף כל שלוש, והזרם העליון לא השתנה כלל." },
        { kind: "ear", prompt: "מה מסמן כאן את הפעמה החזקה?", s: "e F4 F4 F4 F4 F4 F4 F4 F4 F4 F4 F4 F4 F4 F4 F4 F4", accents: [0, 4, 8, 12], bpm: 104, options: CAUSE, answer: 0, why: "רק עוצמה, כל ארבע שמיניות." },
      ],
    },
    {
      id: "count",
      title: "איפה אחת?",
      instructions: "הקישו על הצלילים שנופלים על תחילת כל קבוצה, לפי הרמזים שבמוזיקה.",
      items: [
        { kind: "tap", prompt: "הדמות חוזרת בלי שום הדגשה. הקישו על *תחילת כל חזרה*.", s: "e C5 A4 F4 C5 A4 F4 C5 A4 F4 C5 A4 F4", find: { cols: [0, 3, 6, 9] }, bpm: 108, why: "דמות של שלושה צלילים, ולכן קבוצות של שלוש." },
        { kind: "tap", prompt: "כאן הבס מחליט. הקישו על *תחילת כל קבוצה*.", s: "e E4 G4 E4 G4 E4 G4 E4 G4 E4 G4 E4 G4 E4 G4 E4 G4", b: "h C3 F2 G2 C3", find: { cols: [0, 4, 8, 12] }, bpm: 100, why: "למעלה זוגות, והבס מקבץ אותם לארבע." },
        { kind: "tap", prompt: "אף צליל לא מודגש. לפי *האורך*, איפה תחילת כל קבוצה?", s: "q B4 e G4 q B4 e G4 q B4 e G4 q B4 e G4", find: { cols: [0, 2, 4, 6] }, bpm: 96, why: "ארוך־קצר, ארוך־קצר. הנדנדה של 6/8." },
      ],
    },
    {
      id: "bass",
      title: "להחליט על המשקל",
      instructions: "יד ימין מנגנת זרם שווה. הניחו את יד שמאל, והיא תחליט איך שומעים אותו.",
      items: [
        { kind: "build", prompt: "שתים־עשרה שמיניות. הניחו בס שיגרום להן להישמע *בקבוצות של שלוש*.", play: ["xxxxxx xxxxxx", "x..x.. x..x.."], hand: 1, bar: 2, unit: "q.", bpm: 50, pulse: false, start: "...... ......", want: [{ rule: "every", n: 3 }, { rule: "hit", cells: [0] }], why: "ארבע קבוצות של שלוש. הזרם העליון לא השתנה." },
        { kind: "build", prompt: "אותו זרם בדיוק. עכשיו *קבוצות של ארבע*.", play: ["xxxxxx xxxxxx", "x...x. ..x..."], hand: 1, bar: 2, unit: "q.", bpm: 50, pulse: false, start: "...... ......", want: [{ rule: "every", n: 4 }, { rule: "hit", cells: [0] }], why: "שלוש קבוצות של ארבע. היד השמאלית החליטה לבדה." },
        { kind: "build", prompt: "הבס נכנס *בכל פעם שהימין מתחילה את הדמות מחדש*. הדמות היא: הקשה, הקשה, שקט.", play: ["xx.xx. xx.xx.", "x..x.. x..x.."], hand: 1, bar: 2, unit: "q.", bpm: 50, pulse: false, start: "...... ......", want: [{ rule: "every", n: 3 }, { rule: "hit", cells: [0] }], why: "הבס והדגם מסכימים, ולכן המשקל ברור מיד." },
      ],
    },
    {
      id: "words",
      title: "איזו מילה?",
      instructions: "אמרו את המילים בקול עם ההטעמה הנכונה, ובחרו את זו שמתאימה לקצב.",
      items: [
        { kind: "ask", prompt: "איזו מילה מתאימה לקצב? ההקשה הגדולה היא ההברה המוטעמת.", beat: { play: "Xx .. Xx ..", bpm: 84 }, options: ["ילד", "גדול", "מחברת"], answer: 0, why: "*יֶ*־לד. שתי הברות, והראשונה חזקה." },
        { kind: "ask", prompt: "איזו מילה מתאימה לקצב?", beat: { play: ".x Xx .x Xx", bpm: 84 }, options: ["מחברת", "שולחן", "אהבה"], answer: 0, why: "מח־*בֶּ*־רת: קדמה, חזקה, ועוד הברה אחרי הפעמה." },
        { kind: "ask", prompt: "איזו מילה מתאימה לקצב?", beat: { play: "x.x. X... x.x. X...", bpm: 92 }, options: ["ירושלים", "אהבה", "בית"], answer: 1, why: "א־ה־*בה*. שתי הברות קלות ואחת כבדה." },
      ],
    },
    {
      id: "spot",
      title: "מבטא וסינקופה",
      instructions: "מבטא על הפעמה מחזק את המשקל. מבטא בין הפעמות מותח אותו.",
      items: [
        { kind: "spot", prompt: "הקישו על *כל המבטאים*.", play: "Xxxx xxXx xxxx Xxxx", find: { accents: true }, why: "שניים על פעמות, ואחד באמצע פעמה." },
        { kind: "spot", prompt: "הקישו רק על המבטאים *שלא נופלים על פעמה*.", play: "XxxX xxXx xXxx Xxxx", find: { cells: [3, 6, 9] }, why: "אלה הסינקופות. הם נשמעים חזקים דווקא כי הפעמה ידועה." },
        { kind: "slip", prompt: "המבטאים אמורים לחזק את הפעמות. אחד מהם ברח.", play: "Xxxx Xxxx xXxx Xxxx", want: [{ rule: "accents", cells: [0, 4, 8, 12] }], plant: "accents", fix: "Xxxx Xxxx Xxxx Xxxx", why: "המבטא השלישי איחר בשש־עשרית." },
        { kind: "slip", prompt: "כאן המבטאים אמורים לבוא *כל שלוש*, מעל פעמה של ארבע.", play: "XxxX xxXx xXxx Xxxx", want: [{ rule: "accents", cells: [0, 3, 6, 9, 12] }], plant: null, why: "הכול במקום. כל שלוש שש־עשריות, והפעמה ממשיכה מתחת." },
      ],
    },
    {
      id: "drum",
      title: "לומר ולהקיש",
      instructions: "אמרו את המילים בקול בזמן הנגינה. הקול יחזיק את הקצב כשהליווי ישתוק.",
      items: [
        { kind: "drum", prompt: "״ש־*לום*, ש־*לום*״. ההברה החזקה על הפעמה.", play: ".x x. .x x.", bpm: 88, session: { bars: 6, lead: 2, silent: [3, 5] }, why: "הקדמה נכנסה לפני הפעמה, ולא דחפה אותה." },
        { kind: "drum", prompt: "״*בּוֹ*־קר, תר־נ־*גול*״. שתי מילים, שתי הטעמות שונות.", play: "xx .. x.x. x...", bpm: 84, session: { bars: 6, lead: 2, silent: [3, 5] }, why: "מילה אחת מתחילה על הפעמה, והשנייה מגיעה אליה." },
      ],
    },
    {
      id: "open",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "השם שלכם כקצב.", steps: ["אמרו את השם המלא שלכם לאט, וסמנו את ההברות החזקות.", "כתבו אותו כהקשות, כך שההברות החזקות נופלות על פעמות.", "הוסיפו שם של מישהו אחר, וחברו את שני השמות לתיבה אחת.", "עכשיו נגנו את הקצב בלי לומר כלום. האם מישהו מזהה?"] },
      ],
    },
  ],
};
