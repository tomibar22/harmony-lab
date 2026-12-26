import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { Garden, Layers, Lesson, Onward, Review } from "../lesson";
import { BACH, HELD, LONG } from "./examples";

const HOLD: Question[] = [
  { prompt: "דו–מי–סול הופך למי–סול–דו, ובדרך עבר אקורד אחד. כמה הרמוניות בשלד?", options: ["אחת", "שתיים", "שלוש"], answer: "אחת", explain: "I ו־I6 הם אותה הרמוניה." },
  { prompt: "בחילופי קולות, המנגינה הולכת 3–2–1. מה עושה הבס?", options: ["1–2–3", "3–2–1", "1–5–1"], answer: "1–2–3", explain: "אותם צלילים, בכיוון הפוך." },
  { prompt: "V–I64–V. מה עושה I64?", options: ["שכן", "חוזר הביתה", "פותח משפט"], answer: "שכן", explain: "הבס נשאר על 5. זה עדיין V." },
  { prompt: "הבס יורד סולם שלם מ־1 ל־1. מה נשאר בשלד?", options: ["I אחד", "שמונה אקורדים", "I ו־V"], answer: "I אחד", explain: "הסולם ממלא אוקטבה בתוך I." },
  { prompt: "מה הכי נוח להאריך?", options: ["I ו־V", "רק I", "רק אקורדים מהופכים"], answer: "I ו־V", explain: "וגם אקורדים אחרים, כשהמשפט מתעכב עליהם." },
];

const TOOL: Question[] = [
  { prompt: "I–IV64–I. באיזה כלי השתמשו?", options: ["שכנים", "חילופי קולות", "מעבר אוקטבה"], answer: "שכנים", explain: "הבס עמד במקום." },
  { prompt: "סי–לה–סול מעל סול–לה–סי. באיזה כלי?", options: ["חילופי קולות", "שכנים", "קפיצות באקורד"], answer: "חילופי קולות", explain: "שני הקולות החליפו צלילים." },
  { prompt: "הבס מנגן I, I6, I. באיזה כלי?", options: ["קפיצות באקורד", "שכנים", "צלילים עוברים"], answer: "קפיצות באקורד", explain: "הבס טייל על צלילי האקורד." },
  { prompt: "איך יודעים שיצאנו מהאקורד?", options: ["הבס והמנגינה עברו יחד לצלילים אחרים של השלד", "הגיע אקורד עם שם אחר"], answer: "הבס והמנגינה עברו יחד לצלילים אחרים של השלד", explain: "שם חדש לא מספיק. צריך יעד חדש." },
  { prompt: "משפט של שמונה תיבות. שש הראשונות על I. זה מוזר?", options: ["לא, זה נפוץ", "כן"], answer: "לא, זה נפוץ", explain: "הרבה משפטים מותחים את I, ומשאירים את V לסוף." },
];

export const Unit05 = () => (
  <Lesson num={5} title="אקורד אחד, הרבה זמן" lede="אקורד יכול להימשך הרבה אחרי שהפסיקו לנגן אותו, כל עוד מה שבא אחריו מסתובב סביבו.">
    <Section id="held" num="5.1" title="להישאר ולזוז">
      <p>
        כשאקורדים אחרים רק עוברים או שכנים, האקורד שהם מקשטים נשאר בתוקף. זו <Term he="הארכה" en="prolongation" def="אקורד אחד ממשיך לשלוט, גם כשאקורדים אחרים נשמעים בדרך." />. אחד הכלים היפים הוא <Term he="חילופי קולות" en="voice exchange" def="שני קולות מחליפים ביניהם צלילים של אותו אקורד: מה שהיה למעלה עובר למטה, ולהפך." />.
      </p>
      <Layers title="שלוש דרכים" items={HELD} />
    </Section>

    <Section id="bach" num="5.2" title="אוקטבה שלמה בתוך I">
      <Layers title="הבס יורד סולם" items={BACH} />
      <Callout label="לשמוע כך">
        <p style={{ margin: 0 }}>החזיקו סול נמוך בפסנתר עד סוף התיבה הראשונה, ונגנו את הכורל מעליו. ההרמוניה מתחלפת, והבית לא.</p>
      </Callout>
    </Section>

    <Section id="tools" num="5.3" title="הכלים">
      <Review
        items={[
          ["קפיצות", "הבס מטייל בין צלילי האקורד: I, I6, I."],
          ["מילוי", "צלילים עוברים בין הקפיצות: I, V43, I6."],
          ["שכנים", "יציאה וחזרה: I, V65, I."],
          ["חילופים", "המנגינה והבס מחליפים צלילים."],
        ]}
      />
    </Section>

    <Section id="grow" num="5.4" title="למלא זמן">
      <Garden title="הרמוניה ארוכה" items={LONG} />
    </Section>

    <Section id="drills" num="5.5" title="תרגול מהיר">
      <RichDrill title="מה נשאר בתוקף" list={HOLD} />
      <RichDrill title="באיזה כלי" list={TOOL} />
    </Section>

    <Onward unitId="05" blurb="לשמוע אם יצאנו מהאקורד, לכתוב חילופי קולות, ולקלף ארבע תיבות.">
      <b>הבא בתור - יחידה 6: שני קולות בקו אחד.</b> גם מנגינה בודדת יכולה להסתיר הרמוניה שלמה.
    </Onward>
  </Lesson>
);
