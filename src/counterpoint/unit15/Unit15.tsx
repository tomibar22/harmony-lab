import type { Question } from "../../components/Drill";
import { Callout, Deg, Section } from "../../components/ui";
import { RichDrill } from "../drill";
import { Examples, Layers } from "../lesson";
import { CpNextUnit, CpWorkbookCta } from "../links";
import { COLOUR, CUT, FREER, LAMENT, LEADING, PASSING, SIXTH } from "./examples";

const S = ({ children }: { children: string }) => <span dir="ltr">{children}</span>;

const SOURCE: Question[] = [
  { prompt: "דיסוננס על פעמה חזקה, בלי הכנה, שנפתר בצעד. מה זה?", options: ["אפוג'טורה", "השהיה", "אנטיציפציה"], answer: "אפוג'טורה", explain: "ההבדל מהשהיה הוא רק ההכנה." },
  { prompt: "צליל של האקורד הבא שמגיע מוקדם. מה זה?", options: ["אנטיציפציה", "השהיה", "צליל עובר"], answer: "אנטיציפציה", explain: "בהשהיה הצליל מאחר, כאן הוא מקדים." },
  { prompt: "סול–פה–מי מעל סול–דו בבס, ואז מוותרים על הסול. מה נוצר?", options: ["אקורד ספטימה", "סקסט־אקורד", "קוורטסקסט"], answer: "אקורד ספטימה", explain: "הצליל העובר פה הפך לחלק מהאקורד." },
  { prompt: "לה♭ בבס ופה♯ למעלה. לאן הם נפתחים?", options: ["אל אוקטבה על סול", "אל קווינטה על דו", "אל טרצה על פה"], answer: "אל אוקטבה על סול", explain: "לה♭ יורד חצי טון, פה♯ עולה חצי טון." },
  { prompt: "צליל נשאר מהאקורד הקודם, מתנגש, ויורד בצעד. מה זה?", options: ["השהיה", "אפוג'טורה", "אנטיציפציה"], answer: "השהיה", explain: "יש לו הכנה, וזה כל ההבדל מאפוג'טורה." },
  { prompt: "בדו מז׳ור מופיע לה♭ במקום לה, מעל פה בבס. מאיפה הוא?", options: ["מדו מינור", "מסול מז׳ור", "מלה מינור"], answer: "מדו מינור", explain: "הוא מושאל מהמינור של אותה טוניקה." },
];
const DIRECTION: Question[] = [
  { prompt: "פה♯ בדו מז׳ור. לאן הוא נמשך?", options: ["סול", "פה", "מי"], answer: "סול", explain: "צליל מוגבה ממשיך למעלה." },
  { prompt: "סי♭ בדו מז׳ור. לאן הוא נמשך?", options: ["לה", "סי", "דו"], answer: "לה", explain: "צליל מונמך ממשיך למטה." },
  { prompt: "איזה צליל עובר כרומטי נכנס בין רה למי בעלייה?", options: ["רה♯", "מי♭"], answer: "רה♯", explain: "בעלייה כותבים את הצליל הנמוך עם דיאז." },
  { prompt: "איזה צליל עובר כרומטי נכנס בין לה לסול בירידה?", options: ["לה♭", "סול♯"], answer: "לה♭", explain: "בירידה כותבים את הצליל הגבוה עם במול." },
  { prompt: "הבס עולה דו–דו♯–רה. איזה אקורד מתאים על דו♯?", options: ["דו♯–מי–לה", "דו♯–פה–סול", "דו♯–רה–לה"], answer: "דו♯–מי–לה", explain: "סקסט־אקורד שהבס שלו הוא הצליל המוביל של רה." },
  { prompt: "סול♯ בלה מינור. לאן הוא נמשך?", options: ["לה", "סול", "פה"], answer: "לה", explain: "זה הצליל המוביל." },
];

export function Unit15() {
  return (
    <div>
      <div className="lesson-hero">
        <div className="unit-label">קונטרפונקט · יחידה 15</div>
        <h1>כרומטיקה ואקורדי צליל מוביל</h1>
        <p className="lede">גם הצלילים החריגים ביותר מגיעים בדרך כלל מתנועה פשוטה של קול. כאן מחפשים מאיפה.</p>
      </div>

      <Section id="freer" num="15.1" title="דיסוננס שלא מבקש רשות">
        <p>
          בתרגילי הסוגים כל דיסוננס נכנס בצורה מסודרת. במוזיקה מוותרים לפעמים על חלק מהמהלך: על ההכנה, על החזרה, על הזמן המדויק.
          האוזן משלימה את החסר.
        </p>
        <Layers title="אותו שלד, ארבעה קישוטים" items={FREER} />
      </Section>

      <Section id="cut" num="15.2" title="קיצור: מאיפה באה הספטימה">
        <p>כשמקצרים את תחילת המהלך, צליל עובר יכול לתפוס את מקומו של הצליל שלפניו. ככה דיסוננס הופך לחלק מאקורד.</p>
        <Examples title="מצליל עובר לספטימה" items={CUT} />
      </Section>

      <Section id="passing" num="15.3" title="צליל עובר כרומטי">
        <p>
          בין שני צלילים במרחק טון אפשר להכניס עוד אחד. בעלייה הוא צליל מוגבה, בירידה מונמך. אחרי צליל כרומטי ממשיכים באותו כיוון,
          והשינוי נשאר באותו קול.
        </p>
        <Examples title="ממלאים את הטונים" items={PASSING} roll />
      </Section>

      <Section id="leading" num="15.4" title="אקורדי צליל מוביל">
        <p>
          כשצליל כרומטי עובר בבס בונים עליו אקורד. הבס מתנהג כמו <Deg n="7" /> לרגע אחד: הוא עולה חצי טון אל האקורד הבא. אין כאן
          מעבר לסולם אחר, רק תנועה של קולות.
        </p>
        <Layers title="בס שעולה בחצאי טונים" items={LEADING} />
      </Section>

      <Section id="sixth" num="15.5" title="סקסטה מוגדלת">
        <p>
          אותו קיצור עובד גם כאן. שני קולות נפתחים אל אוקטבה על <Deg n="5" />, אחד מהם מקבל צליל עובר כרומטי, ואז ההתחלה נעלמת.
        </p>
        <Examples title="שלושה שלבים" items={SIXTH} />
      </Section>

      <Section id="lament" num="15.6" title="דרך ארוכה יותר לאותו יעד">
        <p>כרומטיקה מוסיפה צלילים בין ההתחלה לסוף. הקצב נמשך כרגיל, אבל ההגעה מתרחקת.</p>
        <Layers title="בס כרומטי יורד" items={LAMENT} />
      </Section>

      <Section id="colour" num="15.7" title="צבע ממקום אחר">
        <p>
          לא כל צליל זר הוא צליל עובר. לפעמים הוא מושאל מהמינור של אותה טוניקה, ולפעמים מחלקים אוקטבה לחלקים שווים ויוצאים מהסולם
          לכמה רגעים.
        </p>
        <Examples title="שאילה וחלוקה שווה" items={COLOUR} />
        <Callout label="איך בודקים">
          <p style={{ margin: 0 }}>
            הסירו את הצליל הכרומטי ונגנו. אם המהלך עדיין ברור, מצאתם את השלד.
          </p>
        </Callout>
      </Section>

      <Section id="review" num="15.8" title="נקודות לחזרה">
        <div className="review-grid">
          <div className="review-chip"><b>אפוג'טורה</b>השהיה בלי הכנה.</div>
          <div className="review-chip"><b>אנטיציפציה</b>הצליל הבא, מוקדם מדי.</div>
          <div className="review-chip"><b>קיצור</b>צליל עובר שתפס מקום של אקורד.</div>
          <div className="review-chip"><b>דיאז ובמול</b>דיאז ממשיך למעלה, במול למטה.</div>
          <div className="review-chip"><b>אקורד צליל מוביל</b>הבס חצי טון מתחת ליעד. לרוב <S>6</S>.</div>
          <div className="review-chip"><b>השלד</b>נשאר גם כשהכול כרומטי.</div>
        </div>
      </Section>

      <Section id="drills" num="15.9" title="תרגול מהיר">
        <RichDrill title="מאיפה הצליל" list={SOURCE} />
        <RichDrill title="לאן הוא הולך" list={DIRECTION} />
      </Section>

      <CpWorkbookCta unitId="15" blurb="מזהים מאיפה הגיע כל דיסוננס, מוסיפים כרומטיקה לקו, וכותבים אקורדים שמובילים בחצי טון." />

      <CpNextUnit current={15}>
        <b>הבא בתור - יחידה 16: הכורל, פרזה אחת.</b> ארבעה קולות, וכל אחד מהם קו.
      </CpNextUnit>
    </div>
  );
}
