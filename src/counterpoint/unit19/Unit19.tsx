import type { Question } from "../../components/Drill";
import { Callout, Section } from "../../components/ui";
import { Examples } from "../lesson";
import { RichDrill } from "../drill";
import { Echoes, Stages, Weave } from "../Echo";
import { CpNextUnit, CpWorkbookCta } from "../links";
import { ECHO, KIND, LONG, MUSIC, SEQ, STAGES, WEAVE } from "./examples";

const RHYTHM: Question[] = [
  { prompt: "הקול העליון מחזיק חצי מנוקד. מה עושה הקול השני?", options: ["זז", "מחזיק גם", "שותק"], answer: "זז", explain: "תמיד לפחות אחד מהם מסמן את הפעמה." },
  { prompt: "באיזו פעמה מתחיל חצי מנוקד?", options: ["בראשונה", "בשנייה", "בכל רבע"], answer: "בראשונה", explain: "ואחריו רבע, או שתי שמיניות." },
  { prompt: "שני הקולות נכנסים יחד ברבע השני. מה צריך להיות ביניהם?", options: ["קונסוננס", "דיסוננס עובר", "לא משנה"], answer: "קונסוננס", explain: "צלילים שזזים יחד מתאימים זה לזה." },
  { prompt: "כמה קולות יכולים להיכנס לתיבה בקשת?", options: ["אחד", "שניהם", "אף אחד"], answer: "אחד", explain: "השני מסמן את הפעמה הראשונה." },
  { prompt: "שני הקולות עומדים יחד על תו ארוך באמצע הקטע. מה קורה?", options: ["התנועה נעצרת", "מתחיל חיקוי", "נוצרת השהיה"], answer: "התנועה נעצרת", explain: "שומרים את זה לסוף." },
  { prompt: "הקול העליון נכנס לתיבה בקשת. מה עושה התחתון בפעמה הראשונה?", options: ["נכנס בצליל חדש", "נכנס גם הוא בקשת", "שותק"], answer: "נכנס בצליל חדש", explain: "מישהו צריך לסמן את הפעמה." },
];
const IMITATE: Question[] = [
  { prompt: "הקול השני נכנס אחרי ארבעה צלילים. כמה הוא צריך לחקות, לפחות?", options: ["ארבעה", "שניים", "עד הסוף"], answer: "ארבעה", explain: "את כל מה שנשמע לפני שנכנס." },
  { prompt: "אותו קול חוזר על הרעיון שלו צעד למעלה. מה זה?", options: ["סקוונצה", "חיקוי", "קנון"], answer: "סקוונצה", explain: "בחיקוי יש קול שני." },
  { prompt: "הקול הראשון עולה בטרצה גדולה, והשני בטרצה קטנה. איזה חיקוי זה?", options: ["חופשי", "מדויק", "לא חיקוי"], answer: "חופשי", explain: "אותו מספר צעדים, גודל אחר." },
  { prompt: "הנושא קופץ מ־{1} ל־{5}. לאן קופצת תשובה טונלית?", options: ["מ־{5} ל־{1}", "מ־{5} ל־{2}", "מ־{1} ל־{4}"], answer: "מ־{5} ל־{1}", explain: "הטוניקה והדומיננטה מתחלפות." },
  { prompt: "חיקוי שנמשך עד סוף הקטע נקרא", options: ["קנון", "סקוונצה", "פוגה"], answer: "קנון", explain: "בפוגה מחקים רק את הנושא, וההמשך חופשי." },
  { prompt: "הנושא: דו–רה–מי. החיקוי מתחיל מסול, והוא מדויק. מה הצלילים?", options: ["סול–לה–סי", "סול–פה–מי", "סול–לה–סי♭"], answer: "סול–לה–סי", explain: "שני טונים שלמים, כמו במקור." },
];

export function Unit19() {
  return (
    <div>
      <div className="lesson-hero">
        <div className="unit-label">קונטרפונקט · יחידה 19</div>
        <h1>חיקוי בשני קווים פורחים</h1>
        <p className="lede">שני קולות חופשיים לגמרי. קודם לומדים לא לזוז תמיד יחד, ואז לחזור זה אחרי זה.</p>
      </div>

      <Section id="weave" num="19.1" title="מי זז עכשיו?">
        <p>כששני הקולות במין החמישי, המקצב מתחלק ביניהם. אחד מאריך והשני ממשיך, וההפך.</p>
        <Weave title="שני קווים, זרם אחד" items={WEAVE} />
      </Section>

      <Section id="long" num="19.2" title="תווים ארוכים יותר">
        <p>בקו יחיד תו ארוך עצר את הכול. עכשיו יש מי שממשיך לזוז, ולכן מותר גם חצי מנוקד.</p>
        <Examples title="להחזיק ולזוז" items={LONG} roll />
        <Callout label="שני כללים">
          <p style={{ margin: 0 }}>צלילים שנכנסים יחד מתאימים זה לזה, ורק קול אחד בכל פעם נכנס לתיבה בקשת.</p>
        </Callout>
      </Section>

      <Section id="imitation" num="19.3" title="קול שני חוזר על הראשון">
        <p>קול אחד מתחיל לבד. השני נכנס אחריו וחוזר על אותו רעיון, לפחות על כל מה שכבר נשמע.</p>
        <Echoes title="המקור וההעתק" items={ECHO} />
        <p>ככה בונים את זה, שלב אחרי שלב:</p>
        <Stages title="מרעיון לקטע" item={STAGES} />
      </Section>

      <Section id="kinds" num="19.4" title="מדויק, חופשי, טונלי">
        <p>במרחקים מסוימים אי אפשר להעתיק כל מרווח בלי לצאת מהסולם. לרוב לא צריך. מספיק שהכיוון, המקצב ומספר הצעדים נשמרים.</p>
        <Echoes title="כמה זה דומה?" items={KIND} />
      </Section>

      <Section id="sequence" num="19.5" title="חיקוי או סקוונצה?">
        <p>בשניהם רעיון חוזר בגובה אחר. ההבדל הוא מי אומר אותו.</p>
        <Examples title="קול אחד או שניים" items={SEQ} />
      </Section>

      <Section id="music" num="19.6" title="אותו דבר במוזיקה">
        <p>חיקוי נמצא בכל מקום: בשרשרת השהיות, בפסנתר לשתי ידיים, ובשיר שילדים שרים במעגל.</p>
        <Echoes title="שלושה חיקויים" items={MUSIC} />
      </Section>

      <Section id="review" num="19.7" title="נקודות לחזרה">
        <div className="review-grid">
          <div className="review-chip"><b>מקצב משלים</b>אחד מאריך, השני זז.</div>
          <div className="review-chip"><b>נכנסים יחד</b>מתאימים זה לזה.</div>
          <div className="review-chip"><b>חיקוי</b>לפחות עד הכניסה של הקול השני.</div>
          <div className="review-chip"><b>חופשי</b>אותם צעדים, לא בהכרח אותו גודל.</div>
          <div className="review-chip"><b>תשובה טונלית</b>הטוניקה והדומיננטה מתחלפות.</div>
          <div className="review-chip"><b>סקוונצה</b>חזרה באותו קול.</div>
        </div>
      </Section>

      <Section id="drills" num="19.8" title="תרגול מהיר">
        <RichDrill title="מקצב" list={RHYTHM} />
        <RichDrill title="חיקוי" list={IMITATE} />
      </Section>

      <CpWorkbookCta unitId="19" blurb="מזהים חיקוי באוזן, מסמנים עד איפה הוא נמשך, עונים לקול נתון, ובסוף כותבים קטע שלם לשני קולות." />

      <CpNextUnit current={19}>
        <b>הבא בתור - יחידה 20: הובלת קולות לאורך הדורות.</b> אותם עקרונות במוזיקה מתקופות שונות.
      </CpNextUnit>
    </div>
  );
}
