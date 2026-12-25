import type { Question } from "../../components/Drill";
import { Callout, Section } from "../../components/ui";
import { RichDrill } from "../drill";
import { Examples, Layers } from "../lesson";
import { CpNextUnit, CpWorkbookCta } from "../links";
import { CHAIN, HIDDEN, INNER, JUMPS, OCTAVE, UNFOLD } from "./examples";

const S = ({ children }: { children: string }) => <span dir="ltr">{children}</span>;

const VOICES: Question[] = [
  { prompt: "קו קופץ שוב ושוב בין שני אזורים. מה בודקים קודם?", options: ["אם כל אזור ממשיך בצעדים", "אם הקפיצות גדולות", "אם יש שיא אחד"], answer: "אם כל אזור ממשיך בצעדים", explain: "אם הצלילים הגבוהים ממשיכים זה את זה, וגם הנמוכים, אלה שני קולות." },
  { prompt: "בקו אחד: מי, סול נמוך, רה, סול נמוך, דו, מי נמוך. מה הקול העליון?", options: ["מי–רה–דו", "סול–סול–מי", "מי–סול–רה"], answer: "מי–רה–דו", explain: "הצלילים הגבוהים יורדים בצעדים. סול, סול ומי הם הקול שמתחת." },
  { prompt: "הקו יורד בכל תיבה מסול לרה, וחוזר לסול. לאן הולך הקול העליון?", options: ["הוא נשאר על סול", "הוא יורד", "הוא עולה"], answer: "הוא נשאר על סול", explain: "הירידה היא דרך אל הקול הפנימי. הקול העליון לא זז." },
];
const OCT: Question[] = [
  { prompt: "דו עולה לסי שמעליו. איזה צעד זה, אם מורידים את סי אוקטבה?", options: ["סקונדה למטה", "סקונדה למעלה", "טרצה"], answer: "סקונדה למטה", explain: "ספטימה למעלה היא סקונדה למטה שהוחלפה בה אוקטבה." },
  { prompt: "דו קופץ נונה למעלה, אל רה. איזה צעד זה?", options: ["סקונדה למעלה", "סקונדה למטה", "קווינטה"], answer: "סקונדה למעלה", explain: "נונה היא סקונדה ועוד אוקטבה. הכיוון נשאר." },
  { prompt: "ספטימה מלודית על הפעמה החזקה. איזה הסבר הכי סביר?", options: ["השהיה בין שני קולות", "טעות", "סוף פרזה"], answer: "השהיה בין שני קולות", explain: "הצליל העליון נשאר מהתיבה הקודמת, והקול התחתון זז מתחתיו." },
];

export function Unit13() {
  return (
    <div>
      <div className="lesson-hero">
        <div className="unit-label">קונטרפונקט · יחידה 13</div>
        <h1>קווים שמתרחבים</h1>
        <p className="lede">איך כלי שמנגן תו אחד בכל פעם נשמע כמו שניים או שלושה.</p>
      </div>

      <Section id="hidden" num="13.1" title="קו אחד, שני קולות">
        <p>כשקו קופץ בין שני גבהים, האוזן מחברת גבוהים לגבוהים ונמוכים לנמוכים. ככה נוצרים שני קולות בתוך קו אחד.</p>
        <Layers title="מפרקים את הקו" items={HIDDEN} />
      </Section>

      <Section id="unfold" num="13.2" title="פריסה">
        <p>
          הדרך הפשוטה ביותר ליצור קו כזה: לוקחים מרווח של שני קולות, ומנגנים את הצלילים שלו זה אחר זה. זאת <strong>פריסה</strong>.
        </p>
        <Examples title="אותם צלילים, ארבע דרכים" items={UNFOLD} />
      </Section>

      <Section id="octave" num="13.3" title="החלפת אוקטבה">
        <p>צליל יכול לעבור לאוקטבה אחרת ולהישאר באותו קו. סקונדה הופכת לספטימה או לנונה, אבל התפקיד שלה לא משתנה.</p>
        <Examples title="מי–רה–דו" items={OCTAVE} numbers={false} />
        <Layers title="קו שמתפזר על שתי אוקטבות" items={JUMPS} />
      </Section>

      <Section id="inner" num="13.4" title="מקול לקול">
        <p>מלודיה יכולה לרדת אל הקול הפנימי ולחזור. ולפעמים קורה ההפך: צליל פנימי קופץ אל מעל המלודיה.</p>
        <Layers title="בין העליון לפנימי" items={INNER} />
        <Callout label="לשים לב">
          <p style={{ margin: 0 }}>הצליל הגבוה ביותר הוא לא תמיד הקול העליון. בודקים מאיפה הוא בא ולאן הוא ממשיך.</p>
        </Callout>
      </Section>

      <Section id="chain" num="13.5" title="סקוונצה בקו אחד">
        <p>
          גם שרשרת <S>7–6</S> ושרשרת <S>5–6</S> אפשר לכתוב בקו אחד. הקפיצות הדיסוננטיות נשמעות טבעיות, כי הן באות מהשהיות.
        </p>
        <Layers title="שתי שרשראות" items={CHAIN} />
      </Section>

      <Section id="how" num="13.6" title="איך מפרקים קו">
        <ol>
          <li>מורידים שכנים וצלילים עוברים.</li>
          <li>מחברים כל צליל אל הצליל הקרוב אליו בתיבה הבאה.</li>
          <li>אם צליל נשאר בלי המשך קרוב, מחפשים אותו באוקטבה אחרת.</li>
          <li>בודקים את הקולות יחד, כמו תרגיל רגיל.</li>
        </ol>
      </Section>

      <Section id="review" num="13.7" title="נקודות לחזרה">
        <div className="review-grid">
          <div className="review-chip"><b>פריסה</b>מרווח שמנוגן צליל אחרי צליל.</div>
          <div className="review-chip"><b>ספטימה ונונה</b>סקונדה שהוחלפה בה אוקטבה.</div>
          <div className="review-chip"><b>אל הקול הפנימי</b>הקו יורד, הקול העליון נשאר.</div>
          <div className="review-chip"><b>צליל גבוה</b>לפעמים בא מהקול הפנימי.</div>
          <div className="review-chip"><b>ספטימה על הפעמה</b>לרוב השהיה נסתרת.</div>
          <div className="review-chip"><b>בדיקה</b>הקולות תקינים גם לבד.</div>
        </div>
      </Section>

      <Section id="drills" num="13.8" title="תרגול מהיר">
        <RichDrill title="איזה קול" list={VOICES} />
        <RichDrill title="אוקטבות ודיסוננסים" list={OCT} />
      </Section>

      <CpWorkbookCta unitId="13" blurb="שומעים כמה קולות יש בקו, מפרקים אותו, מחזירים צלילים לאוקטבה שלהם, ומאחדים שני קולות לקו אחד." />

      <CpNextUnit current={13}>
        <b>הבא בתור - יחידה 14: קונטרפונקט בתוך אקורד.</b> איך אקורד אחד נמשך תיבות שלמות ולא משעמם.
      </CpNextUnit>
    </div>
  );
}
