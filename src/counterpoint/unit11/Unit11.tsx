import type { Question } from "../../components/Drill";
import { Callout, Deg, Section } from "../../components/ui";
import { RichDrill } from "../drill";
import { Examples, WhatFits } from "../lesson";
import { CpNextUnit, CpWorkbookCta } from "../links";
import { BOTH, ENDINGS, FITS, MAIN, STEPS } from "./examples";

const CHECK: Question[] = [
  { prompt: "קישוט מתאים לקאנטוס. מה עוד בודקים?", options: ["את הקול השלישי", "כלום", "רק את הסיום"], answer: "את הקול השלישי", explain: "קפיצה לקונסוננס בשני קולות יכולה להיות קפיצה לדיסוננס בשלושה." },
  { prompt: "דו נקשר מעל פה ורה, ונפתר לסי. איזה רבע שני מתאים?", options: ["לה", "סול", "מי"], answer: "לה", explain: "לה הוא טרצה מעל פה וקווינטה מעל רה. סול ומי מתנגשים עם אחד מהם." },
  { prompt: "דו נקשר מעל מי וסול, ונפתר לסי. לקפוץ ללה ברבע השני?", options: ["כן", "לא"], answer: "לא", explain: "לה מתנגש עם סול. אפשר להגיע אליו בשמיניות, בצעד." },
  { prompt: "הקו הפורח באמצע, והוא קופץ אל מעל הסופרן. מה הבעיה?", options: ["הקולות מצטלבים", "חסר שיא", "אין בעיה"], answer: "הקולות מצטלבים", explain: "האוזן כבר לא יודעת מי מהם מי." },
  { prompt: "דו נקשר מעל בס רה, ובאמצע יש סי. מה הבעיה?", options: ["הפתרון כבר נשמע", "סי מתנגש עם רה", "אין בעיה"], answer: "הפתרון כבר נשמע", explain: "דו צריך לרדת לסי, וסי כבר שם." },
  { prompt: "בס דו, באמצע סול. הקו הפורח: מי–רה–דו ברבעים. מה תפקיד רה?", options: ["עובר", "שכן", "השהיה"], answer: "עובר", explain: "הוא מתנגש עם דו, ונכנס ויוצא בצעד." },
];
const WORK: Question[] = [
  { prompt: "מה כותבים קודם?", options: ["השהיות פשוטות", "שמיניות", "את הרבעים"], answer: "השהיות פשוטות", explain: "הקישוטים באים אחרי שהאקורדים ברורים." },
  { prompt: "שני הקולות השקטים בדצימות לאורך כל התרגיל.", options: ["עדיף לשנות", "אין בעיה"], answer: "עדיף לשנות", explain: "כשמתרכזים בקו הפורח קל לשכוח אותם. עד שלוש ברצף." },
  { prompt: "איפה הקו הפורח צריך להיזהר מקפיצות יותר מכול?", options: ["באמצע", "למעלה", "בבס"], answer: "באמצע", explain: "יש לו מעט מקום, וקפיצה תצליב קול אחר." },
  { prompt: "הקו הפורח בבס. על מה הוא משפיע יותר מכול?", options: ["על האקורד", "על השיא", "על הסיום בלבד"], answer: "על האקורד", explain: "כשהבס זז, כל המרווחים מעליו משתנים." },
  { prompt: "הקו הפורח נעצר על תו שלם באמצע התרגיל. מה חסר?", options: ["תנועה", "קונסוננס", "קפיצה"], answer: "תנועה", explain: "שני הקולות האחרים שקטים, ואין מי שימשיך." },
  { prompt: "כמה שיאים יש לקו הפורח?", options: ["אחד", "שניים", "אחד בכל תיבה"], answer: "אחד", explain: "כמו בקו הראשון שכתבתם." },
];

export function Unit11() {
  return (
    <div>
      <div className="lesson-hero">
        <div className="unit-label">קונטרפונקט · יחידה 11</div>
        <h1>סוג חמישי בשלושה קולות</h1>
        <p className="lede">קו פורח אחד, ושני קולות שקטים. אין כללים חדשים, רק עוד קול אחד לבדוק מולו.</p>
      </div>

      <Section id="where" num="11.1" title="מי פורח">
        <p>הקו הפורח יכול להיות בכל אחד מהקולות. למעלה הוא המלודיה, באמצע הוא ממלא, ובבס הוא מזיז את ההרמוניה.</p>
        <Examples title="שלושה מקומות" items={MAIN} roll />
      </Section>

      <Section id="both" num="11.2" title="בודקים מול שניהם">
        <p>קישוט שמתאים לקול אחד יכול להתנגש עם השני. זאת הטעות הנפוצה ביותר כאן.</p>
        <Examples title="אותו קישוט, בלי בס ועם בס" items={BOTH} />
      </Section>

      <Section id="steps" num="11.3" title="קודם שלד, אחר כך קישוט">
        <p>כותבים את ההשהיות בחצאים, מוסיפים את הקול השלישי, ורק אז מקשטים. עוברים בין השלבים ומקשיבים מה נשאר זהה.</p>
        <Examples title="שלושה שלבים" items={STEPS} />
      </Section>

      <Section id="balance" num="11.4" title="שני הקולות השקטים">
        <p>
          גם הם קווים. שיזוזו לפעמים בכיוונים מנוגדים, ולא יותר משלוש טרצות או סקסטות ברצף. כשהקו הפורח עמוס, הם נעים בצעדים או
          נשארים במקום.
        </p>
        <Callout label="לשמוע">
          <p style={{ margin: 0 }}>נגנו רק את שני הקולות השקטים. אם הם נשמעים טוב לבד, קל לכתוב מעליהם.</p>
        </Callout>
      </Section>

      <Section id="ends" num="11.5" title="הסיום">
        <p>
          ההשהיה אל <Deg n="7" /> נמצאת בקו הפורח, ועכשיו היא גם מעוטרת.
        </p>
        <Examples title="שלושה סיומים" items={ENDINGS} />
      </Section>

      <Section id="try" num="11.6" title="נסו בעצמכם">
        <p>שני הקולות השקטים קובעים אילו צלילים מתאימים לקו, וגם להפך.</p>
        <WhatFits title="צליל אחד חסר" items={FITS} />
      </Section>

      <Section id="how" num="11.7" title="סדר עבודה">
        <ol>
          <li>קוראים את שני הקולות השקטים כאקורדים.</li>
          <li>כותבים סיום עם השהיה.</li>
          <li>מוסיפים עוד השהיות בחצאים, ומשאירים ביניהן מקום לרבעים.</li>
          <li>ממלאים ברבעים לעבר שיא אחד.</li>
          <li>מקשטים חלק מהפתרונות, ובודקים כל צליל מול שני הקולות.</li>
        </ol>
      </Section>

      <Section id="review" num="11.8" title="נקודות לחזרה">
        <div className="review-grid">
          <div className="review-chip"><b>כל צליל</b>נבדק מול שני הקולות.</div>
          <div className="review-chip"><b>שלד</b>השהיות פשוטות לפני קישוטים.</div>
          <div className="review-chip"><b>באמצע</b>צעדים וקפיצות קטנות.</div>
          <div className="review-chip"><b>בבס</b>הוא קובע את האקורד.</div>
          <div className="review-chip"><b>השקטים</b>גם הם קווים.</div>
          <div className="review-chip"><b>סיום</b>השהיה מעוטרת אל <Deg n="7" />.</div>
        </div>
      </Section>

      <Section id="drills" num="11.9" title="תרגול מהיר">
        <RichDrill title="בודקים קישוט" list={CHECK} />
        <RichDrill title="דרך העבודה" list={WORK} />
      </Section>

      <CpWorkbookCta unitId="11" blurb="מזהים מי פורח, מוסיפים קול שקט, מקשטים השהיות, מוצאים שגיאות, וכותבים קו פורח בכל אחד מהקולות." />

      <CpNextUnit current={11}>
        <b>הבא בתור - יחידה 12: הסוגים בתוך יצירה.</b> איפה כל מה שלמדנו מסתתר במוזיקה אמיתית.
      </CpNextUnit>
    </div>
  );
}
