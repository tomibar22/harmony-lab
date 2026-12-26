import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { PolyLab } from "../labs/PolyLab";
import { SplitLab } from "../labs/SplitLab";
import { Beats, Examples, Lesson, Onward, Review } from "../lesson";
import { FELT, FIVE, TUNES } from "./examples";

const COUNT: Question[] = [
  { prompt: "חמש מול ארבע. כמה רגעים שונים בסיבוב?", options: ["8", "9", "20"], answer: "8", explain: "5 ועוד 4, פחות אחד." },
  { prompt: "על כמה משבצות משותפות יושבות חמש ושלוש?", options: ["15", "8", "30"], answer: "15", explain: "אין להן מחלק משותף, אז מכפילים." },
  { prompt: "חמש מול שתיים. איפה נופלת הפעמה השנייה?", options: ["באמצע, בין ההקשה השלישית לרביעית", "עם ההקשה השלישית", "עם ההקשה הרביעית"], answer: "באמצע, בין ההקשה השלישית לרביעית", explain: "חמש חלקי שתיים זה שתיים וחצי." },
  { prompt: "מתי הידיים נפגשות בחמש מול ארבע?", options: ["פעם אחת בסיבוב", "בכל פעמה", "אף פעם"], answer: "פעם אחת בסיבוב", explain: "על ״אחת״ בלבד." },
  { prompt: "איך מרגישים חמש שוות בפעמה?", options: ["במילה בת חמש הברות", "כשלוש ועוד שתיים", "ארבע ועוד קצת"], answer: "במילה בת חמש הברות", explain: "ברגע שמחלקים אותן, הן מפסיקות להיות שוות." },
];
const METER: Question[] = [
  { prompt: "2+2+3 שמיניות. כמה פעמות?", options: ["3", "7", "2"], answer: "3", explain: "שתיים קצרות ואחת ארוכה." },
  { prompt: "מה קבוע במשקל לא שווה?", options: ["השמינית", "אורך הפעמה", "ההרמוניה"], answer: "השמינית", explain: "היא הדופק המהיר. הפעמות מורכבות ממנה." },
  { prompt: "3+3+2 שמיניות הן באורך של:", options: ["ארבעה רבעים", "שלושה רבעים", "7/8"], answer: "ארבעה רבעים", explain: "אותו אורך, בלי פעמות שוות." },
  { prompt: "9/8 יכול להיות גם:", options: ["2+2+2+3", "2+2+2+2", "3+3+2"], answer: "2+2+2+3", explain: "תשע שמיניות. האחרות מסתכמות בשמונה." },
  { prompt: "הדרך הטובה לספור שבע:", options: ["קצר, קצר, ארוך", "אחת עד שבע", "שלוש וחצי"], answer: "קצר, קצר, ארוך", explain: "הגוף רוקד פעמות, לא מספרים." },
];

export const Unit15 = () => (
  <Lesson num={15} title="חמש, ומשקלים לא שווים" lede="חמש לא מתחלק לשום דבר. אפשר לנגן אותו שווה לגמרי, ואפשר לרקוד אותו כארוך וקצר.">
    <Section id="five" num="15.1" title="חמש שוות">
      <Beats title="אוניברסיטה" items={FIVE} />
      <Callout label="המלכודת">
        <p style={{ margin: 0 }}>קל להפוך חמש ל<b>שלוש ועוד שתיים</b>, ואז ההקשה הרביעית מקבלת הדגשה. הקשיבו שכל ההברות נשארות באותו משקל.</p>
      </Callout>
    </Section>

    <Section id="poly" num="15.2" title="חמש מול כולם">
      <p>התחילו מחמש מול שתיים. אחר כך שלוש. את ארבע קחו לאט, כי ההקשות קרובות מאוד זו לזו בהתחלה ובסוף.</p>
      <PolyLab title="חמש מול שתיים, שלוש וארבע" pairs={[{ a: 5, b: 2 }, { a: 5, b: 3 }, { a: 5, b: 4 }]} />
    </Section>

    <Section id="felt" num="15.3" title="פעמות לא שוות">
      <p>
        אפשר גם לוותר על השוויון. ב<Term he="משקל לא שווה" en="asymmetrical meter" def="תיבה שהפעמות שלה באורכים שונים, לרוב שתיים ושלוש שמיניות." /> השמינית קבועה, והפעמות נבנות ממנה: קצרות של שתיים, ארוכות של שלוש.
      </p>
      <Beats title="חמש, שבע, תשע" items={FELT} />
      <SplitLab />
    </Section>

    <Section id="tunes" num="15.4" title="במנגינה">
      <Examples title="חמש, שבע, ומשהו שזז" items={TUNES} />
      <p>להאזנה: Take Five של פול דסמונד (3+2), Blue Rondo à la Turk של דייב ברובק (2+2+2+3), והפרק השני מהסימפוניה השישית של צ׳ייקובסקי, ואלס בחמישה.</p>
    </Section>

    <Section id="review" num="15.5" title="נקודות לחזרה">
      <Review
        items={[
          ["חמש שוות", "מילה אחת, חמש הברות, בלי הדגשה."],
          ["5:2", "הפעמה השנייה באמצע השלישית."],
          ["5:4", "ההפרש גדל לאט ונסגר."],
          ["לא שווה", "השמינית קבועה, הפעמות לא."],
          ["7", "קצר, קצר, ארוך."],
          ["לספור", "פעמות, לא שמיניות."],
        ]}
      />
    </Section>

    <Section id="drills" num="15.6" title="תרגול מהיר">
      <RichDrill title="חמש" list={COUNT} />
      <RichDrill title="משקלים" list={METER} />
    </Section>

    <Onward unitId="15" blurb="מזהים חלוקות באוזן, כותבים חמש שוות, ומנגנים שבע בלי לספור עד שבע.">
      שש־עשרה לא מתחלק לשלוש, ומזה נולדים כמה מהגרובים הכי טובים שיש.
    </Onward>
  </Lesson>
);
