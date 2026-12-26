import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { Layers, Lesson, Onward, Review } from "../lesson";
import { APPLIED, CHAINS, HAYDN } from "./examples";

const GOAL: Question[] = [
  { prompt: "בדו מז'ור, לאן מוביל לה7?", options: ["ii", "V", "vi"], answer: "ii", explain: "לה הוא הדומיננטה של רה." },
  { prompt: "בסול מז'ור, לאן מוביל לה7?", options: ["V", "ii", "IV"], answer: "V", explain: "לה הוא הדומיננטה של רה, ורה הוא V." },
  { prompt: "בפה מז'ור, לאן מוביל פה7?", options: ["IV", "V", "vi"], answer: "IV", explain: "פה הוא הדומיננטה של סי♭." },
  { prompt: "בדו מז'ור הופיע פתאום פה♯. מה כנראה היעד?", options: ["סול", "פה", "מי"], answer: "סול", explain: "פה♯ הוא הצליל המוביל של סול." },
  { prompt: "בדו מז'ור הופיע פתאום סול♯. מה כנראה היעד?", options: ["לה", "סול", "רה"], answer: "לה", explain: "סול♯ הוא הצליל המוביל של לה." },
];

const DEEP: Question[] = [
  { prompt: "V/V–V–I. כמה מהם בשלד?", options: ["שניים", "שלושה", "אחד"], answer: "שניים", explain: "V ו־I. הדומיננטה המשנית רק הובילה אליהם." },
  { prompt: "בשרשרת קווינטות, מה עושה הבס בפעמות החזקות?", options: ["יורד בצעדים", "עומד", "עולה בצעדים"], answer: "יורד בצעדים", explain: "כל שתי קווינטות יחד הן צעד אחד למטה." },
  { prompt: "שרשרת באורך שמונה אקורדים. מה מחזיק אותה?", options: ["ההתחלה והסוף", "כל אקורד באותה מידה"], answer: "ההתחלה והסוף", explain: "מה שבאמצע הוא דרך." },
  { prompt: "דומיננטה משנית מחליפה סולם?", options: ["לא, רק מאירה אקורד אחד", "כן"], answer: "לא, רק מאירה אקורד אחד", explain: "בשביל סולם חדש צריך להישאר שם." },
  { prompt: "מה הסימן הבולט של דומיננטה משנית?", options: ["צליל מוביל זר", "בס נמוך", "עצירה"], answer: "צליל מוביל זר", explain: "צליל שהוגבה, ועולה חצי טון ליעד." },
];

export const Unit08 = () => (
  <Lesson num={8} title="דומיננטות בדרך" lede="כל אקורד יכול לקבל דומיננטה משלו. היא מאירה אותו לרגע, והדרך הגדולה לא משתנה.">
    <Section id="applied" num="8.1" title="דומיננטה לאורח">
      <p>
        <Term he="דומיננטה משנית" en="applied dominant" def="דומיננטה של אקורד שאינו הטוניקה. נכתבת עם קו נטוי: V/V היא הדומיננטה של V." /> היא אקורד עובר עם כוח משיכה. הצליל המוביל שלה הופך צעד רגיל לצעד שחייבים לעשות.
      </p>
      <Layers title="שלושה יעדים" items={APPLIED} />
    </Section>

    <Section id="chains" num="8.2" title="שרשראות">
      <p>דומיננטה מובילה לאקורד, והוא עצמו מוביל הלאה. כך נוצרת <Term he="שרשרת קווינטות" en="circle of fifths progression" def="סדרת אקורדים שכל אחד מהם נמצא קווינטה מתחת לקודם." />. היא נשמעת כמו הרבה הרמוניה, אבל היא תנועה אחת.</p>
      <Layers title="קווינטה אחרי קווינטה" items={CHAINS} />
      <Callout label="לנגן">
        <p style={{ margin: 0 }}>נגנו רק את הפעמה הראשונה והשלישית בכל תיבה של השרשרת בסולם. תשמעו סולם יורד פשוט.</p>
      </Callout>
    </Section>

    <Section id="haydn" num="8.3" title="היידן מאיר את V">
      <Layers title="משפט מההימנון" items={HAYDN} />
    </Section>

    <Section id="sum" num="8.4" title="במבט אחד">
      <Review
        items={[
          ["צליל זר", "כמעט תמיד הצליל המוביל של האקורד הבא."],
          ["V/V", "מחזקת את הדומיננטה של השלד."],
          ["V7/IV", "הופכת את הבית למקום שעוזבים."],
          ["שרשרת", "הרבה אקורדים, קו יורד אחד."],
        ]}
      />
    </Section>

    <Section id="drills" num="8.5" title="תרגול מהיר">
      <RichDrill title="לאן היא מובילה" list={GOAL} />
      <RichDrill title="מה נשאר בשלד" list={DEEP} />
    </Section>

    <Onward unitId="08" blurb="לזהות דומיננטה שאולה, לכתוב שרשרת קווינטות, ולקלף בס כרומטי.">
      <b>הבא בתור - יחידה 9: טונליות אחת.</b> ומה אם נשארים אצל האורח קצת יותר זמן?
    </Onward>
  </Lesson>
);
