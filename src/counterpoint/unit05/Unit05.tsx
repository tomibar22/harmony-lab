import type { Question } from "../../components/Drill";
import { Callout, Deg, Section } from "../../components/ui";
import { RichDrill } from "../drill";
import { Examples, WhatFits } from "../lesson";
import { CpNextUnit, CpWorkbookCta } from "../links";
import { BASS, ENDINGS, FITS, MAIN, PERFECTS, STARTS, WEAK } from "./examples";

const CHORD_Q: Question[] = [
  { prompt: "דו–מי–סול, והקול העליון עולה מסול ללה.", options: ["אותו אקורד", "אקורד אחר", "דיסוננס"], answer: "אקורד אחר", explain: "דו–מי–לה: סקסט־אקורד של לה מינור." },
  { prompt: "דו–מי–דו, והקול העליון יורד מדו לסול.", options: ["אותו אקורד", "אקורד אחר", "דיסוננס"], answer: "אותו אקורד", explain: "סול משלים את הקווינטה שחסרה." },
  { prompt: "דו–מי–דו, והקול העליון יורד מדו לסי בדרך ללה.", options: ["אותו אקורד", "אקורד אחר", "דיסוננס"], answer: "דיסוננס", explain: "סי עובר מול דו שבבס." },
  { prompt: "בס דו, מעליו סול ומי. הבס קופץ למי.", options: ["אותו אקורד", "אקורד אחר", "דיסוננס"], answer: "אותו אקורד", explain: "עדיין דו מז'ור, עכשיו כסקסט־אקורד." },
  { prompt: "בס דו, מעליו סול ומי. הבס יורד ללה.", options: ["אותו אקורד", "אקורד אחר", "דיסוננס"], answer: "דיסוננס", explain: "לה מול סול היא ספטימה, והגענו אליה בקפיצה. כאן זה אסור." },
  { prompt: "רה–פה–לה, והקול העליון עולה מלה לסי.", options: ["אותו אקורד", "אקורד אחר", "דיסוננס"], answer: "אקורד אחר", explain: "סי מוקטן כסקסט־אקורד. מול הבס יש סקסטה, וזה מותר." },
];
const PAIRS_Q: Question[] = [
  { prompt: "קווינטות בין האמצע לבס, על שתי פעמות חזקות. האמצע זז.", options: ["נסבל", "אסור"], answer: "נסבל", explain: "קול פנימי שזז, ותו אחר ביניהן. לא להגזים." },
  { prompt: "קווינטות בין הסופרן לבס, על שתי פעמות חזקות. הסופרן זז.", options: ["נסבל", "אסור"], answer: "אסור", explain: "הקולות החיצוניים חשופים." },
  { prompt: "אוקטבה בחלשה ואוקטבה בחזקה שאחריה, בין האמצע לבס.", options: ["נסבל", "אסור"], answer: "אסור", explain: "צמודות אסורות בכל זוג." },
  { prompt: "תו חלש שקונסוננטי מול הבס ודיסוננטי מול האמצע, אחרי קפיצה.", options: ["נסבל", "אסור"], answer: "אסור", explain: "כל קול נבדק מול שני האחרים." },
  { prompt: "אוקטבות בין הסופרן לבס, על שתי פעמות חזקות.", options: ["נסבל", "אסור"], answer: "אסור", explain: "ההקלה היא רק לקול פנימי." },
  { prompt: "קווינטות בין האמצע לבס, על שתי פעמות חלשות.", options: ["נסבל", "אסור"], answer: "נסבל", explain: "הן לא מודגשות ולא צמודות." },
];

export function Unit05() {
  return (
    <div>
      <div className="lesson-hero">
        <div className="unit-label">קונטרפונקט · יחידה 5</div>
        <h1>סוג שני בשלושה קולות</h1>
        <p className="lede">קול אחד זז בחצאים, ושניים מחזיקים. עכשיו התו החלש משפיע לא רק על הקו, אלא גם על האקורד.</p>
      </div>

      <Section id="three" num="5.1" title="אחד זז, שניים מחזיקים">
        <p>
          הקול הזז יכול להיות למעלה, באמצע או בבס. בכל תיבה הוא מנגן שני תווים מול שני תווים שלמים. הכללים של יחידות 3 ו־4 פועלים יחד, וכל
          תו נבדק מול שני הקולות האחרים.
        </p>
        <Examples title="שלוש עמדות לקול הזז" items={MAIN} numbers="figures" roll />
      </Section>

      <Section id="weak" num="5.2" title="מה קורה לאקורד בפעמה החלשה">
        <p>
          התו החלש יכול לעבור דרך האקורד, להשלים לו צליל, או להחליף אותו באקורד אחר. המעבר מקווינטה לסקסטה מעל אותו בס הוא הדרך הפשוטה
          ביותר לקבל שני אקורדים בתיבה אחת.
        </p>
        <Examples title="ארבעה תווים חלשים" items={WEAK} numbers="figures" />
        <Callout label="אקורד חסר בחזקה">
          <p style={{ margin: 0 }}>אם הקו דורש אקורד חסר על הפעמה החזקה, נסו להשלים אותו מיד בחלשה.</p>
        </Callout>
      </Section>

      <Section id="bass" num="5.3" title="כשהבס זז">
        <p>הבס קובע את האקורד, ולכן כל תנועה שלו נשמעת גדולה יותר. הוא עובר בצעדים, או קופץ בין צלילי אותו אקורד.</p>
        <Examples title="שתי תנועות בבס" items={BASS} numbers="figures" />
      </Section>

      <Section id="perfects" num="5.4" title="קווינטות ואוקטבות בין שלושה">
        <p>
          מקבילות צמודות אסורות בכל זוג. על שתי פעמות חזקות רצופות הן אסורות בין הקולות החיצוניים, ונסבלות מדי פעם כשהקול הזז הוא הפנימי.
        </p>
        <Examples title="אותו קו, מקום אחר" items={PERFECTS} numbers={false} />
      </Section>

      <Section id="ends" num="5.5" title="פתיחה וסיום">
        <Examples title="כניסה אחרי הפוגה" items={STARTS} numbers="figures" />
        <p>
          לפני הסיום צריכים להישמע <Deg n="7" /> ו<Deg n="2" />. הצליל המוביל יכול להגיע בקול הזז על הפעמה החלשה, או להימצא כבר באחד
          הקולות המחזיקים.
        </p>
        <Examples title="איפה הצליל המוביל" items={ENDINGS} numbers="figures" />
      </Section>

      <Section id="try" num="5.6" title="נסו בעצמכם">
        <p>כל תו חלש צריך להסתדר עם שני הקולות המחזיקים, וגם עם התו שאחריו.</p>
        <WhatFits title="תו חלש אחד" items={FITS} />
      </Section>

      <Section id="how" num="5.7" title="סדר עבודה">
        <ol>
          <li>מחליטים איזה קול יזוז.</li>
          <li>כותבים את הקולות החיצוניים. אם אחד מהם זז, מתחילים מהפעמות החזקות שלו.</li>
          <li>מוסיפים את הקול שנשאר, ובודקים שהוא מתאים לשני חצאי התיבה.</li>
          <li>ממלאים את התווים החלשים, ומחפשים אקורדים שאפשר להשלים.</li>
          <li>בודקים כל זוג לבדו.</li>
        </ol>
      </Section>

      <Section id="review" num="5.8" title="נקודות לחזרה">
        <div className="review-grid">
          <div className="review-chip"><b>פעמה חזקה</b>אקורד קונסוננטי, 5/3 או 6/3, מלא או חסר.</div>
          <div className="review-chip"><b>פעמה חלשה</b>עוברת, משלימה או מחליפה את האקורד.</div>
          <div className="review-chip"><b>דיסוננס</b>נבדק מול שני הקולות האחרים.</div>
          <div className="review-chip"><b>בס זז</b>בצעדים, או בתוך האקורד.</div>
          <div className="review-chip"><b>מקבילות</b>צמודות אסורות תמיד. בין פעמות חזקות יש הקלה לקול פנימי שזז.</div>
          <div className="review-chip"><b>סיום</b>הצליל המוביל בקול הזז או באחד המחזיקים.</div>
        </div>
      </Section>

      <Section id="drills" num="5.9" title="תרגול מהיר">
        <RichDrill title="מה קרה לאקורד?" list={CHORD_Q} />
        <RichDrill title="נסבל או אסור?" list={PAIRS_Q} />
      </Section>

      <CpWorkbookCta unitId="05" blurb="מקשיבים מי זז, מסמנים מה קורה לאקורד, כותבים קול זז וקול מחזיק, ומוצאים שגיאות." />

      <CpNextUnit current={5}>
        <b>הבא בתור - יחידה 6: סוג שלישי בשני קולות.</b> ארבעה תווים מול כל תו, ושפה חדשה של קישוטים.
      </CpNextUnit>
    </div>
  );
}
