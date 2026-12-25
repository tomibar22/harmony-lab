import type { Question } from "../../components/Drill";
import { Callout, Deg, Section } from "../../components/ui";
import { Examples, Layers } from "../lesson";
import { RichDrill } from "../drill";
import { CpNextUnit, CpWorkbookCta } from "../links";
import { BASSES, BUILD, CADENCES, FIGURES, INNER, LEADING, PHRASE } from "./examples";

const CADENCE: Question[] = [
  { prompt: "הבס מסיים ב־{5-1}. איזו קדנצה?", options: ["שלמה", "חצי", "הטעיה"], answer: "שלמה", explain: "דומיננטה אל טוניקה, שתיהן במצב יסודי." },
  { prompt: "הבס מסיים ב־{4}–{5}. איזו קדנצה?", options: ["חצי", "שלמה", "הטעיה"], answer: "חצי", explain: "עצרנו על הדומיננטה." },
  { prompt: "הבס מסיים ב־{5-6}. איזו קדנצה?", options: ["הטעיה", "חצי", "שלמה"], answer: "הטעיה", explain: "ציפינו לטוניקה, והבס עלה צעד אחד במקום." },
  { prompt: "המלודיה נגמרת ב־{2}–{1}. מה בדרך כלל יעמוד מתחת ל־{2}?", options: ["{5}", "{1}", "{3}"], answer: "{5}", explain: "{2} הוא הקווינטה של הדומיננטה." },
  { prompt: "המלודיה נעצרת על {2}. איזו קדנצה סבירה?", options: ["חצי", "שלמה", "הטעיה"], answer: "חצי", explain: "{2} לא נמצא באקורד הטוניקה, אבל כן בדומיננטה." },
  { prompt: "הבס צועד {4-5}, ומשם קופץ ל־{1}. איזו קדנצה?", options: ["שלמה", "חצי", "הטעיה"], answer: "שלמה", explain: "{5} הייתה בדרך, והסיום הוא {1}." },
];
const LINE: Question[] = [
  { prompt: "דו מעל בס סול, יורד לסי. מה קרה?", options: ["השהיה 4–3", "אנטיציפציה", "שכן"], answer: "השהיה 4–3", explain: "קוורטה מעל הבס שיורדת לטרצה." },
  { prompt: "סול יורד לפה מעל דומיננטה בדו מז׳ור, וממשיך למי. מה הפה?", options: ["צליל עובר", "השהיה", "שכן"], answer: "צליל עובר", explain: "הוא ממלא את הטרצה בין סול למי." },
  { prompt: "איפה מותר לצליל המוביל לקפוץ ל־{5}?", options: ["בקול פנימי", "בסופרן", "בבס"], answer: "בקול פנימי", explain: "בקול חיצוני שומעים שהוא לא נפתר." },
  { prompt: "שני קולות זזים יחד מאוקטבה לאוקטבה. מה הבעיה?", options: ["קול אחד נעלם", "האקורד לא שלם", "אין בעיה"], answer: "קול אחד נעלם", explain: "שניהם מנגנים את אותו קו." },
  { prompt: "מאיזה קול מתחילים אחרי שהמלודיה נתונה?", options: ["הבס", "האלט", "הטנור"], answer: "הבס", explain: "הסופרן והבס הם המסגרת. הפנימיים נכנסים לתוכה." },
  { prompt: "לאלט ולאקורד הבא יש צליל משותף. מה הכי פשוט לעשות?", options: ["להישאר עליו", "לקפוץ ממנו", "לרדת אוקטבה"], answer: "להישאר עליו", explain: "קול פנימי טוב זז מעט." },
];

export function Unit16() {
  return (
    <div>
      <div className="lesson-hero">
        <div className="unit-label">קונטרפונקט · יחידה 16</div>
        <h1>הכורל: פרזה אחת</h1>
        <p className="lede">ארבעה קולות שזזים יחד, תו מול תו. על פני השטח אלה אקורדים, ומתחת כל קול הוא קו.</p>
      </div>

      <Section id="phrase" num="16.1" title="ארבעה קווים">
        <p>כורל הוא מלודיה פשוטה בסופרן עם שלושה קולות מתחתיה. הפעמה היא רבע, והפרזה מתחילה לעתים קרובות בקדמה.</p>
        <Layers title="פרזה אחת, שלוש שכבות" items={PHRASE} />
      </Section>

      <Section id="figures" num="16.2" title="מה עושות השמיניות">
        <p>את כל הקישוטים האלה כבר פגשתם במינים. בכורל הם קצרים, ונכנסים בין אקורד לאקורד או על הפעמה עצמה.</p>
        <Examples title="אותם שלושה אקורדים" items={FIGURES} numbers={false} />
      </Section>

      <Section id="bass" num="16.3" title="הבס הוא קו">
        <p>
          הבס קופץ יותר מכל קול אחר, כי הוא מחזיק את ההרמוניה. אבל גם הוא צריך כיוון. אחרי קפיצה הוא צועד, ובדרך לקדנצה שומעים לאן
          הוא הולך.
        </p>
        <Examples title="מלודיה אחת, ארבעה בסים" items={BASSES} roll />
        <Callout label="איך משווים">
          <p style={{ margin: 0 }}>שירו את הבס לבד, בלי הסופרן. אם זוכרים אותו אחרי פעם אחת, הוא כנראה טוב.</p>
        </Callout>
      </Section>

      <Section id="cadence" num="16.4" title="הקדנצה">
        <p>הפרזה מתכוונת אל הסוף שלה. לכן מחליטים עליו ראשון, ורק אז על הדרך.</p>
        <Examples title="ארבעה סיומים" items={CADENCES} />
      </Section>

      <Section id="inner" num="16.5" title="אלט וטנור">
        <p>קול פנימי טוב כמעט לא מושך תשומת לב. הוא נשאר על צלילים משותפים, או עובר אל הצליל הקרוב ביותר.</p>
        <Examples title="אותה מסגרת, פעמיים" items={INNER} roll />
      </Section>

      <Section id="care" num="16.6" title="שני דברים לשים לב אליהם">
        <p>
          <Deg n="7" /> עולה אל <Deg n="1" />, אבל בקול פנימי מותר לו לקפוץ אל <Deg n="5" />. ואוקטבות או קווינטות מקבילות אסורות בין
          כל שני קולות, גם כשיש ארבעה.
        </p>
        <Examples title="צליל מוביל ואוקטבות" items={LEADING} />
      </Section>

      <Section id="build" num="16.7" title="סדר העבודה">
        <p>מלודיה, בס, קולות פנימיים, קישוט. בכל שלב יש משהו שאפשר לנגן.</p>
        <Examples title="בונים פרזה" items={BUILD} roll />
      </Section>

      <Section id="review" num="16.8" title="נקודות לחזרה">
        <div className="review-grid">
          <div className="review-chip"><b>המסגרת</b>סופרן ובס, שני קווים טובים.</div>
          <div className="review-chip"><b>הקדנצה</b>מחליטים עליה ראשונה.</div>
          <div className="review-chip"><b>הבס</b>קופץ ואז צועד.</div>
          <div className="review-chip"><b>הפנימיים</b>צליל משותף או הצליל הקרוב.</div>
          <div className="review-chip"><b>השהיה בקדנצה</b>קוורטה שיורדת אל הצליל המוביל.</div>
          <div className="review-chip"><b>צמצום</b>מורידים את השמיניות ובודקים מה נשאר.</div>
        </div>
      </Section>

      <Section id="drills" num="16.9" title="תרגול מהיר">
        <RichDrill title="איזה סיום" list={CADENCE} />
        <RichDrill title="הקו והאקורד" list={LINE} />
      </Section>

      <CpWorkbookCta unitId="16" blurb="שומעים קדנצות, מורידים קישוטים, וכותבים בס וקולות פנימיים לפרזות נתונות. כל פתרון תקין מתקבל." />

      <CpNextUnit current={16}>
        <b>הבא בתור - יחידה 17: הכורל השלם.</b> איך כמה פרזות הופכות למהלך אחד.
      </CpNextUnit>
    </div>
  );
}
