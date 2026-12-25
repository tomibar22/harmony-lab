import { ReactNode } from "react";
import type { Question } from "../../components/Drill";
import { Callout, Deg, Section, Term } from "../../components/ui";
import { RichDrill } from "../drill";
import { Examples, WhatFits } from "../lesson";
import { CpNextUnit, CpWorkbookCta } from "../links";
import { ADDED, BELOW, CHAINS, DOUBLED, ENDINGS, FITS, INSIDE, MAIN } from "./examples";

/** "7–6" inside a Hebrew sentence. */
const S = ({ children }: { children: ReactNode }) => <span dir="ltr">{children}</span>;

const ADD: Question[] = [
  { prompt: "דו מתעכב מעל רה ונפתר לסי. איזה צליל מתאים באמצע?", options: ["פה", "סי", "מי"], answer: "פה", explain: "טרצה מעל רה. סי מקדים את הפתרון, ומי דיסוננטי מול הבס." },
  { prompt: "פה מתעכב מעל דו ונפתר למי. איזה צליל מתאים באמצע?", options: ["סול", "מי", "רה"], answer: "סול", explain: "קווינטה מעל הבס, והפתרון משלים את הטרצה." },
  { prompt: "רה מתעכב מעל דו ונפתר לדו. איזה צליל מתאים באמצע?", options: ["מי", "רה", "פה"], answer: "מי", explain: "הטרצה ממלאת את האוקטבה שבפתרון." },
  { prompt: "הבס מתעכב על לה ונפתר לסול. בסופרן יש סי. מה מתאים באמצע?", options: ["מי", "סול", "לה"], answer: "מי", explain: "סקסטה מעל סול. סול כבר יגיע מהבס." },
  { prompt: "דו מתעכב מעל סול ונפתר לסי. איזה צליל מתאים באמצע?", options: ["רה", "סי", "לה"], answer: "רה", explain: "קווינטה מעל הבס. סי מקדים את הפתרון, ולה מתנגש עם סול." },
  { prompt: "סול מתעכב מעל לה ונפתר לפה. איזה צליל מתאים באמצע?", options: ["דו", "פה", "סי"], answer: "דו", explain: "טרצה מעל לה. פה מקדים את הפתרון, וסי מתנגש עם הבס." },
];
const OK: Question[] = [
  { prompt: "קול אחר מנגן את צליל הפתרון בזמן ההשהיה.", options: ["מותר", "אסור"], answer: "אסור", explain: "הפתרון חייב להיות חדש." },
  { prompt: <><S>9–8</S> עם טרצה באמצע.</>, options: ["מותר", "אסור"], answer: "מותר", explain: "הקול השלישי ממלא את האקורד." },
  { prompt: "הקולות שלא נקשרים זזים יחד בקווינטות.", options: ["מותר", "אסור"], answer: "אסור", explain: "בודקים את כל שלושת הזוגות." },
  { prompt: "השהיה שמתנגשת עם שני קולות בבת אחת.", options: ["מותר", "אסור"], answer: "מותר", explain: "כל עוד הפתרון קונסוננטי מול שניהם." },
  { prompt: "הקול הנוסף נשאר במקום בזמן שההשהיה נפתרת.", options: ["מותר", "אסור"], answer: "מותר", explain: "רק בודקים אותו מול הבס וגם מול הפתרון." },
  { prompt: "השהיה בקול האמצעי, כשהסופרן מחזיק תו שלם.", options: ["מותר", "אסור"], answer: "מותר", explain: "כל קול יכול להתעכב." },
];

export function Unit09() {
  return (
    <div>
      <div className="lesson-hero">
        <div className="unit-label">קונטרפונקט · יחידה 9</div>
        <h1>מין רביעי בשלושה קולות</h1>
        <p className="lede">קול אחד מתעכב, ושניים כבר עברו לאקורד הבא. ההשהיה היא עכשיו צליל שמאחר להיכנס לאקורד.</p>
      </div>

      <Section id="three" num="9.1" title="קול אחד מאחר">
        <p>
          ההכנה, הדיסוננס והפתרון נשארו אותו דבר. מה שהשתנה הוא הסביבה: שני הקולות האחרים מראים לאיזה אקורד ההשהיה עומדת
          להיפתר.
        </p>
        <Examples title="הקול הנקשר בכל אחד מהמקומות" items={MAIN} roll />
      </Section>

      <Section id="added" num="9.2" title="הקול הנוסף">
        <p>
          <Term he="הקול הנוסף" en="Added voice" def="הקול שאינו הקאנטוס ואינו הקול הנקשר." /> צריך להיות קונסוננטי מול הבס וגם מול צליל
          הפתרון. מול ההשהיה עצמה מותר לו להתנגש.
        </p>
        <Examples title="השהיות עם צליל שלישי" items={ADDED} />
      </Section>

      <Section id="doubled" num="9.3" title="לא מקדימים את הפתרון">
        <p>מחכים לצליל הפתרון. אם קול אחר כבר מנגן אותו, לא נשאר למה לחכות.</p>
        <Examples title="שתי שגיאות של הקול הנוסף" items={DOUBLED} />
      </Section>

      <Section id="inside" num="9.4" title="השהיה בקול האמצעי">
        <p>קוראים לה לפי המרווח מהבס. הסופרן יכול להתנגש איתה גם הוא, כל עוד הפתרון מתאים לשניהם.</p>
        <Examples title="הפנים זז" items={INSIDE} />
      </Section>

      <Section id="below" num="9.5" title="השהיה בבס">
        <p>
          כאן ההתנגשות היא עם אחד הקולות שמעל. הטובה ביותר נשארת <S>2–3</S>, או אותו דבר באוקטבה, <S>9–10</S>. אל הבס שנפתר מוסיפים
          סקסטה או קווינטה.
        </p>
        <Examples title="הבס מגיע אחרון" items={BELOW} />
      </Section>

      <Section id="chain" num="9.6" title="שרשרת">
        <p>
          השרשרת הנוחה ביותר היא <S>7–6</S> מעל שני קולות שיורדים בדצימות. בשרשרת של <S>4–3</S> צריך לשנות בכל פעם את הקול
          הנוסף, אחרת הוא והבס יורדים בקווינטות.
        </p>
        <Examples title="שני קולות מובילים, אחד מתעכב" items={CHAINS} />
      </Section>

      <Section id="ends" num="9.7" title="הסיום">
        <p>
          הטוניקה מתעכבת ונפתרת אל <Deg n="7" />. הבס קובע איך זה נשמע: מעל <Deg n="2" /> זאת <S>7–6</S>, ומעל <Deg n="5" /> אותה השהיה
          היא <S>4–3</S>.
        </p>
        <Examples title="שלושה סיומים" items={ENDINGS} />
      </Section>

      <Section id="try" num="9.8" title="נסו בעצמכם">
        <p>הקול הנוסף צריך להשלים אקורד, בלי להקדים את צליל הפתרון.</p>
        <WhatFits title="הקול הנוסף בתיבה 2" items={FITS} />
      </Section>

      <Section id="how" num="9.9" title="סדר עבודה">
        <ol>
          <li>קוראים את שני הקולות הנתונים כאקורדים, תיבה אחרי תיבה.</li>
          <li>כותבים את הסיום.</li>
          <li>מסמנים איפה אפשר להשהות, ומה יהיה הפתרון.</li>
          <li>בודקים שהפתרון קונסוננטי מול שני הקולות, ושאף אחד לא מנגן אותו.</li>
          <li>ממלאים בין ההשהיות בקשתות קונסוננטיות.</li>
        </ol>
        <Callout label="אם אין ברירה">
          <p style={{ margin: 0 }}>כשאין השהיה טובה בתיבה, כותבים שני חצאים רגילים. עדיף לשבור מאשר להשהות בכוח.</p>
        </Callout>
      </Section>

      <Section id="review" num="9.10" title="נקודות לחזרה">
        <div className="review-grid">
          <div className="review-chip"><b>הקול הנוסף</b>קונסוננטי מול הבס ומול הפתרון.</div>
          <div className="review-chip"><b>הפתרון</b>לא נשמע באף קול אחר.</div>
          <div className="review-chip"><b><S>7–6</S></b>עם טרצה מעל הבס.</div>
          <div className="review-chip"><b><S>4–3</S></b>עם קווינטה או סקסטה.</div>
          <div className="review-chip"><b><S>9–8</S></b>עם טרצה.</div>
          <div className="review-chip"><b>בבס</b><S>2–3</S> או <S>9–10</S>, עם סקסטה או קווינטה.</div>
        </div>
      </Section>

      <Section id="drills" num="9.11" title="תרגול מהיר">
        <RichDrill title="הקול השלישי" list={ADD} />
        <RichDrill title="מותר או אסור?" list={OK} />
      </Section>

      <CpWorkbookCta unitId="09" blurb="שומעים מי מתעכב, מזהים השהיות בכל קול, כותבים להן קול שלישי, מוצאים שגיאות, וכותבים קול שלם." />

      <CpNextUnit current={9}>
        <b>הבא בתור - יחידה 10: מין חמישי בשני קולות.</b> כל המינים ביחד, בקו אחד חופשי.
      </CpNextUnit>
    </div>
  );
}
