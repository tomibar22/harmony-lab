import type { Question } from "../../components/Drill";
import { Callout, Deg, Section, Term } from "../../components/ui";
import { RichDrill } from "../drill";
import { Examples, WhatFits } from "../lesson";
import { CpNextUnit, CpWorkbookCta } from "../links";
import { ENDINGS, FITS, GROW, LEAPS, MAIN, PATTERNS, PERFECTS, STEPS } from "./examples";

const NAME: Question[] = [
  { prompt: "דו, רה, סי, דו.", options: ["שכן כפול", "קמביאטה", "עובר"], answer: "שכן כפול", explain: "שני השכנים של דו, וחזרה אליו." },
  { prompt: "דו, סי, סול, לה, ואז סי.", options: ["שכן כפול", "קמביאטה", "אקורד מפורק"], answer: "קמביאטה", explain: "צעד, קפיצת טרצה לאותו כיוון, ושני צעדים חזרה." },
  { prompt: "סול, לה, סול.", options: ["שכן", "עובר", "קמביאטה"], answer: "שכן", explain: "צעד הצידה וחזרה לאותו צליל." },
  { prompt: "מי, רה, דו.", options: ["שכן", "עובר", "שכן כפול"], answer: "עובר", explain: "שני צעדים לאותו כיוון." },
  { prompt: "פה, סול, מי, פה.", options: ["קמביאטה", "שכן כפול", "עובר"], answer: "שכן כפול", explain: "השכן העליון, השכן התחתון, וחזרה לפה." },
  { prompt: "דו, מי, סול.", options: ["אקורד מפורק", "קמביאטה", "עובר"], answer: "אקורד מפורק", explain: "שתי קפיצות בתוך אותו אקורד." },
];
const DISS: Question[] = [
  { prompt: "שכן דיסוננטי על הרבע השני.", options: ["מותר", "אסור"], answer: "מותר", explain: "במין השלישי כן: הוא קצר וחוזר מיד." },
  { prompt: "דיסוננס על הרבע הראשון, באמצע סולם.", options: ["מותר", "אסור"], answer: "אסור", explain: "הרבע הראשון תמיד קונסוננטי." },
  { prompt: "קפיצת טרצה מדיסוננס, ואחריה שני צעדים חזרה.", options: ["מותר", "אסור"], answer: "מותר", explain: "זו הקמביאטה, אם הצעד אל הדיסוננס היה לאותו כיוון של הקפיצה." },
  { prompt: "קפיצת קוורטה אל דיסוננס, ויציאה בצעד.", options: ["מותר", "אסור"], answer: "אסור", explain: "אל דיסוננס נכנסים בצעד." },
  { prompt: "דיסוננס על הרבע השלישי, באמצע סולם עולה.", options: ["מותר", "אסור"], answer: "מותר", explain: "רק הרבע הראשון חייב להיות קונסוננטי." },
  { prompt: "שני צלילים עוברים באותה תיבה, על הרבע השני והרביעי.", options: ["מותר", "אסור"], answer: "מותר", explain: "כך נראה סולם שיורד או עולה בלי הפסקה." },
];
const PERF_Q: Question[] = [
  { prompt: "קווינטה על הרבע הרביעי, וקווינטה על הפעמה החזקה שאחריו.", options: ["מותר", "אסור"], answer: "אסור", explain: "הן צמודות." },
  { prompt: "אוקטבה על הרבע השלישי, ואוקטבה על הפעמה החזקה שאחריו.", options: ["מותר", "אסור"], answer: "אסור", explain: "תו אחד לא מספיק כדי להפריד." },
  { prompt: "קווינטות על שתי פעמות חזקות, פעם אחת.", options: ["מותר", "אסור"], answer: "מותר", explain: "שלושה תווים מפרידים ביניהן. שלוש פעמים ברצף כבר יותר מדי." },
  { prompt: "פרימה על הרבע השלישי.", options: ["מותר", "אסור"], answer: "מותר", explain: "בכל מקום חוץ מהפעמה החזקה." },
  { prompt: "אוקטבה על הרבע השני, ואוקטבה על הפעמה החזקה שאחריו.", options: ["מותר", "אסור"], answer: "מותר", explain: "שני תווים מפרידים ביניהן." },
  { prompt: "קווינטות על שלוש פעמות חזקות רצופות.", options: ["מותר", "אסור"], answer: "אסור", explain: "פעם אחת עוברת. ברצף האוזן כבר מחברת ביניהן." },
];

export function Unit06() {
  return (
    <div>
      <div className="lesson-hero">
        <div className="unit-label">קונטרפונקט · יחידה 6</div>
        <h1>מין שלישי בשני קולות</h1>
        <p className="lede">ארבעה רבעים מול כל תו של הקאנטוס. הקו מתחיל לזרום, ומקבל קישוטים חדשים.</p>
      </div>

      <Section id="four" num="6.1" title="ארבעה מול אחד">
        <p>
          ב<Term he="מין שלישי" en="Third species" def="קול שנע ברבעים, ארבעה תווים מול כל תו שלם של הקאנטוס." /> הרבע הראשון של כל תיבה
          קונסוננטי. שלושת האחרים יכולים להיות דיסוננטיים, אם יש להם הסבר. רוב התנועה בצעדים, והקפיצות מעטות ובולטות.
        </p>
        <Examples title="הקול הזז מעל הקאנטוס ומתחתיו" items={MAIN} roll />
      </Section>

      <Section id="steps" num="6.2" title="עוברים ושכנים">
        <p>
          הצליל העובר מוכר מהמין השני. חדש כאן: <Term he="שכן" en="Neighbour tone" def="תו שיוצא בצעד מצליל וחוזר מיד לאותו צליל." /> יכול להיות
          דיסוננטי. בשני המקרים נכנסים ויוצאים בצעד.
        </p>
        <Examples title="ארבעה מצבים" items={STEPS} />
      </Section>

      <Section id="patterns" num="6.3" title="שתי תבניות">
        <p>
          בשתי תבניות קבועות מותר לקפוץ מדיסוננס, כי הקו חוזר מיד ומתקן. אלה <Term he="שכן כפול" en="Double neighbour" def="שני השכנים של צליל בזה אחר זה, וחזרה אליו." />{" "}
          ו<Term he="קמביאטה" en="Cambiata" def="צעד אל דיסוננס, קפיצת טרצה לאותו כיוון, ושני צעדים בכיוון ההפוך." />.
        </p>
        <Examples title="שכן כפול וקמביאטה" items={PATTERNS} />
      </Section>

      <Section id="leaps" num="6.4" title="קפיצות">
        <p>ברבעים כל קפיצה מורגשת. קפיצה אחת בתוך האקורד מרעננת את הקו. כמה ברצף הופכות אותו לליווי.</p>
        <Examples title="לאן קופצים" items={LEAPS} />
      </Section>

      <Section id="perfects" num="6.5" title="קווינטות ואוקטבות">
        <p>השאלה היא כמה תווים מפרידים בין שני מרווחים זכים מאותו סוג. אפס או אחד הם מעט מדי.</p>
        <Examples title="קווינטה לפני הפעמה החזקה" items={PERFECTS} />
      </Section>

      <Section id="skeleton" num="6.6" title="השלד">
        <p>
          קו מהיר נשען על קו איטי. כשמורידים את הקישוטים נשאר תרגיל במין ראשון. הקו הטוב מוסיף לו גם שיאים קטנים בדרך, מתחת לשיא
          הראשי.
        </p>
        <Examples title="אותו שלד בשלושה מינים" items={GROW} roll />
      </Section>

      <Section id="ends" num="6.7" title="פתיחה וסיום">
        <p>
          פותחים בדרך כלל אחרי הפוגה של רבע, במרווח זך. בסיום <Deg n="7" /> נמצא על הרבע הרביעי, צמוד לטוניקה.
        </p>
        <Examples title="ארבעה סיומים" items={ENDINGS} />
      </Section>

      <Section id="try" num="6.8" title="נסו בעצמכם">
        <p>הקשיבו לצליל שלפני ולצליל שאחרי, לא רק למרווח.</p>
        <WhatFits title="התו החסר" items={FITS} />
      </Section>

      <Section id="how" num="6.9" title="סדר עבודה">
        <ol>
          <li>כותבים את הסיום.</li>
          <li>מתכננים שלד: צליל לכל תיבה, עם שיא אחד.</li>
          <li>ממלאים תיבה אחר תיבה, ומסתכלים תמיד על הצליל הראשון של התיבה הבאה.</li>
          <li>אם תקועים, חוזרים תיבה אחת אחורה ומשנים את הכיוון שלה.</li>
          <li>בודקים את שני הרבעים האחרונים של כל תיבה מול הפעמה החזקה שאחריהם.</li>
        </ol>
        <Callout label="גיוון">
          <p style={{ margin: 0 }}>אותה תבנית בשתי תיבות רצופות כבר נשמעת מכנית. מחליפים כיוון או קישוט.</p>
        </Callout>
      </Section>

      <Section id="review" num="6.10" title="נקודות לחזרה">
        <div className="review-grid">
          <div className="review-chip"><b>רבע ראשון</b>קונסוננס, תמיד.</div>
          <div className="review-chip"><b>דיסוננס</b>עובר או שכן, בצעד משני הצדדים.</div>
          <div className="review-chip"><b>שכן כפול</b>שני השכנים, וחזרה הביתה.</div>
          <div className="review-chip"><b>קמביאטה</b>צעד, טרצה, ושני צעדים חזרה.</div>
          <div className="review-chip"><b>מקבילות</b>בודקים את הרבע השלישי והרביעי מול הפעמה החזקה.</div>
          <div className="review-chip"><b>שלד</b>הקו צריך להישמע הגיוני גם בלי הקישוטים.</div>
        </div>
      </Section>

      <Section id="drills" num="6.11" title="תרגול מהיר">
        <RichDrill title="איך קוראים לזה?" list={NAME} />
        <RichDrill title="דיסוננס: מותר או אסור?" list={DISS} />
        <RichDrill title="מרווח זך: מותר או אסור?" list={PERF_Q} />
      </Section>

      <CpWorkbookCta unitId="06" blurb="מזהים עוברים, שכנים ותבניות, בונים קו מתוך שלד, מוצאים שגיאות, וכותבים קולות שלמים." />

      <CpNextUnit current={6}>
        <b>הבא בתור - יחידה 7: מין שלישי בשלושה קולות.</b> אותו קו מהיר, מעל שני קולות שמחזיקים.
      </CpNextUnit>
    </div>
  );
}
