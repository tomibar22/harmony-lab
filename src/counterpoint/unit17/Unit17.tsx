import type { Question } from "../../components/Drill";
import { Callout, Deg, Section } from "../../components/ui";
import { Examples, Layers } from "../lesson";
import { RichDrill } from "../drill";
import { CpNextUnit, CpWorkbookCta } from "../links";
import { Plan } from "../Plan";
import { AGAIN, PLANS, SEAMS, TWICE } from "./examples";

const GOALS: Question[] = [
  { prompt: "כורל במינור. מה היעד הנפוץ ביותר לפרזה אמצעית, חוץ מ־{5}?", options: ["{3}", "{2}", "{7}"], answer: "{3}", explain: "זה המז׳ור המקביל." },
  { prompt: "פרזה נעצרת על סול בדו מז׳ור, בלי פה♯ לפניה. איזו עצירה זאת?", options: ["חצי קדנצה", "קדנצה בסול מז׳ור", "הטעיה"], answer: "חצי קדנצה", explain: "בלי פה♯ סול הוא עדיין רק הדומיננטה." },
  { prompt: "פרזה נעצרת על סול בדו מז׳ור, אחרי רה–פה♯–לה. איך זה נשמע?", options: ["כמו הגעה", "כמו שאלה", "כמו טעות"], answer: "כמו הגעה", explain: "סול קיבל דומיננטה משלו." },
  { prompt: "הסופרן מסיים פרזה על {3} מעל {1}. עד כמה זה סוף?", options: ["סוף חלש", "סוף מוחלט", "בכלל לא סוף"], answer: "סוף חלש", explain: "הבס בבית, אבל המלודיה עוד לא ירדה עד {1}." },
  { prompt: "איזו פרזה תהיה בדרך כלל הכי רחוקה מהטוניקה?", options: ["השלישית מתוך ארבע", "הראשונה", "האחרונה"], answer: "השלישית מתוך ארבע", explain: "יוצאים לאט, וחוזרים בפרזה האחרונה." },
];
const SEAM: Question[] = [
  { prompt: "פרמטה מעל אקורד {5}, והפרזה הבאה מתחילה ב־{5}. מה קורה?", options: ["האקורד נמשך", "ההרמוניה התחילה מחדש", "זאת טעות"], answer: "האקורד נמשך", explain: "הנשימה לא קוטעת את ההרמוניה." },
  { prompt: "פרזה נעצרת על דומיננטה משנית. איך תתחיל הבאה?", options: ["באקורד שאליו היא מובילה", "בטוניקה", "בכל אקורד"], answer: "באקורד שאליו היא מובילה", explain: "הצליל המוביל שלה מחכה לפתרון." },
  { prompt: "אותה מלודיה מופיעה פעמיים ברצף. מה כדאי לשנות?", options: ["את הבס והסיום", "את המלודיה", "כלום"], answer: "את הבס והסיום", explain: "כך יש סיבה לשמוע אותה שוב." },
  { prompt: "המלודיה נעצרת על {2} ואז מתחילה שוב מ־{3}. מה חסר?", options: ["הירידה אל {1}", "קפיצה", "קדמה"], answer: "הירידה אל {1}", explain: "הפרזה הבאה תשלים אותה." },
];

export function Unit17() {
  return (
    <div>
      <div className="lesson-hero">
        <div className="unit-label">קונטרפונקט · יחידה 17</div>
        <h1>הכורל השלם</h1>
        <p className="lede">כל פרזה הולכת לאנשהו. כשמחברים את היעדים מקבלים את המהלך הגדול.</p>
      </div>

      <Section id="plan" num="17.1" title="המפה">
        <p>כל נקודה היא סוף של פרזה, והמספר הוא דרגת הבס שעליה היא נעצרת. הקישו על נקודה כדי לראות ולשמוע איך מגיעים אליה.</p>
        <Plan title="שלושה כורלים, שלוש מפות" items={PLANS} />
      </Section>

      <Section id="seam" num="17.2" title="פרמטה היא נשימה">
        <p>הפרמטה מסמנת סוף של שורה בשיר. לפעמים היא גם סוף של מהלך, ולפעמים ההרמוניה ממשיכה מעבר לה.</p>
        <Examples title="מה עובר מעל התפר" items={SEAMS} />
      </Section>

      <Section id="again" num="17.3" title="לעצור ולהתחיל מחדש">
        <p>
          פרזה יכולה להיעצר על <Deg n="2" /> מעל <Deg n="5" />, ממש לפני הסוף. הבאה חוזרת להתחלה, וגומרת את מה שנשאר פתוח.
        </p>
        <Layers title="שתי פרזות, ירידה אחת" items={AGAIN} />
      </Section>

      <Section id="twice" num="17.4" title="אותה מלודיה, פעמיים">
        <p>בהרבה כורלים שתי הפרזות הראשונות חוזרות. החזרה היא הזדמנות להרמן אחרת.</p>
        <Examples title="הסופרן לא משתנה" items={TWICE} />
      </Section>

      <Section id="order" num="17.5" title="סדר העבודה">
        <p>
          שרים את המלודיה ומחליטים איפה כל פרזה נעצרת. כותבים בבס רק את הקדנצות. בודקים שהיעדים עצמם הם מהלך הגיוני. אחר כך ממלאים
          את הבס בין קדנצה לקדנצה, ובסוף את האלט והטנור.
        </p>
        <Callout label="איך בודקים">
          <p style={{ margin: 0 }}>נגנו רק את האקורדים שמתחת לפרמטות. אם הם נשמעים כמו פרזה אחת איטית, התוכנית טובה.</p>
        </Callout>
      </Section>

      <Section id="review" num="17.6" title="נקודות לחזרה">
        <div className="review-grid">
          <div className="review-chip"><b>יעד</b>הצליל בבס שעליו הפרזה נעצרת.</div>
          <div className="review-chip"><b>משקל</b>יעד עם דומיננטה משלו חזק יותר.</div>
          <div className="review-chip"><b>במינור</b>לעתים קרובות עוברים במז׳ור המקביל.</div>
          <div className="review-chip"><b>פרמטה</b>נשימה. לא תמיד סוף.</div>
          <div className="review-chip"><b>התחלה מחדש</b>נעצרים על <Deg n="2" />, ומשלימים בפרזה הבאה.</div>
          <div className="review-chip"><b>חזרה</b>אותה מלודיה, בס אחר.</div>
        </div>
      </Section>

      <Section id="drills" num="17.7" title="תרגול מהיר">
        <RichDrill title="יעדים" list={GOALS} />
        <RichDrill title="בין פרזה לפרזה" list={SEAM} />
      </Section>

      <CpWorkbookCta unitId="17" blurb="מזהים יעדים, מחברים פרזות, מהרמנים אותה מלודיה פעמיים, ובסוף כותבים בס לכורל שלם." />

      <CpNextUnit current={17}>
        <b>הבא בתור - יחידה 18: מינים משולבים.</b> שני קולות זזים יחד מעל קאנטוס.
      </CpNextUnit>
    </div>
  );
}
