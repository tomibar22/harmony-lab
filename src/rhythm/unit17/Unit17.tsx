import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { CrossLab } from "../labs/CrossLab";
import { Beats, Examples, Lesson, Onward, Review } from "../lesson";
import { TUNE, WALK } from "./examples";

const HOME: Question[] = [
  { prompt: "דמות של 3 משבצות בתיבות של 16. אחרי כמה תיבות היא חוזרת ל״אחת״?", options: ["3", "4", "16"], answer: "3", explain: "48 מתחלק גם ב־3 וגם ב־16." },
  { prompt: "ודמות של 5?", options: ["5", "3", "10"], answer: "5", explain: "80 משבצות, שש־עשרה חזרות." },
  { prompt: "ודמות של 6?", options: ["3", "6", "2"], answer: "3", explain: "48 משבצות, שמונה חזרות. מספיק שלוש תיבות." },
  { prompt: "ודמות של 4?", options: ["1", "4", "2"], answer: "1", explain: "היא נכנסת בדיוק. אין כאן קרוס־ריתם." },
  { prompt: "שתי תיבות, דמות של 5. כמה משבצות נשארות בסוף?", options: ["2", "0", "3"], answer: "2", explain: "32 פחות 30." },
];
const USE: Question[] = [
  { prompt: "מה ההבדל בין פולי־ריתמוס לקרוס־ריתם כאן?", options: ["הדמות עוברת את קו התיבה", "הטמפו", "מספר הידיים"], answer: "הדמות עוברת את קו התיבה", explain: "היא לא מחלקת את התיבה, היא מתעלמת ממנה." },
  { prompt: "מה עוזר לא ללכת לאיבוד?", options: ["הרגל ממשיכה, והאוזן סופרת תיבות", "לספור כל משבצת", "לעצור את הרגל"], answer: "הרגל ממשיכה, והאוזן סופרת תיבות", explain: "היד אוטומטית, הראש חופשי." },
  { prompt: "למה לחתוך אחרי שתיים או ארבע תיבות?", options: ["כדי לנחות עם שאר ההרכב", "כי אי אפשר אחרת", "כדי להאט"], answer: "כדי לנחות עם שאר ההרכב", explain: "רוב המוזיקה בנויה מ־2, 4 ו־8 תיבות." },
  { prompt: "איזו דמות חוזרת על עצמה הכי מאוחר?", options: ["7", "6", "3"], answer: "7", explain: "שבע תיבות. 6 ו־3 חוזרות אחרי שלוש." },
  { prompt: "מה כדאי לתרגל קודם?", options: ["את הדמות לבד, עד שהיא אוטומטית", "את הקטיעה", "מהר"], answer: "את הדמות לבד, עד שהיא אוטומטית", explain: "אחר כך מוסיפים רגל, ואז תיבות." },
];

export const Unit17 = () => (
  <Lesson num={17} title="קרוס־ריתם" lede="דמות קצרה חוזרת שוב ושוב, ולא מעניין אותה איפה התיבה נגמרת.">
    <Section id="walk" num="17.1" title="ללכת עד שנפגשים">
      <p>
        <Term he="קרוס־ריתם" en="cross-rhythm" def="כאן: דמות באורך שלא מתחלק לתיבה, שחוזרת על עצמה מעל קווי התיבה." /> נשמע חופשי מאוד, ובנוי מאוד. היד מנגנת רק דבר אחד. כל השאר קורה מעצמו.
      </p>
      <Beats title="דמות שנודדת" items={WALK} />
    </Section>

    <Section id="lab" num="17.2" title="עד המפגש, או לחתוך">
      <CrossLab />
      <Callout label="שני קולות בראש">
        <p style={{ margin: 0 }}>היד אומרת את הדמות. <b>הראש סופר תיבות.</b> אם שניהם סופרים משבצות, אף אחד לא מנגן.</p>
      </Callout>
    </Section>

    <Section id="tune" num="17.3" title="במנגינה">
      <Examples title="שלושה צלילים מעל ארבע" items={TUNE} />
      <p>להאזנה: הריף של In the Mood מתקופת הסווינג. שלושה צלילים, בדיוק ככה.</p>
    </Section>

    <Section id="review" num="17.4" title="נקודות לחזרה">
      <Review
        items={[
          ["קרוס־ריתם", "דמות שמתעלמת מהתיבה."],
          ["3 או 6", "שלוש תיבות עד הבית."],
          ["5", "חמש תיבות."],
          ["7", "שבע תיבות."],
          ["לחתוך", "אחרי 2 או 4, ולנחות."],
          ["לתרגל", "יד אוטומטית, ראש שסופר תיבות."],
        ]}
      />
    </Section>

    <Section id="drills" num="17.5" title="תרגול מהיר">
      <RichDrill title="מתי חוזרים" list={HOME} />
      <RichDrill title="איך משתמשים" list={USE} />
    </Section>

    <Onward unitId="17" blurb="מזהים אורך של דמות, ממשיכים אותה מעבר לקו התיבה, ומנגנים עד הבית.">
      <b>הבא בתור - יחידה 18: לכופף את הרשת.</b> עד עכשיו כל הקשה ישבה על משבצת. יש מוזיקה שלמה שגרה ביניהן.
    </Onward>
  </Lesson>
);
