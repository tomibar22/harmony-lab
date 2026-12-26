import type { Question } from "../../components/Drill";
import { Callout, Deg, Section } from "../../components/ui";
import { Examples, Layers } from "../lesson";
import { RichDrill } from "../drill";
import { CpNextUnit, CpWorkbookCta } from "../links";
import { EXCHANGE, FIFTHS, LONG, ONE, TENTHS, TYPES } from "./examples";

const S = ({ children }: { children: string }) => <span dir="ltr">{children}</span>;

const ROLE: Question[] = [
  { prompt: "הבס: דו–רה–מי. מה תפקיד האקורד שמעל רה?", options: ["עובר", "שכן", "תחנה"], answer: "עובר", explain: "רה מחבר בצעדים שתי צורות של דו מז׳ור." },
  { prompt: "הבס: סול–פה♯–סול. מה תפקיד האקורד שמעל פה♯?", options: ["שכן", "עובר", "תחנה"], answer: "שכן", explain: "הבס יורד צעד וחוזר לאותו צליל." },
  { prompt: "הבס קופץ מ־{2} ל־{5} ומשם ל־{1}, בסוף פרזה. מה תפקיד האקורד על {5}?", options: ["תחנה", "שכן", "עובר"], answer: "תחנה", explain: "קפיצה בבס לקראת סיום היא מהלך הרמוני, לא דרך בתוך אקורד." },
  { prompt: "איזה אקורד דומיננטה הוא בדרך כלל שכן?", options: ["זה שהצליל המוביל בבס שלו", "זה ש־{5} בבס שלו"], answer: "זה שהצליל המוביל בבס שלו", explain: "כשהבס על הצליל המוביל הוא זז רק צעד מהטוניקה וחזרה." },
  { prompt: "הבס עומד על דו. מעליו מי וסול עולים לפה ולה, וחוזרים. מה זה?", options: ["שכנים מעל בס עומד", "תחנה חדשה", "חילופי קולות"], answer: "שכנים מעל בס עומד", explain: "הבס לא זז, אז גם ההרמוניה לא באמת זזה." },
  { prompt: "הבס: דו–רה–מי–פה–סול–דו. איפה התחנה שלפני הסיום?", options: ["סול", "רה", "מי"], answer: "סול", explain: "עד סול הבס צועד. משם הוא קופץ הביתה." },
];
const SWAP: Question[] = [
  { prompt: "סופרן: מי–רה–דו. איזה בס יוצר חילופי קולות?", options: ["דו–רה–מי", "דו–סי–דו", "מי–רה–דו"], answer: "דו–רה–מי", explain: "כל קול מסיים על הצליל שממנו התחיל השני." },
  { prompt: "מה קורה להרמוניה בזמן חילופי קולות?", options: ["היא נשארת", "היא מתחלפת", "היא נעלמת"], answer: "היא נשארת", explain: "אותם צלילים, רק בקולות אחרים." },
  { prompt: "שני שכנים נפגשים לרגע ויוצרים קווינטות מקבילות. מה עושים?", options: ["בודקים את השלד", "תמיד מתקנים", "מוחקים את הבס"], answer: "בודקים את השלד", explain: "אם אין מקבילות בשלד, זה קישוט ואפשר להשאיר." },
  { prompt: "סופרן: סול–פה–מי. איזה בס יוצר חילופי קולות?", options: ["מי–פה–סול", "דו–רה–מי", "סול–פה–מי"], answer: "מי–פה–סול", explain: "הבס מתחיל איפה שהסופרן מסיים, וההפך." },
  { prompt: "קווינטות מקבילות נמצאות בשלד עצמו, והקישוט מכסה אותן. זה מספיק?", options: ["כן", "לא"], answer: "לא", explain: "שומעים אותן גם מתחת לקישוט." },
  { prompt: "מוטיב חוזר שש פעמים, כל פעם צעד נמוך יותר. מה שומעים?", options: ["מהלך אחד ארוך", "שש תחנות", "שש פרזות"], answer: "מהלך אחד ארוך", explain: "החזרה נותנת כיוון, והאוזן מחכה לסוף." },
];

export function Unit14() {
  return (
    <div>
      <div className="lesson-hero">
        <div className="unit-label">קונטרפונקט · יחידה 14</div>
        <h1>קונטרפונקט בתוך אקורד</h1>
        <p className="lede">אקורד אחד יכול להימשך תיבות שלמות. מה שממלא אותן הוא תנועה של קולות.</p>
      </div>

      <Section id="one" num="14.1" title="אקורד אחד, הרבה תנועה">
        <p>במוזיקה לא כל אקורד הוא מהלך חדש. חלק מהאקורדים רק מאריכים אקורד שכבר נשמע.</p>
        <Layers title="חמש תיבות של דו מז׳ור" items={ONE} />
      </Section>

      <Section id="exchange" num="14.2" title="חילופי קולות">
        <p>
          הדרך היעילה ביותר להאריך אקורד: שני קולות מחליפים ביניהם צלילים. אחד עולה, השני יורד, וההרמוניה לא משתנה. בציור רואים
          איך הם נעים זה מול זה.
        </p>
        <Examples title="מי למטה, מי למעלה" items={EXCHANGE} roll />
      </Section>

      <Section id="types" num="14.3" title="אקורד עובר, אקורד שכן">
        <p>
          צלילים עוברים ושכנים אתם כבר מכירים. כשכמה קולות עושים את זה יחד נוצר <strong>אקורד עובר</strong> או{" "}
          <strong>אקורד שכן</strong>. את התפקיד קובעים לפי הבס.
        </p>
        <Examples title="ארבע דרכים להאריך אקורד" items={TYPES} />
      </Section>

      <Section id="long" num="14.4" title="תחנות ודרך">
        <p>
          כדי להבין פרזה מפרידים בין אקורדים שהם תחנות לאקורדים שהם הדרך. התחנות יוצרות את המהלך ההרמוני, למשל{" "}
          <Deg n="1" />–<Deg n="4" />–<Deg n="5" />–<Deg n="1" /> בבס.
        </p>
        <Layers title="מה תחנה ומה דרך" items={LONG} />
        <Callout label="איך מחליטים">
          <p style={{ margin: 0 }}>
            האקורד נמצא בין שתי הופעות של אותו אקורד, והבס זז אליו וממנו בצעד? כנראה זאת דרך. הבס קופץ, ויוצאים למקום חדש? כנראה
            תחנה.
          </p>
        </Callout>
      </Section>

      <Section id="repeat" num="14.5" title="חזרה">
        <p>אותו רעיון שחוזר בגובה אחר נותן כיוון למהלך ארוך. לכן מותר במוזיקה מה שבתרגיל היה מונוטוני, כמו הרבה דצימות ברצף.</p>
        <Layers title="שש תחנות קטנות, אקורד אחד" items={TENTHS} />
      </Section>

      <Section id="fifths" num="14.6" title="קווינטות ואוקטבות בהקשר">
        <p>
          האיסור על מקבילות נשאר, אבל הוא חל על השלד. מקבילות קצרות שנוצרות בין קישוטים לא מפריעות. מקבילות שנמצאות בשלד נשמעות גם
          אם מקשטים אותן.
        </p>
        <Layers title="שלושה מקרים" items={FIFTHS} />
      </Section>

      <Section id="review" num="14.7" title="נקודות לחזרה">
        <div className="review-grid">
          <div className="review-chip"><b>חילופי קולות</b>אותו אקורד, צלילים שמחליפים קול.</div>
          <div className="review-chip"><b>אקורד עובר</b>הבס מחבר שני צלילים בצעדים.</div>
          <div className="review-chip"><b>אקורד שכן</b>הבס זז צעד וחוזר.</div>
          <div className="review-chip"><b>תחנה</b>אקורד שמתחיל מהלך חדש.</div>
          <div className="review-chip"><b>חזרה</b>נותנת כיוון למהלך ארוך.</div>
          <div className="review-chip"><b>מקבילות</b>בודקים בשלד. <S>5–6</S> שובר אותן.</div>
        </div>
      </Section>

      <Section id="drills" num="14.8" title="תרגול מהיר">
        <RichDrill title="תחנה או דרך" list={ROLE} />
        <RichDrill title="חילופים ומקבילות" list={SWAP} />
      </Section>

      <CpWorkbookCta unitId="14" blurb="מזהים אקורדים עוברים ושכנים, כותבים חילופי קולות ובס שמאריך אקורד, ובודקים אם קווינטות הן בעיה." />

      <CpNextUnit current={14}>
        מאיפה מגיעים הצלילים שמחוץ לסולם.
      </CpNextUnit>
    </div>
  );
}
