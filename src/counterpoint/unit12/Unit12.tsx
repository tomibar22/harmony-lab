import type { Question } from "../../components/Drill";
import { Callout, Section } from "../../components/ui";
import { RichDrill } from "../drill";
import { Examples, Layers } from "../lesson";
import { CpNextUnit, CpWorkbookCta } from "../links";
import { CHAINS, FIRST, RHYTHM, SPECIES } from "./examples";

const MAIN: Question[] = [
  { prompt: "דו–רה–מי ברבעים, מעל בס דו שעומד במקום. מה תפקיד רה?", options: ["צליל עובר", "צליל עיקרי", "השהיה"], answer: "צליל עובר", explain: "רה לא שייך לאקורד דו, והוא מחבר בצעדים שני צלילים ששייכים אליו." },
  { prompt: "אותו דו–רה–מי, אבל הבס זז דו–סי–דו. מה תפקיד רה עכשיו?", options: ["צליל עיקרי", "צליל עובר", "שכן"], answer: "צליל עיקרי", explain: "רה הוא טרצה (דצימה) מעל סי. יש לו קונסוננס משלו." },
  { prompt: "הצליל הגבוה ביותר בתיבה הוא תמיד הצליל העיקרי.", options: ["לא נכון", "נכון"], answer: "לא נכון", explain: "לפעמים הוא רק שכן, או צליל אחר של האקורד." },
  { prompt: "הצליל על הפעמה החזקה הוא תמיד הצליל העיקרי.", options: ["לא נכון", "נכון"], answer: "לא נכון", explain: "השהיה עומדת על הפעמה, והעיקרי הוא הפתרון שלה." },
];
const SEE: Question[] = [
  { prompt: "קטע מהיר בחלקי שש־עשרה, ובכל תיבה הקו מסתובב סביב צליל אחד. מה המין?", options: ["ראשון", "שלישי", "חמישי"], answer: "ראשון", explain: "סופרים את הצלילים העיקריים, לא את התווים." },
  { prompt: "מה מורידים קודם כשמחפשים שלד?", options: ["שכנים ועוברים", "את הבס", "צלילים ארוכים"], answer: "שכנים ועוברים", explain: "אחריהם קפיצות בתוך האקורד, ובסוף נשאר צליל אחד לאקורד." },
  { prompt: "קווינטה, סקסטה, קווינטה, סקסטה, והכול עולה. מה הסקסטות עושות?", options: ["מפרידות בין הקווינטות", "מקשטות בלבד", "מסיימות פרזה"], answer: "מפרידות בין הקווינטות", explain: "בלעדיהן היו נשארות קווינטות מקבילות." },
];

export function Unit12() {
  return (
    <div>
      <div className="lesson-hero">
        <div className="unit-label">קונטרפונקט · יחידה 12</div>
        <h1>המינים בתוך יצירה</h1>
        <p className="lede">מתחת למוזיקה עם הרבה תווים יש לרוב שני קווים פשוטים. ביחידה הזאת לומדים למצוא אותם.</p>
      </div>

      <Section id="skeleton" num="12.1" title="שלד ומעטפת">
        <p>
          לא כל הצלילים חשובים באותה מידה. חלקם נושאים את הקו, והשאר מקשטים אותם. הצלילים העיקריים הם ה<strong>שלד</strong>, וכל מה
          שסביבם הוא ה<strong>מעטפת</strong>.
        </p>
        <Layers title="מהמוזיקה אל השלד" items={FIRST} />
      </Section>

      <Section id="how" num="12.2" title="איך מוצאים">
        <ol>
          <li>מסמנים איפה האקורד מתחלף.</li>
          <li>מורידים שכנים וצלילים עוברים.</li>
          <li>מורידים קפיצות בתוך האקורד.</li>
          <li>ממה שנשאר, בוחרים קו שנע בעיקר בצעדים ונשמע טוב עם הבס.</li>
        </ol>
        <Callout label="לשים לב">
          <p style={{ margin: 0 }}>העיקרי הוא לא תמיד הצליל הראשון בתיבה, ולא תמיד הגבוה ביותר. האוזן מחליטה: אם השלד נשמע כמו הקטע, הוא טוב.</p>
        </Callout>
      </Section>

      <Section id="species" num="12.3" title="ארבעת המינים במוזיקה">
        <p>סופרים כמה צלילים עיקריים יש מול כל צליל בבס. כמות התווים והמהירות לא משנות.</p>
        <Layers title="ארבעה קטעים, ארבעה מינים" items={SPECIES} />
      </Section>

      <Section id="chains" num="12.4" title="סקוונצות">
        <p>במוזיקה חוזרים על אותו רעיון בגובה אחר. שתי הסקוונצות הנפוצות הן מינים שכבר הכרתם, בשלושה קולות.</p>
        <Layers title="עולה ויורדת" items={CHAINS} />
      </Section>

      <Section id="chord" num="12.5" title="האקורד קובע">
        <p>אותה מלודיה, שלוש פעמים. מה שמשתנה הוא רק כמה מהר מתחלפים האקורדים, ואיתם משתנים הצלילים העיקריים.</p>
        <Examples title="אותה מלודיה, קצב אקורדים אחר" items={RHYTHM} numbers={false} />
      </Section>

      <Section id="review" num="12.6" title="נקודות לחזרה">
        <div className="review-grid">
          <div className="review-chip"><b>שלד</b>הצלילים שנושאים את הקו.</div>
          <div className="review-chip"><b>מעטפת</b>שכנים, עוברים, קפיצות באקורד.</div>
          <div className="review-chip"><b>איזה מין</b>סופרים צלילים עיקריים, לא תווים.</div>
          <div className="review-chip"><b>סקוונצה עולה</b>קווינטה וסקסטה לסירוגין.</div>
          <div className="review-chip"><b>סקוונצה יורדת</b>שרשרת של השהיות.</div>
          <div className="review-chip"><b>קצב האקורדים</b>הוא קובע מה עיקרי.</div>
        </div>
      </Section>

      <Section id="drills" num="12.7" title="תרגול מהיר">
        <RichDrill title="עיקרי או קישוט" list={MAIN} />
        <RichDrill title="מה רואים בקטע" list={SEE} />
      </Section>

      <CpWorkbookCta unitId="12" blurb="מזהים מינים באוזן, מוצאים את השלד של קטע, כותבים אותו, ואז מקשטים שלד משלכם." />

      <CpNextUnit current={12}>
        <b>הבא בתור - יחידה 13: קווים שמתרחבים.</b> איך קו אחד נשמע כמו שניים.
      </CpNextUnit>
    </div>
  );
}
