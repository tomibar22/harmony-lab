import type { Question } from "../../components/Drill";
import { Callout, Deg, Section, Term } from "../../components/ui";
import { RichDrill } from "../drill";
import { Examples, WhatFits } from "../lesson";
import { CpNextUnit, CpWorkbookCta } from "../links";
import { ENDINGS, FITS, GROW, JOBS, MAIN, PASSING, PERFECTS, STARTS, UNISON } from "./examples";

const JOB_Q: Question[] = [
  { prompt: "חזק סול, חלש לה, חזק סי.", options: ["עובר", "דילוג ממלא", "עיקוף"], answer: "עובר", explain: "שני צעדים לאותו כיוון." },
  { prompt: "חזק דו, חלש לה, חזק סול.", options: ["עובר", "דילוג ממלא", "חלוקה"], answer: "דילוג ממלא", explain: "טרצה וצעד לאותו כיוון. יחד הם ממלאים קוורטה." },
  { prompt: "חזק דו, חלש מי, חזק לה.", options: ["דילוג ממלא", "חלוקה", "עיקוף"], answer: "חלוקה", explain: "שתי קפיצות קטנות במקום סקסטה אחת." },
  { prompt: "חזק סול, חלש דו מעליו, חזק לה.", options: ["עיקוף", "חלוקה", "עובר"], answer: "עיקוף", explain: "סול–לה הוא צעד. דו הוא סטייה בדרך." },
  { prompt: "חזק מי, חלש מי באוקטבה מעל.", options: ["אוקטבה", "חלוקה", "שכן"], answer: "אוקטבה", explain: "הצליל לא השתנה, רק האזור." },
  { prompt: "חזק סול, חלש לה, חזק סול.", options: ["שכן", "עובר", "עיקוף"], answer: "שכן", explain: "בסוג השני הוא מותר רק כשהוא קונסוננטי." },
];
const DISS: Question[] = [
  { prompt: "ספטימה על פעמה חלשה. נכנסים בצעד מטה ויוצאים בצעד מטה.", options: ["מותר", "אסור"], answer: "מותר", explain: "צליל עובר, כמו שצריך." },
  { prompt: "ספטימה על פעמה חלשה. נכנסים בצעד מטה ויוצאים בצעד מעלה.", options: ["מותר", "אסור"], answer: "אסור", explain: "זה שכן, ובסוג השני הוא מותר רק אם הוא קונסוננטי." },
  { prompt: "סקסטה על פעמה חלשה. נכנסים ויוצאים בקפיצה.", options: ["מותר", "אסור"], answer: "מותר", explain: "קונסוננס לא צריך צעדים." },
  { prompt: "סקונדה על פעמה חזקה, באמצע ירידה בצעדים.", options: ["מותר", "אסור"], answer: "אסור", explain: "על הפעמה החזקה תמיד קונסוננס." },
  { prompt: "קוורטה על פעמה חלשה. נכנסים בקפיצה ויוצאים בצעד.", options: ["מותר", "אסור"], answer: "אסור", explain: "צליל עובר צריך צעד משני הצדדים." },
  { prompt: "קוורטה על פעמה חלשה. נכנסים בצעד מעלה ויוצאים בצעד מעלה.", options: ["מותר", "אסור"], answer: "מותר", explain: "צליל עובר. אפשר לעבור גם בעלייה, כל עוד שומרים על הכיוון." },
];
const PERF_Q: Question[] = [
  { prompt: "קווינטות על שתי פעמות חזקות רצופות.", options: ["מותר", "אסור"], answer: "אסור", explain: "האוזן מחברת בין הפעמות החזקות." },
  { prompt: "אוקטבות על שתי פעמות חלשות רצופות.", options: ["מותר", "אסור"], answer: "מותר", explain: "הן לא מודגשות ולא צמודות." },
  { prompt: "קווינטה על החלשה, וקווינטה על החזקה שאחריה.", options: ["מותר", "אסור"], answer: "אסור", explain: "שתי קווינטות צמודות." },
  { prompt: "פרימה על פעמה חלשה באמצע התרגיל.", options: ["מותר", "אסור"], answer: "מותר", explain: "ויוצאים ממנה בצעד." },
  { prompt: "פרימה על פעמה חזקה באמצע התרגיל.", options: ["מותר", "אסור"], answer: "אסור", explain: "שני הקולות הופכים לאחד ברגע המודגש ביותר." },
  { prompt: "אוקטבה על החלשה, וקווינטה על החזקה שאחריה, בתנועה נגדית.", options: ["מותר", "אסור"], answer: "מותר", explain: "אלה שני מרווחים שונים, והקולות באים מכיוונים הפוכים." },
];

export function Unit04() {
  return (
    <div>
      <div className="lesson-hero">
        <div className="unit-label">קונטרפונקט · יחידה 4</div>
        <h1>סוג שני בשני קולות</h1>
        <p className="lede">שני תווים מול כל תו של הקאנטוס. נוצרים פעמה חזקה וחלשה, ועל החלשה מותר לראשונה דיסוננס.</p>
      </div>

      <Section id="two" num="4.1" title="חזק וחלש">
        <p>
          ב<Term he="סוג שני" en="Second species" def="קול שנע בחצאים, שני תווים מול כל תו שלם של הקאנטוס." /> כל תיבה מתחלקת לשניים. התו
          הראשון נשען, והשני מוביל אל הבא אחריו. הפעמה החזקה היא עדיין קונסוננס, כמו בסוג הראשון. החופש החדש נמצא בחלשה.
        </p>
        <Examples title="הקול הזז מעל הקאנטוס ומתחתיו" items={MAIN} roll />
      </Section>

      <Section id="passing" num="4.2" title="הדיסוננס הראשון">
        <p>
          <Term he="צליל עובר" en="Passing tone" def="תו שממלא בצעדים את המרחק בין שני צלילים." /> ממלא טרצה בצעדים. כשהוא על פעמה חלשה הוא
          יכול להיות דיסוננטי, כי הוא חלק מתנועה. שלושה תנאים: פעמה חלשה, כניסה בצעד, ויציאה בצעד לאותו כיוון.
        </p>
        <Examples title="מתי דיסוננס עובד" items={PASSING} />
      </Section>

      <Section id="jobs" num="4.3" title="מה התו החלש עושה לקו">
        <p>
          תו חלש קונסוננטי חופשי לקפוץ. ובכל זאת כדאי לדעת למה הוא שם. מסתכלים על שתי הפעמות החזקות שמשני צדדיו, ושואלים איך הוא מחבר
          ביניהן.
        </p>
        <Examples title="שישה תפקידים" items={JOBS} />
      </Section>

      <Section id="grow" num="4.4" title="מסוג ראשון לסוג שני">
        <p>
          הפעמות החזקות הן השלד. קו טוב בסוג שני נשמע הגיוני גם כשמנגנים רק אותן, אבל הוא גם צריך גיוון: אם כל תו חלש עושה אותו דבר, הקו
          נשמע מכני.
        </p>
        <Examples title="אותו קו, פעמיים" items={GROW} roll />
        <Callout label="קפיצות גדולות">
          <p style={{ margin: 0 }}>קפיצה גדולה נוחה יותר בתוך התיבה, מהחזקה לחלשה, מאשר מעל קו התיבה.</p>
        </Callout>
      </Section>

      <Section id="perfects" num="4.5" title="קווינטות ואוקטבות">
        <p>
          עכשיו יש שתי שכבות לבדוק: התווים הצמודים, והפעמות החזקות. מקבילות אסורות בשתיהן. על שתי פעמות חלשות הן מותרות.
        </p>
        <Examples title="איפה זה נשמע" items={PERFECTS} />
        <Examples title="ולפעמים גם פרימה" items={UNISON} />
      </Section>

      <Section id="ends" num="4.6" title="פתיחה וסיום">
        <p>
          הפתיחה הנוחה היא אחרי הפוגה של חצי תיבה. בסיום <Deg n="7" /> מגיע על הפעמה החלשה של התיבה שלפני האחרונה, והתו האחרון שלם.
        </p>
        <Examples title="שתי פתיחות" items={STARTS} />
        <Examples title="ארבעה סיומים" items={ENDINGS} />
      </Section>

      <Section id="try" num="4.7" title="נסו בעצמכם">
        <p>שתי הפעמות החזקות כבר שם. מה מתאים ביניהן?</p>
        <WhatFits title="התו החלש" items={FITS} />
      </Section>

      <Section id="how" num="4.8" title="סדר עבודה">
        <ol>
          <li>כותבים את שלושת הצלילים האחרונים ואת הפתיחה.</li>
          <li>מתכננים את הפעמות החזקות, עם שיא אחד במקום ברור.</li>
          <li>ממלאים את החלשות: צליל עובר בין טרצות, עיקוף או חלוקה במקומות האחרים.</li>
          <li>בודקים את הפעמות החזקות לבד, ואז כל שני תווים צמודים.</li>
          <li>שרים את הקו בלי הקאנטוס.</li>
        </ol>
      </Section>

      <Section id="review" num="4.9" title="נקודות לחזרה">
        <div className="review-grid">
          <div className="review-chip"><b>פעמה חזקה</b>קונסוננס, תמיד.</div>
          <div className="review-chip"><b>פעמה חלשה</b>קונסוננס חופשי, או דיסוננס שעובר בצעד.</div>
          <div className="review-chip"><b>מקבילות</b>בודקים תווים צמודים ופעמות חזקות.</div>
          <div className="review-chip"><b>פרימה</b>באמצע רק על החלשה, ויוצאים בצעד.</div>
          <div className="review-chip"><b>גיוון</b>מחליפים את תפקיד התו החלש.</div>
          <div className="review-chip"><b>סיום</b>הצליל המוביל על החלשה, ואז טוניקה שלמה.</div>
        </div>
      </Section>

      <Section id="drills" num="4.10" title="תרגול מהיר">
        <RichDrill title="מה התפקיד?" list={JOB_Q} />
        <RichDrill title="דיסוננס: מותר או אסור?" list={DISS} />
        <RichDrill title="מרווח זך: מותר או אסור?" list={PERF_Q} />
      </Section>

      <CpWorkbookCta unitId="04" blurb="מזהים מה עושה כל תו חלש, משלימים קווים מתוך הפעמות החזקות, מוצאים שגיאות, וכותבים קולות שלמים." />

      <CpNextUnit current={4}>
        <b>הבא בתור - יחידה 5: סוג שני בשלושה קולות.</b> קול אחד זז, שניים מחזיקים.
      </CpNextUnit>
    </div>
  );
}
