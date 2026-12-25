import type { Question } from "../../components/Drill";
import { Callout, Section } from "../../components/ui";
import { Ages } from "../Ages";
import { Examples, Layers } from "../lesson";
import { RichDrill } from "../drill";
import { CpNextUnit, CpWorkbookCta } from "../links";
import { AGES, BRIDGE, DISSONANCE, DRESS, MEANING } from "./examples";

const TIME: Question[] = [
  { prompt: "סיום במאה ה־15: סקסטה בין שני קולות. לאן היא הולכת?", options: ["לאוקטבה", "לקוורטה", "לטרצה"], answer: "לאוקטבה", explain: "קול אחד עולה בצעד, והשני יורד בצעד." },
  { prompt: "במוטט של המאה ה־16, מה קורה כשקול אחד מגיע לתחנה?", options: ["קול אחר כבר ממשיך", "כולם נעצרים", "המקצב מוכפל"], answer: "קול אחר כבר ממשיך", explain: "כך הזרימה לא נשברת." },
  { prompt: "בפרלוד של באך כתוב קול אחד מפורק. מה מסתתר בו?", options: ["כמה קולות שזזים לאט", "מנגינה אחת", "חיקוי"], answer: "כמה קולות שזזים לאט", explain: "מחברים בין הצלילים שבאותו מקום בתבנית." },
  { prompt: "אצל ואגנר, מה קורה לרוב הקולות בין אקורד לאקורד?", options: ["זזים בחצי טון", "קופצים", "נשארים"], answer: "זזים בחצי טון", explain: "המהלך שמתחת פשוט וישן, והכרומטיקה ממלאת את הדרך." },
  { prompt: "סונטה קלאסית לפסנתר, ליווי של אקורדים מפורקים. מה מסתתר בו?", options: ["קולות שזזים בצעדים", "מנגינה שנייה", "קנון"], answer: "קולות שזזים בצעדים", explain: "האצבעות זזות מהר, הקולות לאט." },
  { prompt: "הלבשנו שלד אחד בארבע תקופות. מה נשאר קבוע?", options: ["הצעדים שמתחת", "המקצב", "הליווי"], answer: "הצעדים שמתחת", explain: "משתנה רק מה ששמים מסביב." },
];
const DISS: Question[] = [
  { prompt: "ספטימה מעל {5} נכנסת בקפיצה. מה עדיין חייב לקרות?", options: ["לרדת בצעד", "להיקשר", "לעלות"], answer: "לרדת בצעד", explain: "ההכנה נעלמה לפני הפתרון." },
  { prompt: "דיסוננס על הפעמה, בלי הכנה, שנפתר בצעד. מה שמו?", options: ["אפוג'טורה", "השהיה", "צליל עובר"], answer: "אפוג'טורה", explain: "להשהיה יש הכנה באותו צליל." },
  { prompt: "אותם שני קולות עליונים, ובס חדש מתחתיהם. מה יכול להשתנות?", options: ["התפקיד של כל צליל", "רק העוצמה", "כלום"], answer: "התפקיד של כל צליל", explain: "הבס קובע מה כל צליל מעליו." },
  { prompt: "המנגינה ממשיכה מעל המקום שבו הבס מתחיל מחדש. למה?", options: ["כדי לא לעצור את הזרימה", "זאת טעות", "כדי לקצר"], answer: "כדי לא לעצור את הזרימה", explain: "פרסל עשה את זה ב״קינת דידו״ מעל בס שחוזר שוב ושוב." },
  { prompt: "דיסוננס לאורך הדורות. מה נעלם קודם?", options: ["ההכנה", "הפתרון", "הבס"], answer: "ההכנה", explain: "אחריה המקום בתיבה, ורק בסוף הפתרון." },
  { prompt: "שני קולות מתחלפים: העליון עובר אל מתחת לתחתון. מה קורה לקווינטה?", options: ["הופכת לקוורטה", "הופכת לסקסטה", "נשארת קווינטה"], answer: "הופכת לקוורטה", explain: "לכן בפוגה נזהרים בקווינטות." },
];

export function Unit20() {
  return (
    <div>
      <div className="lesson-hero">
        <div className="unit-label">קונטרפונקט · יחידה 20</div>
        <h1>הובלת קולות לאורך הדורות</h1>
        <p className="lede">כמעט ארבע מאות וחמישים שנה, מלחנים שלא נשמעים דומים בכלל. ומתחת, אותם צעדים.</p>
      </div>

      <Section id="ages" num="20.1" title="ציר הזמן">
        <p>בחרו שנה, הקשיבו, ואז עברו לשלד. בכל תחנה חפשו מי זז בצעד ומי נשאר.</p>
        <Ages title="שבע תחנות" items={AGES} />
      </Section>

      <Section id="dress" num="20.2" title="שלד אחד, ארבעה סגנונות">
        <p>אותן חמש תיבות בדיוק, כמו שהיו יכולות להיכתב בארבע תקופות. מה שמשתנה הוא מה ששמים מסביב.</p>
        <Layers title="אותו מהלך" items={DRESS} />
      </Section>

      <Section id="dissonance" num="20.3" title="הדיסוננס משתחרר">
        <p>בכל דור נעלם עוד תנאי: קודם ההכנה, אחר כך המקום החלש, ובסוף גם הפתרון.</p>
        <Examples title="ארבעה שלבים" items={DISSONANCE} roll />
      </Section>

      <Section id="meaning" num="20.4" title="אותם צלילים, משמעות אחרת">
        <p>בקנונים ובפוגות אותו קו חוזר בסביבה חדשה. כשקול נוסף נכנס מתחתיו, הוא כבר לא אומר אותו דבר.</p>
        <Examples title="מי הבס?" items={MEANING} numbers="figures" />
      </Section>

      <Section id="bridge" num="20.5" title="לא לעצור יחד">
        <p>בס שחוזר על עצמו מחלק את המוזיקה לקטעים שווים. כדי שלא נרגיש תפרים, המנגינה עוברת מעליהם.</p>
        <Examples title="בס חוזר" items={BRIDGE} numbers={false} />
        <Callout label="להאזנה">
          <p style={{ margin: 0 }}>״קינת דידו״ של פרסל, מתוך ״דידו ואניאס״. נסו לשיר את הבס, ולשים לב איפה המנגינה נושמת.</p>
        </Callout>
      </Section>

      <Section id="how" num="20.6" title="איך מנתחים קטע חדש">
        <ol className="cp-how">
          <li>שרים את הבס, ואז את הקול העליון.</li>
          <li>משאירים צליל אחד או שניים לתיבה, אלה שמתחברים בצעדים.</li>
          <li>בודקים את המרווחים ביניהם. מה שלא מתאים הוא כנראה קישוט.</li>
          <li>מחפשים מהלך מוכר: דצימות, 7–6, חילופי קולות.</li>
          <li>חוזרים למוזיקה ושומעים מה המלחין הוסיף.</li>
        </ol>
      </Section>

      <Section id="review" num="20.7" title="נקודות לחזרה">
        <div className="review-grid">
          <div className="review-chip"><b>רנסנס</b>קווים שווים, סיומים שמתחברים.</div>
          <div className="review-chip"><b>בארוק</b>הבס נותן כיוון, והקו מחביא כמה קולות.</div>
          <div className="review-chip"><b>קלאסי</b>מנגינה למעלה, הקונטרפונקט בתוך הליווי.</div>
          <div className="review-chip"><b>רומנטי</b>אותם מהלכים, ממולאים בחצאי טונים.</div>
          <div className="review-chip"><b>דיסוננס</b>קודם נעלמת ההכנה, ורק בסוף הפתרון.</div>
          <div className="review-chip"><b>הבס</b>קובע מה כל צליל אומר.</div>
        </div>
      </Section>

      <Section id="drills" num="20.8" title="תרגול מהיר">
        <RichDrill title="תקופות" list={TIME} />
        <RichDrill title="מה השתנה" list={DISS} />
      </Section>

      <CpWorkbookCta unitId="20" blurb="מזהים תקופה באוזן, מוצאים שלד מתחת לקישוטים, וכותבים אותו בעצמכם." />

      <CpNextUnit current={20}>
        <b>סוף הספר.</b> התחלנו בקו אחד מעל כלום, וסיימנו בוואגנר. מכאן, קחו יצירה שאתם אוהבים ונסו עליה את אותם כלים.
      </CpNextUnit>
    </div>
  );
}
