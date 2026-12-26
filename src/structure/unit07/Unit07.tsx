import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { Garden, Layers, Lesson, Onward, Review } from "../lesson";
import { BACH, PLANT, TWO } from "./examples";

const WHICH: Question[] = [
  { prompt: "I–V–I–vi–ii6–V–I. איזו דומיננטה סוגרת?", options: ["השנייה", "הראשונה", "שתיהן באותה מידה"], answer: "השנייה", explain: "אחריה המשפט נגמר. הראשונה רק הקיפה את הבית." },
  { prompt: "I–ii6–V–vi–ii6–V–I. מה עשה vi?", options: ["דחה את הסיום", "סיים", "החליף סולם"], answer: "דחה את הסיום", explain: "V נשארה פתוחה, ולכן ניסינו שוב." },
  { prompt: "משפט נעצר על V. איפה השלד של המנגינה?", options: ["על 2", "על 1", "על 4"], answer: "על 2", explain: "או לפעמים על 7. בכל מקרה, לא בבית." },
  { prompt: "V43 בין I ל־I6. קדנצה?", options: ["לא, אקורד עובר", "כן"], answer: "לא, אקורד עובר", explain: "אין קפיצה בבס ואין עצירה." },
  { prompt: "מה סוגר משפט חזק יותר?", options: ["V במצב יסוד", "V6", "vii°6"], answer: "V במצב יסוד", explain: "הבס קופץ מ־5 ל־1, והמנגינה יורדת ל־1." },
];

const SIZE: Question[] = [
  { prompt: "איך אפשר לדעת שקדנצה היא קטנה?", options: ["המשפט ממשיך אחריה כאילו לא נגמר", "היא חלשה", "אין בה V"], answer: "המשפט ממשיך אחריה כאילו לא נגמר", explain: "הגודל נקבע לפי מה שבא אחר כך." },
  { prompt: "מה I64 לפני V?", options: ["חלק מהדומיננטה", "חזרה הביתה", "אקורד עצמאי"], answer: "חלק מהדומיננטה", explain: "הבס כבר על 5. שני הקולות שמעליו עוד רגע ירדו." },
  { prompt: "IV או ii6 לפני V. מה הם עושים?", options: ["מכינים את הדומיננטה", "סוגרים", "מחליפים אותה"], answer: "מכינים את הדומיננטה", explain: "הבס שלהם צעד אחד מתחת ל־5." },
  { prompt: "קדנצה מפתיעה, V–vi. מה נשאר פתוח?", options: ["השלד", "כלום"], answer: "השלד", explain: "הבס לא הגיע הביתה." },
  { prompt: "אותה קדנצה יכולה להיות קטנה במשפט אחד וגדולה באחר?", options: ["כן", "לא"], answer: "כן", explain: "אותם אקורדים, תפקיד אחר. בדיוק כמו ביחידה הראשונה." },
];

export const Unit07 = () => (
  <Lesson num={7} title="קדנצה בתוך הבית" lede="לא כל V שהולכת ל־I סוגרת משהו. לפעמים זה רק סיבוב קצר ליד הדלת.">
    <Section id="two" num="7.1" title="איזו דומיננטה היא הדומיננטה">
      <p>
        במשפט אחד יכולות להיות כמה דומיננטות. אחת מהן, ה<Term he="דומיננטה של השלד" en="structural dominant" def="הדומיננטה שהמשפט כולו מכוון אליה, ושאחריה הוא נסגר." />, נושאת את 2 ומובילה אותו הביתה. האחרות עוברות, מקשטות או מבטיחות.
      </p>
      <Layers title="שלושה משפטים" items={TWO} />
    </Section>

    <Section id="bach" num="7.2" title="משפט שהוא שאלה">
      <Layers title="אחת עשרה פעימות של באך" items={BACH} />
      <Callout label="לנסות">
        <p style={{ margin: 0 }}>עצרו אחרי האקורד האחרון, ושירו את הצליל שחסר. כנראה שרתם מי. השלד ביקש אותו.</p>
      </Callout>
    </Section>

    <Section id="size" num="7.3" title="כמה גדולה הקדנצה">
      <Review
        items={[
          ["מצב יסוד", "V ו־I עם השורש בבס סוגרים הכי חזק."],
          ["2 אל 1", "המנגינה יורדת הביתה יחד עם הבס."],
          ["הכנה", "ii6 או IV לפני V אומרים: עכשיו ברצינות."],
          ["מה אחרי", "אם המשפט ממשיך, הקדנצה הייתה קטנה."],
        ]}
      />
    </Section>

    <Section id="grow" num="7.4" title="פסיק ונקודה">
      <Garden title="שתי קדנצות" items={PLANT} />
    </Section>

    <Section id="drills" num="7.5" title="תרגול מהיר">
      <RichDrill title="איזו מהן סוגרת" list={WHICH} />
      <RichDrill title="קטנה או גדולה" list={SIZE} />
    </Section>

    <Onward unitId="07" blurb="לשמוע מה נסגר, לכתוב בס עם שתי קדנצות, ולמצוא את הדומיננטה של השלד.">
      <b>הבא בתור - יחידה 8: דומיננטות בדרך.</b> גם לאקורדים אחרים יש דומיננטות משלהם.
    </Onward>
  </Lesson>
);
