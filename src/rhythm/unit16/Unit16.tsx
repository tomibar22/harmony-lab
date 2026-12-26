import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { ThreeLab } from "../labs/ThreeLab";
import { Beats, Examples, Lesson, Onward, Review } from "../lesson";
import { CHORDS, FIGS, SERIES } from "./examples";

const COUNT: Question[] = [
  { prompt: "שש־עשרה משבצות בשלוש קבוצות, הכי שווה שאפשר:", options: ["5-5-6", "4-4-8", "6-6-4"], answer: "5-5-6", explain: "ההפרש בין הקבוצות הוא אחת בלבד." },
  { prompt: "ושמונה משבצות?", options: ["3-3-2", "2-2-4", "4-2-2"], answer: "3-3-2", explain: "טרסיו." },
  { prompt: "ושתים־עשרה?", options: ["4-4-4", "5-5-2", "3-4-5"], answer: "4-4-4", explain: "כאן זה מתחלק, ולכן זו שלוש מול ארבע רגילה." },
  { prompt: "ב־5-5-6 מתחילת התיבה, איפה נופלת הקבוצה השנייה?", options: ["ב״אי״ של 2", "ב״ו״ של 2", "על 2"], answer: "ב״אי״ של 2", explain: "חמש משבצות אחרי ״אחת״: מקום אחד אחרי הפעמה השנייה." },
  { prompt: "והשלישית?", options: ["ב״ו״ של 3", "על 3", "ב״אה״ של 3"], answer: "ב״ו״ של 3", explain: "עשר משבצות אחרי ״אחת״." },
];
const MOVE: Question[] = [
  { prompt: "כמה מקומות יש לקבוצה הארוכה?", options: ["3", "2", "6"], answer: "3", explain: "ראשונה, אמצעית או אחרונה." },
  { prompt: "מה נשאר זהה כשמזיזים את הארוכה?", options: ["הסכום, 16", "מקום הקבוצה השלישית", "כל המפגשים עם הרגל"], answer: "הסכום, 16", explain: "ולכן ה״אחת״ הבאה לא זזה." },
  { prompt: "למה 5-5-6 לא נשמע כמו שלוש הקשות שוות?", options: ["האוזן משווה לשש־עשריות", "הוא מהיר יותר", "יש בו יותר הקשות"], answer: "האוזן משווה לשש־עשריות", explain: "ההקשות יושבות על הרשת, ולא ביניהן." },
  { prompt: "מה הופך שלד של שלוש הקשות לגרוב?", options: ["דמות קטנה שחוזרת בכל קבוצה", "מהירות", "הדגשה על כל פעמה"], answer: "דמות קטנה שחוזרת בכל קבוצה", explain: "אותה דמות, שלושה מקומות שונים מול הרגל." },
  { prompt: "כש־32 משבצות מתחלקות לשלוש, ההפרש:", options: ["עדיין משבצת אחת", "שתי משבצות", "ארבע משבצות"], answer: "עדיין משבצת אחת", explain: "11-11-10. ככל שהרשת עדינה יותר, מתקרבים לשלוש שוות." },
];

export const Unit16 = () => (
  <Lesson num={16} title="שלוש קבוצות כמעט שוות" lede="שש־עשרה לא מתחלק לשלוש. מישהו צריך לקבל משבצת נוספת.">
    <Section id="series" num="16.1" title="לחלק מה שלא מתחלק">
      <p>
        כשמפזרים הקשות על רשת הכי שווה שאפשר, מקבלים <Term he="פיזור כמעט שווה" en="maximal evenness" def="הקשות על רשת כך שכל שני מרחקים נבדלים לכל היותר במשבצת אחת." />. ככה נולדו הטרסיו, הפעמון, וגם הסולם המז׳ורי.
      </p>
      <Beats title="שלוש הקשות, שתי רשתות" items={SERIES} />
    </Section>

    <Section id="lab" num="16.2" title="מי מקבל את המשבצת?">
      <p>הזיזו את הקבוצה הארוכה. אחר כך הזיזו את הכול. שימו לב אילו גרסאות גורמות לכם לזוז.</p>
      <ThreeLab />
      <Callout label="טיפ לאלתור">
        <p style={{ margin: 0 }}>שלוש קבוצות, תיבה אחת, <b>ותמיד חוזרים ל״אחת״</b>. זו הדרך הכי בטוחה להישמע מסובך בלי ללכת לאיבוד.</p>
      </Callout>
    </Section>

    <Section id="figs" num="16.3" title="דמות בכל קבוצה">
      <Beats title="אותה דמות, שלושה מקומות" items={FIGS} />
    </Section>

    <Section id="chords" num="16.4" title="ועם הרמוניה">
      <Examples title="שלוש פעמים בתיבה" items={CHORDS} />
    </Section>

    <Section id="review" num="16.5" title="נקודות לחזרה">
      <Review
        items={[
          ["8", "3-3-2."],
          ["16", "5-5-6."],
          ["32", "11-11-10."],
          ["הארוכה", "ראשונה, באמצע או אחרונה."],
          ["להזיז הכול", "אותו משולש, רגל אחרת."],
          ["דמות", "חוזרת בכל קבוצה, ופוגשת את הרגל אחרת."],
        ]}
      />
    </Section>

    <Section id="drills" num="16.6" title="תרגול מהיר">
      <RichDrill title="לחלק" list={COUNT} />
      <RichDrill title="להזיז" list={MOVE} />
    </Section>

    <Onward unitId="16" blurb="שומעים איפה הקבוצה הארוכה, בונים שלדים ודמויות, ומחזיקים אותם מול הרגל.">
      עכשיו הדמות מפסיקה להתחשב בתיבה, והולכת עד שהן נפגשות.
    </Onward>
  </Lesson>
);
