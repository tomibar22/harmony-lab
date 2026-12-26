import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { UpperLab } from "../labs/UpperLab";
import { Examples, Lesson, Onward, Review } from "../lesson";
import { FOUR, MELODY, ROAD } from "./examples";

const TRIAD: Question[] = [
  { prompt: "II מעל C7 הוא:", options: ["רה מז'ור", "לה♭ מז'ור", "לה מז'ור"], answer: "רה מז'ור", explain: "טון מעל השורש." },
  { prompt: "♭VI מעל G7 הוא:", options: ["מי♭ מז'ור", "לה מז'ור", "מי מז'ור"], answer: "מי♭ מז'ור", explain: "טרצה גדולה מתחת לסול." },
  { prompt: "VI מעל F7 הוא:", options: ["רה מז'ור", "סול מז'ור", "רה♭ מז'ור"], answer: "רה מז'ור", explain: "טרצה קטנה מתחת לפה, ומשולש מז'ורי." },
  { prompt: "♯iv מעל B♭7 הוא:", options: ["מי מינור", "סול מינור", "פה♯ מינור"], answer: "מי מינור", explain: "טריטון מעל סי♭, ומשולש מינורי." },
  { prompt: "II מעל A7 הוא:", options: ["סי מז'ור", "סי מינור", "פה♯ מז'ור"], answer: "סי מז'ור", explain: "סי, רה♯, פה♯." },
  { prompt: "♭VI מעל D7 הוא:", options: ["סי♭ מז'ור", "סי מז'ור", "פה מז'ור"], answer: "סי♭ מז'ור", explain: "סי♭, רה, פה." },
];

const COLOUR: Question[] = [
  { prompt: "איזה מבנה נותן 13♯11?", options: ["II", "♭VI", "VI"], answer: "II", explain: "9, ‏♯11 ו־13." },
  { prompt: "איזה מבנה נותן alt?", options: ["♭VI", "II", "♯iv"], answer: "♭VI", explain: "♭13, שורש ו־♯9." },
  { prompt: "איזה סולם מתאים ל־VI?", options: ["מוקטן", "לידי דומיננטי", "alt"], answer: "מוקטן", explain: "♭9 יחד עם 13 טבעית." },
  { prompt: "המנגינה היא ♯11. מה לא מתאים?", options: ["♭VI", "II", "♯iv"], answer: "♭VI", explain: "במשולש ♭VI יש ♭13, ‏1 ו־♯9." },
  { prompt: "המנגינה היא ♯9. מה מתאים?", options: ["♭VI", "II", "VI"], answer: "♭VI", explain: "♯9 היא הקווינטה של ♭VI." },
];

export const Unit09 = () => (
  <Lesson num={9} title="מבנים עליונים" lede="כל האצבעות יודעות משולש. שמים אותו מעל הטריטון של דומיננטה, ומקבלים אקורד עשיר בלי לחשוב על כל צליל.">
    <Section id="idea" num="9.1" title="טריטון למטה, משולש למעלה">
      <p>
        ביד שמאל 3 ו־7 של הדומיננטה. ביד ימין משולש רגיל, רחוק מהשורש. ל<Term he="מבנה עליון" en="upper structure" def="משולש ביד ימין שמורכב מצבעים של האקורד, מעל הטרצה והספטימה ביד שמאל. השם הוא המרחק של המשולש מהשורש." /> כזה קוראים לפי המרחק מהשורש: II הוא משולש מז'ורי טון מעל, ו־♯iv הוא משולש מינורי טריטון מעל.
      </p>
      <p>יש תריסר אפשרויות, וארבע מהן מספיקות להרבה זמן.</p>
      <Examples title="ארבעה מבנים מעל C7" items={FOUR} />
    </Section>

    <Section id="lab" num="9.2" title="כל המשולשים">
      <p>בחרו משולש. אם הוא מתאים, תקבלו את הסימן. אם לא, תראו איזה צליל מפריע. לפעמים מה שלא מתאים מעניין יותר.</p>
      <UpperLab />
    </Section>

    <Section id="melody" num="9.3" title="המנגינה מחליטה">
      <p>בשיר יש כבר צליל עליון. לכן שואלים: באיזה משולש הוא נמצא? התשובה מצמצמת את הבחירה לשניים או שלושה.</p>
      <Examples title="צליל אחד שלא זז" items={MELODY} />
    </Section>

    <Section id="road" num="9.4" title="בתוך ii–V–I">
      <Examples title="שתי דרכים, ומשולש שהוא מנגינה" items={ROAD} />
      <Callout label="סדר הלימוד">
        <p style={{ margin: 0 }}>קודם ♭VI לפני מינור ו־II לפני מז'ור, בכל הסולמות. רק אחר כך VI ו־♯iv.</p>
      </Callout>
    </Section>

    <Section id="review" num="9.5" title="נקודות לחזרה">
      <Review
        items={[
          ["II", "9, ‏♯11 ו־13. לידי דומיננטי."],
          ["♭VI", "♭13, ‏1 ו־♯9. ‏alt."],
          ["VI", "13, ‏♭9 ו־3. מוקטן."],
          ["♯iv", "♯11, ‏13 ו־♭9. מוקטן."],
          ["מה לא", "משולש עם 11 או עם ספטימה גדולה."],
          ["הבחירה", "לפי צליל המנגינה ולפי מה שבא אחרי."],
        ]}
      />
    </Section>

    <Section id="drills" num="9.6" title="תרגול מהיר">
      <RichDrill title="איזה משולש" list={TRIAD} />
      <RichDrill title="איזה צבע" list={COLOUR} />
    </Section>

    <Onward unitId="09" blurb="מזהים משולשים, בונים אותם מהסימן, ומשלימים אותם מתחת למנגינה.">
      <b>הבא בתור - יחידה 10: קוורטות ופנטטוניות.</b> אקורדים בלי טרצות, וסולמות בלי חצאי טונים.
    </Onward>
  </Lesson>
);
