import type { Question } from "../../components/Drill";
import { Callout, Section } from "../../components/ui";
import { Examples, Layers } from "../lesson";
import { RichDrill } from "../drill";
import { CpNextUnit, CpWorkbookCta } from "../links";
import { Pairs } from "../Pairs";
import { FAST, MUSIC, PAIRS, THREES, TIED, TWOS } from "./examples";

const WHO: Question[] = [
  { prompt: "שני קולות בחצאים מעל קאנטוס. בפעמה השנייה שניהם דיסוננסים מולו. מתי זה עובד?", options: ["כששניהם עוברים ומתאימים זה לזה", "כשאחד מהם קופץ", "אף פעם"], answer: "כששניהם עוברים ומתאימים זה לזה", explain: "למשל בטרצות או בסקסטות מקבילות." },
  { prompt: "רבע יוצר סקונדה מול החצי שבקול השני. מה הכלל?", options: ["נכנסים ויוצאים בצעד", "אסור", "אין כלל"], answer: "נכנסים ויוצאים בצעד", explain: "הקול המהיר אחראי גם לדיסוננסים מול הקול האיטי ממנו." },
  { prompt: "סינקופה וחצאים. איפה התיבה נחה?", options: ["בפעמה השנייה", "בפעמה הראשונה", "לא נחה"], answer: "בפעמה השנייה", explain: "בראשונה ההשהיה, בשנייה הפתרון." },
  { prompt: "סינקופה וחצאים. איזה קול מוותר על צלילים עוברים?", options: ["החצאים", "הסינקופה", "שניהם"], answer: "החצאים", explain: "אחרת לא יישאר בתיבה רגע קונסוננטי." },
  { prompt: "סינקופה ורבעים. איפה חייב להיות אקורד נקי?", options: ["ברבע השלישי או הרביעי", "רק ברבע הראשון", "בכל הרבעים"], answer: "ברבע השלישי או הרביעי", explain: "אחרי שההשהיה נפתרת צריך רגע אחד של מנוחה." },
];
const FIFTH: Question[] = [
  { prompt: "סול ודו בשני הקולות העליונים, ומתחתם מי בבס. הקוורטה ביניהם היא בעיה?", options: ["לא", "כן"], answer: "לא", explain: "הבס מסביר אותה." },
  { prompt: "שכן דיסוננטי ומיד אחריו עוד דיסוננס. למה לא?", options: ["השכן צריך קונסוננס משני צדדיו", "שכן תמיד אסור", "כי זה מהיר מדי"], answer: "השכן צריך קונסוננס משני צדדיו", explain: "בלי מקום לחזור אליו לא שומעים שהוא קישוט." },
  { prompt: "דו נשאר מעל רה ונפתר לסי, והבס קופץ מרה לסול. איזה מהלך זה?", options: ["{2-5} בבס", "{5-1} בבס", "{4-1} בבס"], answer: "{2-5} בבס", explain: "ההשהיה נפתרת בדיוק כשהבס מגיע לדומיננטה." },
];

export function Unit18() {
  return (
    <div>
      <div className="lesson-hero">
        <div className="unit-label">קונטרפונקט · יחידה 18</div>
        <h1>מינים משולבים</h1>
        <p className="lede">שני קולות זזים מעל קאנטוס, כל אחד במין שלו. עכשיו הם צריכים להקשיב גם זה לזה.</p>
      </div>

      <Section id="pairs" num="18.1" title="שלושה קולות, שלושה זוגות">
        <p>מול הקאנטוס לא השתנה כלום: כל קול שומר על הכללים של המין שלו. החדש הוא הזוג השלישי, שני הקולות הנעים.</p>
        <Pairs title="לשמוע כל זוג לבד" items={PAIRS} />
      </Section>

      <Section id="twos" num="18.2" title="חצאים מול חצאים">
        <p>שני הקולות מחליפים צליל באותו רגע. לכן ביניהם הם כמו מין ראשון: תמיד קונסוננס, גם כשהם עוברים.</p>
        <Examples title="הפעמה השנייה" items={TWOS} />
      </Section>

      <Section id="threes" num="18.3" title="חצאים מול רבעים">
        <p>הקול המהיר הוא האחראי. לכל דיסוננס, מול הקאנטוס או מול החצאים, הוא נכנס בצעד ויוצא בצעד.</p>
        <Examples title="ארבעה מצבים" items={THREES} roll />
      </Section>

      <Section id="tied" num="18.4" title="סינקופה מול חצאים">
        <p>הסינקופה יוצרת מתח בפעמה הראשונה. כדי שיהיה לאן להיפתר, החצאים מוותרים על הצליל העובר, והפעמה השנייה קונסוננטית כולה.</p>
        <Examples title="מתח ומנוחה" items={TIED} />
      </Section>

      <Section id="fast" num="18.5" title="סינקופה מול רבעים">
        <p>הרבעים חופשיים יותר. מספיק רגע אחד של מנוחה אחרי שההשהיה נפתרה, ברבע השלישי או הרביעי.</p>
        <Examples title="איפה נחים" items={FAST} roll />
        <Callout label="שימו לב">
          <p style={{ margin: 0 }}>אל תשמיעו את צליל הפתרון לפני הזמן בקול אחר. הוא גונב להשהיה את הסוף.</p>
        </Callout>
      </Section>

      <Section id="music" num="18.6" title="אותו דבר במוזיקה">
        <p>טריו־סונטות בארוקיות מלאות בשילוב הזה: קול אחד מתעכב, הבס הולך, והקול האמצעי מחזיק.</p>
        <Layers title="מהמוזיקה אל התרגיל" items={MUSIC} />
      </Section>

      <Section id="review" num="18.7" title="נקודות לחזרה">
        <div className="review-grid">
          <div className="review-chip"><b>מול הקאנטוס</b>כל קול לפי המין שלו.</div>
          <div className="review-chip"><b>זזים יחד</b>שני הקולות מתאימים זה לזה.</div>
          <div className="review-chip"><b>מהירויות שונות</b>הקול המהיר נכנס ויוצא בצעד.</div>
          <div className="review-chip"><b>סינקופה וחצאים</b>הפעמה השנייה קונסוננטית כולה.</div>
          <div className="review-chip"><b>סינקופה ורבעים</b>מנוחה ברבע השלישי או הרביעי.</div>
          <div className="review-chip"><b>קוורטה למעלה</b>בסדר, כשיש בס מתחת.</div>
        </div>
      </Section>

      <Section id="drills" num="18.8" title="תרגול מהיר">
        <RichDrill title="מה מותר" list={WHO} />
        <RichDrill title="מקרים" list={FIFTH} />
      </Section>

      <CpWorkbookCta unitId="18" blurb="מזהים מול מי הדיסוננס, מתקנים, משלימים קול בכל שילוב, ובסוף כותבים את שני הקולות." />

      <CpNextUnit current={18}>
        <b>הבא בתור - יחידה 19: חיקוי.</b> שני קווים פורחים שמדברים באותה שפה.
      </CpNextUnit>
    </div>
  );
}
