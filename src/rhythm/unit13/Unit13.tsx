import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { ClashLab } from "../labs/ClashLab";
import { Beats, Examples, Lesson, Onward, Review } from "../lesson";
import { AFTER, MUSIC, TWO_KINDS } from "./examples";

const KIND: Question[] = [
  { prompt: "שתי שכבות באורכים שונים שנפגשות מדי פעם:", options: ["קיבוץ", "הזזה", "הסכמה"], answer: "קיבוץ", explain: "כמו שלוש מול שתיים." },
  { prompt: "שתי שכבות באותו אורך שלא נפגשות אף פעם:", options: ["הזזה", "קיבוץ", "הסכמה"], answer: "הזזה", explain: "אחת מהן התחילה מאוחר יותר." },
  { prompt: "שכבה כל 2 ושכבה כל 4, מתחילות יחד:", options: ["הסכמה", "קיבוץ", "הזזה"], answer: "הסכמה", explain: "4 מתחלק ב־2, אז הן מתיישבות תמיד." },
  { prompt: "אוף־ביט לאורך תיבה שלמה הוא:", options: ["הזזה", "קיבוץ", "המיולה"], answer: "הזזה", explain: "אותו מרחק כמו הרגל, חצי פעמה אחריה." },
  { prompt: "המיולה היא דוגמה ל:", options: ["קיבוץ", "הזזה", "הסכמה"], answer: "קיבוץ", explain: "2 מול 3." },
];
const SIGN: Question[] = [
  { prompt: "מה אומר הסימון ⁦G4/3⁩?", options: ["קיבוץ: שכבה של 4 מול שכבה של 3", "הזזה של 3 משבצות", "משקל 4/3"], answer: "קיבוץ: שכבה של 4 מול שכבה של 3", explain: "האות היא מהמילה האנגלית grouping." },
  { prompt: "מה אומר הסימון ⁦D4+1⁩?", options: ["שתי שכבות של 4, אחת מאחרת ב־1", "שכבה של 4 ושכבה של 1", "חמש פעמות"], answer: "שתי שכבות של 4, אחת מאחרת ב־1", explain: "האות היא מהמילה displacement." },
  { prompt: "כל כמה משבצות נפגשות השכבות ב־⁦G3/2⁩?", options: ["6", "5", "3"], answer: "6", explain: "הכפולה המשותפת הקטנה ביותר." },
  { prompt: "וב־⁦G4/3⁩?", options: ["12", "7", "4"], answer: "12", explain: "לכן ההתנגשות הזאת מרגישה ארוכה יותר." },
  { prompt: "קודם נשמעת שכבה של שלוש, והיא נפסקת. אחריה מתחילה שכבה של שתיים. איזו התנגשות זו?", options: ["עקיפה", "ישירה", "אין התנגשות"], answer: "עקיפה", explain: "הזיכרון של השכבה הקודמת עושה את העבודה." },
];

export const Unit13 = () => (
  <Lesson num={13} title="קיבוץ והזזה" lede="כל המתחים הקצביים שפגשתם עד כה הם אחד משניים.">
    <Section id="two" num="13.1" title="שתי משפחות">
      <p>
        כששכבות מסכימות, כולן מתיישבות זו בזו, ויש משקל רגוע. כשהן לא מסכימות, יש <Term he="התנגשות" en="metrical dissonance" def="מצב שבו שתי שכבות של פעימה לא מתיישבות זו בזו. כמו דיסוננס בהרמוניה, רק בזמן." />. כמו דיסוננס, היא מותחת ומבקשת להיפתר.
      </p>
      <Beats title="קיבוץ או הזזה" items={TWO_KINDS} />
      <Callout label="שאלה אחת מספיקה">
        <p style={{ margin: 0 }}><b>האם המרחקים שווים?</b> לא: זה קיבוץ. כן, אבל ההתחלות שונות: זו הזזה.</p>
      </Callout>
    </Section>

    <Section id="lab" num="13.2" title="לבחור ולקבל שם">
      <p>
        תאורטיקנים כותבים את זה בקיצור. <b>G</b> לקיבוץ, עם שני האורכים. <b>D</b> להזזה, עם האורך ועם גודל האיחור. תפגשו את זה בספרים, אז כדאי להכיר. כאן נמשיך להשתמש במילים.
      </p>
      <ClashLab />
    </Section>

    <Section id="music" num="13.3" title="בתוך מוזיקה">
      <Examples title="אותו ואלס, שתי התנגשויות" items={MUSIC} />
      <p>להאזנה: שומאן, כמעט בכל מקום. חפשו את ״קרייזלריאנה״ ואת ״קרנבל״, ונסו להחליט בכל קטע: קיבוץ או הזזה?</p>
    </Section>

    <Section id="after" num="13.4" title="ישירה או עקיפה">
      <Beats title="יחד, או בזו אחר זו" items={AFTER} />
    </Section>

    <Section id="review" num="13.5" title="נקודות לחזרה">
      <Review
        items={[
          ["הסכמה", "השכבות מתיישבות זו בזו."],
          ["קיבוץ", "אורכים שונים. נפגשות מדי פעם."],
          ["הזזה", "אותו אורך, התחלה אחרת. לא נפגשות."],
          ["⁦G3/2⁩", "שלוש מול שתיים."],
          ["⁦D4+1⁩", "ארבע מול ארבע, באיחור של אחת."],
          ["עקיפה", "אחת אחרי השנייה, והזיכרון מחבר."],
        ]}
      />
    </Section>

    <Section id="drills" num="13.6" title="תרגול מהיר">
      <RichDrill title="איזו משפחה" list={KIND} />
      <RichDrill title="הסימון" list={SIGN} />
    </Section>

    <Onward unitId="13" blurb="מבחינים באוזן בין קיבוץ להזזה, בונים את שתיהן, ומחזיקים שכבה מול שכבה.">
      להתנגשויות יש עוצמה, ואפשר לבנות מהן קו של מתח.
    </Onward>
  </Lesson>
);
