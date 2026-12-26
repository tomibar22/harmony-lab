import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { Layers, Lesson, Onward, Review } from "../lesson";
import { CHOPIN, COLOURS, STATION } from "./examples";

const STOP: Question[] = [
  { prompt: "ביצירה בפה מז'ור יש קדנצה בדו מז'ור. מהו דו בשלד?", options: ["V", "I", "IV"], answer: "V", explain: "דו הוא המדרגה החמישית של פה, גם כשהוא מתלבש כבית." },
  { prompt: "ביצירה בלה מינור יש קטע בדו מז'ור. מהו דו בשלד?", options: ["III", "I", "VI"], answer: "III", explain: "תחנה אהובה במינור, באמצע הדרך מ־i אל V." },
  { prompt: "ביצירה ברה מז'ור יש קטע בסי מינור. מהו סי בשלד?", options: ["vi", "ii", "iii"], answer: "vi", explain: "סי הוא המדרגה השישית של רה." },
  { prompt: "מה ההבדל בין דומיננטה משנית לתחנה?", options: ["כמה זמן נשארים, והאם יש קדנצה", "הצלילים שלהן"], answer: "כמה זמן נשארים, והאם יש קדנצה", explain: "דומיננטה משנית מצביעה. תחנה גם מתיישבת לרגע." },
  { prompt: "למה נקרא לזה טונליות אחת?", options: ["כי התחנות הן מדרגות של אותו בית", "כי אין צלילים זרים"], answer: "כי התחנות הן מדרגות של אותו בית", explain: "הסולם המקומי מתחלף. המסלול הגדול נשאר." },
];

const COLOUR: Question[] = [
  { prompt: "בדו מז'ור, איזה צליל הופך את IV ל־iv?", options: ["לה♭", "מי♭", "סי♭"], answer: "לה♭", explain: "פה, לה♭, דו." },
  { prompt: "בסול מז'ור, מהו ♭VI?", options: ["מי♭ מז'ור", "מי מינור", "פה מז'ור"], answer: "מי♭ מז'ור", explain: "המדרגה השישית של סול מינור." },
  { prompt: "במי מינור, מהו האקורד הנפוליטני?", options: ["פה מז'ור", "פה♯ מינור", "סול מז'ור"], answer: "פה מז'ור", explain: "מז'ור שהשורש שלו חצי טון מעל הבית." },
  { prompt: "לאן הולך בדרך כלל ♭II6?", options: ["אל V", "אל I", "אל IV"], answer: "אל V", explain: "הבס שלו הוא 4, צעד אחד מתחת ל־5." },
  { prompt: "החלפנו IV ב־iv. מה קרה לשלד?", options: ["כלום", "הוא הוחלף במינור"], answer: "כלום", explain: "השתנה הצבע של שלב אחד בדרך." },
];

export const Unit09 = () => (
  <Lesson num={9} title="טונליות אחת" lede="יוצאים לסולם אחר, נשארים שם קצת, וחוזרים. מרחוק זה נראה כמו עוד צעד באותה דרך.">
    <Section id="station" num="9.1" title="תחנה בדרך">
      <p>
        כשנשארים אצל אורח ואפילו עושים שם קדנצה, קוראים לזה <Term he="טוניקיזציה" en="tonicization" def="אקורד שאינו הטוניקה מקבל לרגע מעמד של בית." />. הבית הזמני הוא בעצמו מדרגה של הבית הגדול.
      </p>
      <Layers title="חמש תיבות" items={STATION} />
      <Callout label="לשמוע">
        <p style={{ margin: 0 }}>נגנו רק את שלוש התיבות הראשונות. זה נשמע סגור. עכשיו נגנו עד הסוף, ותגלו שהיינו באמצע משפט.</p>
      </Callout>
    </Section>

    <Section id="colour" num="9.2" title="צבע מהמינור">
      <p>
        <Term he="תערובת" en="mixture" def="אקורד או צליל שמושאלים מהמינור המקביל אל המז'ור, או להפך." /> לא מחליפה מסלול. היא מנמיכה צליל אחד, ומשנה את האור.
      </p>
      <Layers title="שלושה צבעים" items={COLOURS} />
    </Section>

    <Section id="chopin" num="9.3" title="שופן, ארבע תיבות">
      <Layers title="ארבע תחנות, דרך אחת" items={CHOPIN} />
    </Section>

    <Section id="sum" num="9.4" title="במבט אחד">
      <Review
        items={[
          ["תחנה", "סולם זמני שהוא מדרגה של הבית."],
          ["במז'ור", "התחנה השכיחה היא V."],
          ["במינור", "התחנה השכיחה היא III."],
          ["צבע", "iv, ♭VI ו־♭II ממלאים תפקידים מוכרים בצליל אחר."],
        ]}
      />
    </Section>

    <Section id="drills" num="9.5" title="תרגול מהיר">
      <RichDrill title="איזו תחנה" list={STOP} />
      <RichDrill title="איזה צבע" list={COLOUR} />
    </Section>

    <Onward unitId="09" blurb="להבחין בין IV ל־iv, לזהות תחנה, ולכתוב קדנצה נפוליטנית.">
      <b>הבא בתור - יחידה 10: הקטיעה.</b> מה קורה כשהשלד נעצר רגע לפני הסוף, ומתחיל שוב?
    </Onward>
  </Lesson>
);
