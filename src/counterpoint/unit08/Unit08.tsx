import { ReactNode } from "react";
import type { Question } from "../../components/Drill";
import { Callout, Deg, Section, Term } from "../../components/ui";
import { RichDrill } from "../drill";
import { Examples, WhatFits } from "../lesson";
import { CpNextUnit, CpWorkbookCta } from "../links";
import { ABOVE, BELOW, CHAINS, ENDINGS, FITS, FREE, MAIN, PERFECTS, STAGES } from "./examples";

/** "7–6" inside a Hebrew sentence. */
const S = ({ children }: { children: ReactNode }) => <span dir="ltr">{children}</span>;
const s = (x: string) => ({ value: x, label: <S>{x}</S> });

const KIND: Question[] = [
  { prompt: "מעל הקאנטוס: ספטימה שיורדת צעד.", options: ["7–6", "4–3", "9–8"].map(s), answer: "7–6", answerLabel: <S>7–6</S>, explain: "ספטימה לסקסטה." },
  { prompt: "מעל הקאנטוס: קוורטה שיורדת צעד.", options: ["7–6", "4–3", "9–8"].map(s), answer: "4–3", answerLabel: <S>4–3</S>, explain: "קוורטה לטרצה." },
  { prompt: "מתחת לקאנטוס: סקונדה, והקול התחתון יורד צעד.", options: ["2–3", "7–8", "4–5"].map(s), answer: "2–3", answerLabel: <S>2–3</S>, explain: "כשהקול התחתון יורד, המרווח נפתח." },
  { prompt: "דו נשאר, והקאנטוס מתחתיו זז לרה.", options: ["7–6", "4–3", "9–8"].map(s), answer: "7–6", answerLabel: <S>7–6</S>, explain: "רה–דו היא ספטימה, ודו יורד לסי." },
  { prompt: "פה נשאר, והקאנטוס מתחתיו זז לדו.", options: ["7–6", "4–3", "9–8"].map(s), answer: "4–3", answerLabel: <S>4–3</S>, explain: "דו–פה היא קוורטה, ופה יורד למי." },
  { prompt: "מי נשאר, והקאנטוס מתחתיו זז לרה.", options: ["7–6", "4–3", "9–8"].map(s), answer: "9–8", answerLabel: <S>9–8</S>, explain: "רה–מי היא נונה, ומי יורד לרה." },
];
const OK: Question[] = [
  { prompt: "השהיה שנפתרת בצעד למעלה.", options: ["מותר", "אסור"], answer: "אסור", explain: "הפתרון תמיד בצעד למטה." },
  { prompt: "קשת קונסוננטית, ואחריה קפיצה.", options: ["מותר", "אסור"], answer: "מותר", explain: "אין דיסוננס, אז אין מה לפתור." },
  { prompt: "דיסוננס על פעמה חזקה בלי קשת.", options: ["מותר", "אסור"], answer: "אסור", explain: "חסרה ההכנה." },
  { prompt: "ארבע השהיות מאותו סוג ברצף.", options: ["עדיף לשבור", "אין בעיה"], answer: "עדיף לשבור", explain: "שלוש הן גבול טוב." },
  { prompt: "שני חצאים בלי קשת, פעם אחת באמצע תרגיל ארוך.", options: ["מותר", "אסור"], answer: "מותר", explain: "שוברים כשהקו או ההרמוניה מבקשים." },
  { prompt: "השהיה שההכנה שלה דיסוננטית.", options: ["מותר", "אסור"], answer: "אסור", explain: "על הפעמה החלשה הצליל חייב להיות קונסוננטי." },
];

export function Unit08() {
  return (
    <div>
      <div className="lesson-hero">
        <div className="unit-label">קונטרפונקט · יחידה 8</div>
        <h1>סוג רביעי בשני קולות</h1>
        <p className="lede">הקול השני נקשר מעל קו התיבה. הדיסוננס עובר אל הפעמה החזקה, ומשם הוא חייב להיפתר.</p>
      </div>

      <Section id="tie" num="8.1" title="הקשת">
        <p>
          ב<Term he="סוג רביעי" en="Fourth species" def="קול בחצאים שנקשרים מהפעמה החלשה אל החזקה שאחריה." /> הקול השני נכנס חצי תיבה אחרי
          הקאנטוס, ונשאר מאחוריו לאורך כל הדרך. כשהקאנטוס זז, הוא עוד מחזיק את הצליל הקודם.
        </p>
        <Examples title="הקול הנקשר מעל הקאנטוס ומתחתיו" items={MAIN} roll />
      </Section>

      <Section id="stages" num="8.2" title="הכנה, השהיה, פתרון">
        <p>
          <Term he="השהיה" en="Suspension" def="צליל שהוכן כקונסוננס, נשאר במקומו ונהיה דיסוננס, ואז נפתר בצעד למטה." /> בנויה משלושה שלבים:
          קונסוננס על הפעמה החלשה, אותו צליל כדיסוננס על החזקה, וצעד למטה אל קונסוננס.
        </p>
        <Examples title="שלושת השלבים, ומה קורה כשחסר אחד" items={STAGES} />
      </Section>

      <Section id="above" num="8.3" title="השהיות מעל הקאנטוס">
        <p>
          קוראים להשהיה לפי שני המרווחים: הדיסוננס והפתרון שלו. <S>7–6</S> ו־<S>4–3</S> נפתרות אל קונסוננס לא זך, ולכן הן נשמעות
          טוב.
        </p>
        <Examples title="שלוש השהיות למעלה" items={ABOVE} />
      </Section>

      <Section id="below" num="8.4" title="השהיות מתחת לקאנטוס">
        <p>כשהקול התחתון יורד, המרווח גדל. לכן כאן המספרים עולים.</p>
        <Examples title="שלוש השהיות למטה" items={BELOW} />
      </Section>

      <Section id="free" num="8.5" title="קשת קונסוננטית">
        <p>לא כל קשת יוצרת דיסוננס. אם הצליל נשאר קונסוננטי, הוא חופשי לקפוץ או לעלות.</p>
        <Examples title="בלי חובה להיפתר" items={FREE} />
      </Section>

      <Section id="chains" num="8.6" title="שרשראות ושבירה">
        <p>
          כל פתרון יכול להכין את ההשהיה הבאה. כך נוצרת שרשרת, והיא תמיד יורדת. כדי לעלות בחזרה משתמשים בקשתות קונסוננטיות, או
          מוותרים לרגע על הקשת.
        </p>
        <Examples title="כמה זמן נמשכת שרשרת" items={CHAINS} />
        <Callout label="מתי שוברים">
          <p style={{ margin: 0 }}>
            אחרי שלוש השהיות זהות, כשהקו ירד נמוך מדי, או כשהקשת הבאה לא תיפתר. שוברים פעם או פעמיים בתרגיל, לא יותר.
          </p>
        </Callout>
      </Section>

      <Section id="perfects" num="8.7" title="אוקטבות מאחורי ההשהיה">
        <p>השהיה רק מעכבת צליל. אם בלי העיכוב היו שם אוקטבות או קווינטות מקבילות, הן עדיין שם.</p>
        <Examples title="אוקטבות מעוכבות" items={PERFECTS} />
      </Section>

      <Section id="ends" num="8.8" title="פתיחה וסיום">
        <p>
          פותחים אחרי הפוגה של חצי תיבה. בסיום משהים את הטוניקה, והיא נפתרת אל <Deg n="7" /> רגע לפני הסוף.
        </p>
        <Examples title="הסיום" items={ENDINGS} />
      </Section>

      <Section id="try" num="8.9" title="נסו בעצמכם">
        <p>הכנה, דיסוננס, פתרון. בכל דוגמה חסר שלב אחד.</p>
        <WhatFits title="התו החסר בהשהיה" items={FITS} />
      </Section>

      <Section id="how" num="8.10" title="סדר עבודה">
        <ol>
          <li>כותבים את הסיום: השהיה של הטוניקה.</li>
          <li>מחפשים בקאנטוס ירידות בצעדים. שם יושבות שרשראות.</li>
          <li>בכל פעמה חלשה בודקים מה יקרה לצליל כשהקאנטוס יזוז.</li>
          <li>אם יצא דיסוננס, הצליל הבא כבר נקבע: צעד למטה.</li>
          <li>אם הקו נתקע למטה, שוברים ועולים.</li>
        </ol>
      </Section>

      <Section id="review" num="8.11" title="נקודות לחזרה">
        <div className="review-grid">
          <div className="review-chip"><b>הכנה</b>קונסוננס על הפעמה החלשה.</div>
          <div className="review-chip"><b>השהיה</b>אותו צליל, עכשיו דיסוננס על החזקה.</div>
          <div className="review-chip"><b>פתרון</b>צעד למטה, אל קונסוננס.</div>
          <div className="review-chip"><b>למעלה</b><S>7–6</S>, <S>4–3</S>. לפעמים <S>9–8</S>.</div>
          <div className="review-chip"><b>למטה</b><S>2–3</S>, <S>9–10</S>. אף פעם לא <S>7–8</S>.</div>
          <div className="review-chip"><b>שבירה</b>מעט, ורק מסיבה.</div>
        </div>
      </Section>

      <Section id="drills" num="8.12" title="תרגול מהיר">
        <RichDrill title="איזו השהיה?" list={KIND} />
        <RichDrill title="מותר או אסור?" list={OK} />
      </Section>

      <CpWorkbookCta unitId="08" blurb="מזהים כל קשת, משלימים הכנות ופתרונות, מחליטים איפה לשבור, מוצאים שגיאות, וכותבים קולות שלמים." />

      <CpNextUnit current={8}>
        <b>הבא בתור - יחידה 9: סוג רביעי בשלושה קולות.</b> להשהיה מצטרף קול שלישי, והיא מקבלת אקורד.
      </CpNextUnit>
    </div>
  );
}
