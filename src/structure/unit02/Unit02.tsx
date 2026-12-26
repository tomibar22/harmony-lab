import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { Garden, Layers, Lesson, Onward, Review } from "../lesson";
import { FIVE, ORNAMENTS, STAYS, TUNES } from "./examples";

const NAME: Question[] = [
  { prompt: "סול–לה–סול. מה עושה לה?", options: ["שכן", "עובר", "קפיצה באקורד"], answer: "שכן", explain: "יצא בצעד וחזר לאותו צליל." },
  { prompt: "סול–פה–מי. מה עושה פה?", options: ["עובר", "שכן", "שכן חלקי"], answer: "עובר", explain: "ממלא את הטרצה בין סול למי." },
  { prompt: "דו–מי–סול מעל I. מה עושה מי?", options: ["קפיצה באקורד", "עובר", "שכן"], answer: "קפיצה באקורד", explain: "דו, מי וסול הם אקורד אחד." },
  { prompt: "דו קופץ ללה, ויורד לסול. מה עושה לה?", options: ["שכן חלקי", "עובר", "שכן"], answer: "שכן חלקי", explain: "רק הצד השני שלו הוא צעד." },
  { prompt: "דו–רה–מי–פה–סול. כמה עוברים יש, אם האקורד הוא I?", options: ["שניים", "שלושה", "אחד"], answer: "שניים", explain: "רה ופה. מי הוא צליל של האקורד." },
];

const CLUE: Question[] = [
  { prompt: "מה הרמז החזק ביותר לצליל שלד?", options: ["הבס וההרמוניה תומכים בו", "הוא הכי גבוה", "הוא הכי ארוך"], answer: "הבס וההרמוניה תומכים בו", explain: "גובה ואורך עוזרים, אבל התמיכה קובעת." },
  { prompt: "איך זז בדרך כלל השלד של המנגינה?", options: ["בצעדים, כלפי מטה", "בקפיצות", "בצעדים, כלפי מעלה"], answer: "בצעדים, כלפי מטה", explain: "אל הצליל הראשון של הסולם." },
  { prompt: "צליל שלד נעלם לתיבה שלמה. הוא עדיין בתוקף?", options: ["כן, עד שצליל אחר מחליף אותו", "לא"], answer: "כן, עד שצליל אחר מחליף אותו", explain: "האוזן מחזיקה אותו." },
  { prompt: "צליל על פעמה חזקה הוא תמיד שלד?", options: ["לא", "כן"], answer: "לא", explain: "גם שכן יכול לעמוד על הפעמה הראשונה." },
  { prompt: "לשתי מנגינות שונות יכול להיות אותו שלד?", options: ["כן", "לא"], answer: "כן", explain: "ההבדל ביניהן הוא בקישוט." },
];

export const Unit02 = () => (
  <Lesson num={2} title="הקו שבתוך המנגינה" lede="במנגינה טובה יש קו פשוט שמחזיק אותה. שאר הצלילים חיים סביבו.">
    <Section id="ornaments" num="2.1" title="ארבע דרכים לקשט">
      <p>
        כמעט כל צליל שאינו שלד עושה אחד מארבעה דברים: <Term he="עובר" en="passing tone" def="ממלא בצעדים את הדרך בין שני צלילים שונים." />, <Term he="שכן" en="neighbor" def="יוצא צעד אחד מהצליל וחוזר אליו." />, <Term he="שכן חלקי" en="incomplete neighbor" def="צעד רק מצד אחד. מהצד השני הוא מגיע או הולך בקפיצה." /> או קפיצה בתוך האקורד.
      </p>
      <Layers title="מעל אקורד אחד" items={ORNAMENTS} />
    </Section>

    <Section id="tunes" num="2.2" title="שתי מנגינות מוכרות">
      <p>התחילו מהשלד. נגנו אותו כמה פעמים, ואז עלו שכבה אחרי שכבה עד המנגינה המלאה.</p>
      <Layers title="מה נשאר?" items={TUNES} />
    </Section>

    <Section id="stays" num="2.3" title="צליל שנשאר בתוקף">
      <p>צליל של השלד לא נגמר כשהמנגינה עוזבת אותו. הוא נגמר כשצליל אחר בא במקומו.</p>
      <Layers title="סי, לאורך שתי תיבות" items={STAYS} />
    </Section>

    <Section id="clues" num="2.4" title="איך יודעים?">
      <p>אין כלל אחד. יש רמזים, וכשכמה מהם מסכימים, האוזן כבר החליטה.</p>
      <Review
        items={[
          ["תמיכה", "הבס וההרמוניה עומדים מאחוריו."],
          ["קו", "הוא חלק מירידה בצעדים אל הבית."],
          ["מרכז", "צלילים אחרים מסתובבים סביבו וחוזרים אליו."],
          ["זמן", "הוא על פעמה חזקה, או נמשך."],
        ]}
      />
      <Callout label="ואם יש שתי תשובות?">
        <p style={{ margin: 0 }}>זה קורה. שני מוזיקאים טובים יכולים לשמוע שלד קצת אחר. מה שחשוב הוא לדעת להסביר מה כל צליל עושה.</p>
      </Callout>
    </Section>

    <Section id="grow" num="2.5" title="חמש מדרגות">
      <Garden title="מהשלד למנגינה" items={FIVE} />
    </Section>

    <Section id="drills" num="2.6" title="תרגול מהיר">
      <RichDrill title="מה עושה הצליל" list={NAME} />
      <RichDrill title="מה הרמז" list={CLUE} />
    </Section>

    <Onward unitId="02" blurb="לתת שם לכל קישוט, לקלף מנגינות, ולהצמיח אחת משלכם.">
      <b>הבא בתור - יחידה 3: מנגינה ובס.</b> הקו העליון הוא רק חצי מהשלד.
    </Onward>
  </Lesson>
);
