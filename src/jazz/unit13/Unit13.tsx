import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { SixthLab } from "../labs/SixthLab";
import { Examples, Lesson, Onward, Review } from "../lesson";
import { APART, BUILD, NAMES, STEPS } from "./examples";

const PAIR: Question[] = [
  { prompt: "איזה מוקטן משלים את F6?", options: ["E°7", "F°7", "C°7"], answer: "E°7", explain: "חצי טון מתחת לשורש." },
  { prompt: "ואיזה משלים את B♭6?", options: ["A°7", "B°7", "F°7"], answer: "A°7", explain: "לה, דו, מי♭, סול♭." },
  { prompt: "ואת Dm6?", options: ["C♯°7", "D°7", "E♭°7"], answer: "C♯°7", explain: "במינור המוקטן זהה לזה של המז'ור." },
  { prompt: "איזה צליל נוסף לסולם G מז'ור?", options: ["מי♭", "סי♭", "דו♯"], answer: "מי♭", explain: "בין 5, רה, ל־6, מי." },
  { prompt: "ולסולם E♭ מז'ור?", options: ["סי", "פה♯", "רה♭"], answer: "סי", explain: "בין סי♭ לדו." },
];

const REST: Question[] = [
  { prompt: "בסולם של C6: מה עומד על הדרגה השנייה, רה?", options: ["מוקטן", "C6"], answer: "מוקטן", explain: "כל דרגה שנייה בסולם היא מוקטן." },
  { prompt: "ומה עומד על לה?", options: ["C6", "מוקטן"], answer: "C6", explain: "לה הוא 6, צליל של הבית." },
  { prompt: "ועל פה?", options: ["מוקטן", "C6"], answer: "מוקטן", explain: "פה, לה♭, סי, רה." },
  { prompt: "כמה היפוכים של C6 יש בסולם?", options: ["ארבעה", "שמונה", "שניים"], answer: "ארבעה", explain: "אחד על כל צליל של האקורד." },
  { prompt: "איזו דומיננטה מסתתרת במוקטן של C6?", options: ["G7♭9", "C7♭9", "F7♭9"], answer: "G7♭9", explain: "סי, רה, פה, לה♭ הם G7♭9 בלי שורש." },
];

export const Unit13 = () => (
  <Lesson num={13} title="סולם הסקסטה־מוקטן" lede="הרעיון המרכזי של בארי האריס: בית ותנועה שנמצאים באותו סולם, ומתחלפים בכל צעד.">
    <Section id="build" num="13.1" title="שני אקורדים, שמונה צלילים">
      <p>
        קחו את אקורד הבית עם סקסטה, ואת האקורד המוקטן שמוביל אליו. ארבעה ועוד ארבעה, ויוצא <Term he="סולם הסקסטה־מוקטן" en="sixth diminished scale" def="סולם של שמונה צלילים: אקורד סקסטה (מז'ורי או מינורי) ועוד האקורד המוקטן שחצי טון מתחת לשורש." />.
      </p>
      <Examples title="C6 ועוד B°7" items={BUILD} />
    </Section>

    <Section id="steps" num="13.2" title="אקורד על כל מדרגה">
      <p>בונים אקורד מכל צליל, ומדלגים תמיד על אחד. יוצאים רק שני אקורדים, לסירוגין.</p>
      <Examples title="לעלות במדרגות" items={STEPS} />
    </Section>

    <Section id="lab" num="13.3" title="לטייל בסולם">
      <p>בגלגל: צבע אחד לצלילי הבית, וצבע שני למוקטן. הקישו עליהם לפי הסדר, ואחר כך בקפיצות.</p>
      <SixthLab />
    </Section>

    <Section id="apart" num="13.4" title="תנועה נגדית">
      <p>כי כל צעד מחליף אקורד, שתי הידיים יכולות ללכת בכיוונים הפוכים ותמיד להסכים.</p>
      <Examples title="הידיים נפרדות" items={APART} />
    </Section>

    <Section id="names" num="13.5" title="לא להתבלבל בשמות">
      <Examples title="שני סולמות של שמונה צלילים" items={NAMES} />
      <Callout label="לזכור">
        <p style={{ margin: 0 }}>הסקסטה־מוקטן הוא לא סולם שמנגנים לו מנגינות. הוא מפה של אקורדים: איפה הבית, ומה מחבר בין בית לבית.</p>
      </Callout>
    </Section>

    <Section id="review" num="13.6" title="נקודות לחזרה">
      <Review
        items={[
          ["הסולם", "אקורד סקסטה ועוד המוקטן שמתחתיו."],
          ["מז'ור", "המז'ור הרגיל, עם חצי טון בין 5 ל־6."],
          ["מינור", "אותו דבר, עם ♭3."],
          ["לסירוגין", "בית, תנועה, בית, תנועה."],
          ["המוקטן", "דומיננטה עם ♭9 בלי שורש."],
          ["נגדי", "שתי ידיים בכיוונים הפוכים, תמיד באותו אקורד."],
        ]}
      />
    </Section>

    <Section id="drills" num="13.7" title="תרגול מהיר">
      <RichDrill title="מי משלים את מי" list={PAIR} />
      <RichDrill title="בית או תנועה" list={REST} />
    </Section>

    <Onward unitId="13" blurb="שומעים אם הגענו הביתה, בונים את שני האקורדים, ומשלימים מדרגות.">
      <b>הבא בתור - יחידה 14: אקורדים שזזים.</b> לוקחים את הסולם הזה אל תוך ii–V–I.
    </Onward>
  </Lesson>
);
