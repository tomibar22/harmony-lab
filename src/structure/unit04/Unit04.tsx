import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { Layers, Lesson, Onward, Review } from "../lesson";
import { MASTERS, STEPS } from "./examples";

const JOB: Question[] = [
  { prompt: "I–V43–I6. מה עושה V43?", options: ["עובר", "שכן", "סוגר"], answer: "עובר", explain: "הבס ממלא את הדרך מ־1 ל־3." },
  { prompt: "I–V65–I. מה עושה V65?", options: ["שכן", "עובר", "סוגר"], answer: "שכן", explain: "הבס יורד חצי טון וחוזר." },
  { prompt: "I–IV64–I. מה זז בבס?", options: ["כלום", "קווינטה", "צעד"], answer: "כלום", explain: "רק הקולות העליונים יוצאים לשכנים." },
  { prompt: "ii6–V–I בסוף משפט. מה עושה V?", options: ["סוגר", "עובר", "שכן"], answer: "סוגר", explain: "הבס קופץ משורש לשורש, והמשפט נגמר." },
  { prompt: "I–vii°6–I6. מה עושה vii°6?", options: ["עובר", "שכן", "סוגר"], answer: "עובר", explain: "אותו בס כמו V43, ואותה תנועה." },
];

const SIGNS: Question[] = [
  { prompt: "איזה בס מרמז על אקורד עובר?", options: ["בס בצעדים", "קפיצה של קווינטה", "אוקטבה"], answer: "בס בצעדים", explain: "אקורדים עוברים ושכנים נולדים מצעדים." },
  { prompt: "לאקורד עובר חייב להיות שם?", options: ["לא, אבל אפשר לתת לו", "כן, תמיד"], answer: "לא, אבל אפשר לתת לו", explain: "השם מתאר את הצלילים. התפקיד מתאר את התנועה." },
  { prompt: "אילו אקורדים מופיעים הכי הרבה כעוברים וכשכנים?", options: ["היפוכים", "אקורדים במצב יסוד"], answer: "היפוכים", explain: "הבס שלהם יושב צעד מהשכנים שלו." },
  { prompt: "אפשר להוריד אקורד שכן והמשפט עדיין יעבוד?", options: ["כן", "לא"], answer: "כן", explain: "יחסרו צבע ותנועה, אבל הכיוון נשאר." },
  { prompt: "מה ההבדל בין V בסוף ל־V43 באמצע?", options: ["אחד קובע יעד, השני מחבר", "אין הבדל"], answer: "אחד קובע יעד, השני מחבר", explain: "אותם צלילים כמעט, תפקיד אחר." },
];

export const Unit04 = () => (
  <Lesson num={4} title="אקורדים שעוברים" lede="כשכמה קולות עוברים יחד, נוצר ביניהם אקורד. הוא אמיתי, אבל הוא לא היעד.">
    <Section id="steps" num="4.1" title="קולות שנפגשים בדרך">
      <p>
        צליל יכול להיות עובר או שכן. גם אקורד. <Term he="אקורד עובר" en="passing chord" def="אקורד שנוצר כשהקולות ממלאים דרך בין שני אקורדים חשובים יותר." /> מחבר בין שני מקומות, ו<Term he="אקורד שכן" en="neighbor chord" def="אקורד שנוצר כשהקולות יוצאים צעד אחד וחוזרים." /> מקשט מקום אחד.
      </p>
      <Layers title="ארבע תנועות קטנות" items={STEPS} />
      <p>עברו לשכבת השלד ובחזרה. מה הלך לאיבוד, ומה נשאר?</p>
    </Section>

    <Section id="masters" num="4.2" title="מוצרט ובאך">
      <Layers title="שני משפטים, מעט תחנות" items={MASTERS} />
      <Callout label="לנגן">
        <p style={{ margin: 0 }}>נגנו את הפתיחה של מוצרט כשיד שמאל נשארת על דו מז'ור כל הזמן. חלק מהצלילים יתנגשו, אבל הצורה תישמע.</p>
      </Callout>
    </Section>

    <Section id="tell" num="4.3" title="איך מבחינים">
      <Review
        items={[
          ["הבס בצעדים", "כנראה עובר או שכן."],
          ["הבס קופץ אל V", "כנראה תחנה אמיתית."],
          ["היפוך", "אקורד קל. נוח לעבור דרכו."],
          ["פעמה חלשה", "עוד סימן שהאקורד רק בדרך."],
        ]}
      />
      <p>הסימנים עוזרים, אבל המבחן פשוט: דלגו על האקורד. אם הכיוון לא השתנה, הוא היה בדרך.</p>
    </Section>

    <Section id="drills" num="4.4" title="תרגול מהיר">
      <RichDrill title="מה עושה האקורד" list={JOB} />
      <RichDrill title="איך יודעים" list={SIGNS} />
    </Section>

    <Onward unitId="04" blurb="לשמוע מי עובר ומי שכן, לכתוב בס בצעדים, ולקלף כורל.">
      <b>הבא בתור - יחידה 5: אקורד אחד, הרבה זמן.</b> אם אקורדים רק מקשטים, מה הם מקשטים?
    </Onward>
  </Lesson>
);
