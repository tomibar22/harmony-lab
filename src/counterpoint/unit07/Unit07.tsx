import type { Question } from "../../components/Drill";
import { Callout, Deg, Section, Term } from "../../components/ui";
import { RichDrill } from "../drill";
import { Examples, WhatFits } from "../lesson";
import { CpNextUnit, CpWorkbookCta } from "../links";
import { BASS, CHORD, ENDINGS, FITS, MAIN, THREE } from "./examples";

const RULES: Question[] = [
  { prompt: "תו שקונסוננטי מול הבס ודיסוננטי מול האמצע.", options: ["קונסוננס", "דיסוננס"], answer: "דיסוננס", explain: "מספיק קול אחד שמתנגש איתו." },
  { prompt: "קווינטות צמודות בין האמצע לבס.", options: ["מותר", "אסור"], answer: "אסור", explain: "כל זוג נבדק, גם פנימי." },
  { prompt: "אקורד בלי קווינטה על הפעמה החזקה.", options: ["מותר", "אסור"], answer: "מותר", explain: "ונוח להשלים אותה באחד הרבעים הבאים." },
  { prompt: "קוורטה מעל הבס על הפעמה החזקה.", options: ["מותר", "אסור"], answer: "אסור", explain: "מול הבס היא דיסוננס." },
  { prompt: "אוקטבה על הרבע הרביעי ואוקטבה על הפעמה החזקה, בין הסופרן לבס.", options: ["מותר", "אסור"], answer: "אסור", explain: "צמודות אסורות בכל זוג." },
  { prompt: "שכן דיסוננטי בקול האמצעי, על הרבע השלישי.", options: ["מותר", "אסור"], answer: "מותר", explain: "הכללים של הקו המהיר זהים בכל קול." },
];
const THREE_Q: Question[] = [
  { prompt: "איפה הצליל המוביל לפני הסיום?", options: ["רבע ראשון", "רבע שני", "רבע שלישי"], answer: "רבע שלישי", explain: "צמוד לטוניקה." },
  { prompt: "דו, סי, סול. קמביאטה מקוצרת לתיבה של שלושה?", options: ["מותר", "אסור"], answer: "אסור", explain: "אין מקום לשני הצעדים שמחזירים את הקו." },
  { prompt: "מי, פה, סול, כשפה דיסוננטי.", options: ["מותר", "אסור"], answer: "מותר", explain: "פה עובר בצעדים." },
  { prompt: "לה, סול, לה, כשסול דיסוננטי.", options: ["מותר", "אסור"], answer: "מותר", explain: "שכן, כמו בארבעה רבעים." },
  { prompt: "שכן כפול בתיבה של שלושה רבעים.", options: ["מותר", "אסור"], answer: "אסור", explain: "הוא צריך ארבעה תווים." },
  { prompt: "קווינטות על שתי פעמות חזקות רצופות, בשלושה רבעים.", options: ["מותר", "אסור"], answer: "אסור", explain: "הפעמות החזקות קרובות יותר, כמו בסוג השני." },
];

export function Unit07() {
  return (
    <div>
      <div className="lesson-hero">
        <div className="unit-label">קונטרפונקט · יחידה 7</div>
        <h1>סוג שלישי בשלושה קולות</h1>
        <p className="lede">קול אחד זורם ברבעים מול שני קולות שמחזיקים. בסוף היחידה: גם שלושה תווים מול אחד.</p>
      </div>

      <Section id="where" num="7.1" title="שלוש עמדות">
        <p>
          הכללים של הקו המהיר לא השתנו. מה שהשתנה הוא הסביבה: כל תו נבדק מול שני קולות, ועל הפעמה החזקה צריך להישמע אקורד
          קונסוננטי.
        </p>
        <Examples title="איזה קול זז" items={MAIN} roll />
      </Section>

      <Section id="chord" num="7.2" title="הקו והאקורד">
        <p>ארבעה רבעים מספיקים כדי לפרוש אקורד שלם. לכן לא נורא אם על הפעמה החזקה חסר בו צליל.</p>
        <Examples title="מה עושים שלושת הרבעים החלשים" items={CHORD} />
      </Section>

      <Section id="bass" num="7.3" title="כשהבס זז">
        <p>תנועה בבס מחליפה בקלות אקורד. צעדים שומרים על הכיוון, וצריך לבדוק את הבס מול כל אחד מהקולות שמעליו.</p>
        <Examples title="בס ברבעים" items={BASS} />
      </Section>

      <Section id="ends" num="7.4" title="סיום">
        <p>
          אם <Deg n="7" /> נמצא בקול הזז, הוא על הרבע האחרון. אם הוא בקול מחזיק, הקול הזז מביא צליל אחר של הדומיננטה.
        </p>
        <Examples title="מי מביא את הצליל המוביל" items={ENDINGS} />
      </Section>

      <Section id="three" num="7.5" title="שלושה מול אחד">
        <p>
          באותה דרך אפשר לכתוב <Term he="שלושה תווים מול אחד" en="3:1" def="משקל של שלושה רבעים, תו שלם מנוקד בקאנטוס ושלושה רבעים בקול הזז." />.
          הרבע הראשון קונסוננטי. לשני הנותרים מתאימים עוברים, שכנים וצלילי אקורד. לשכן כפול ולקמביאטה אין מספיק מקום.
        </p>
        <Examples title="משקל משולש" items={THREE} roll />
        <Callout label="פעמות חזקות">
          <p style={{ margin: 0 }}>
            עם שלושה תווים בלבד הפעמות החזקות קרובות יותר. נמנעים מקווינטות או אוקטבות על שתי פעמות חזקות רצופות, כמו בסוג השני.
          </p>
        </Callout>
      </Section>

      <Section id="try" num="7.6" title="נסו בעצמכם">
        <p>כל רבע נמדד מול כל הקולות המחזיקים.</p>
        <WhatFits title="הרבע השני" items={FITS} />
      </Section>

      <Section id="how" num="7.7" title="סדר עבודה">
        <ol>
          <li>כותבים שלד של שלושה קולות בתווים שלמים, ובודקים אותו לבד.</li>
          <li>בוחרים איזה קול יזוז.</li>
          <li>ממלאים רבעים. קודם צעדים, ואז קפיצה אחת במקום שבו חסר צליל באקורד.</li>
          <li>בודקים כל זוג קולות, ובמיוחד את הרבע האחרון מול הפעמה החזקה.</li>
        </ol>
      </Section>

      <Section id="review" num="7.8" title="נקודות לחזרה">
        <div className="review-grid">
          <div className="review-chip"><b>פעמה חזקה</b>אקורד קונסוננטי, מלא או חסר.</div>
          <div className="review-chip"><b>דיסוננס</b>נמדד מול הבס, וגם מול הקול המחזיק השני.</div>
          <div className="review-chip"><b>השלמה</b>צליל חסר יכול להגיע ברבע חלש.</div>
          <div className="review-chip"><b>סיום</b>{"הצליל המוביל רק בקול אחד. בקול הזז הוא צמוד לטוניקה."}</div>
          <div className="review-chip"><b>שלושה מול אחד</b>עוברים, שכנים וצלילי אקורד.</div>
          <div className="review-chip"><b>מקבילות</b>שלושה זוגות לבדוק.</div>
        </div>
      </Section>

      <Section id="drills" num="7.9" title="תרגול מהיר">
        <RichDrill title="שלושה קולות" list={RULES} />
        <RichDrill title="שלושה מול אחד" list={THREE_Q} />
      </Section>

      <CpWorkbookCta unitId="07" blurb="מזהים את הקול הזז ואת הדיסוננסים שלו, משלימים תיבות, עוברים לשלושה מול אחד, וכותבים שני קולות מול קאנטוס." />

      <CpNextUnit current={7}>
        <b>הבא בתור - יחידה 8: סוג רביעי בשני קולות.</b> הדיסוננס עובר אל הפעמה החזקה, ונולדת ההשהיה.
      </CpNextUnit>
    </div>
  );
}
