import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { MoveLab } from "../labs/MoveLab";
import { Examples, Lesson, Onward, Review } from "../lesson";
import { BORROW, ROAD, SAME, WALK } from "./examples";

const SIXTH: Question[] = [
  { prompt: "Gm7 הוא בעצם:", options: ["B♭6", "G6", "E♭6"], answer: "B♭6", explain: "הסקסטה של הטרצה שלו: סי♭, רה, פה, סול." },
  { prompt: "Em7 הוא בעצם:", options: ["G6", "E6", "C6"], answer: "G6", explain: "סול, סי, רה, מי." },
  { prompt: "Dm7♭5 הוא בעצם:", options: ["Fm6", "F6", "Dm6"], answer: "Fm6", explain: "פה, לה♭, דו, רה." },
  { prompt: "Bm7♭5 הוא בעצם:", options: ["Dm6", "Bm6", "D6"], answer: "Dm6", explain: "רה, פה, לה, סי." },
  { prompt: "איזו סקסטה מינורית נותנת C7alt?", options: ["D♭m6", "Cm6", "Gm6"], answer: "D♭m6", explain: "חצי טון מעל הדומיננטה." },
  { prompt: "ואיזו נותנת C9?", options: ["Gm6", "D♭m6", "Cm6"], answer: "Gm6", explain: "קווינטה מעל הדומיננטה: סול, סי♭, רה, מי." },
];

const MOVE: Question[] = [
  { prompt: "איזה מוקטן מתחלף עם Dm7?", options: ["E°7", "D°7", "F°7"], answer: "E°7", explain: "Dm7 הוא F6, והמוקטן שלו חצי טון מתחת לפה." },
  { prompt: "ועם Am7?", options: ["B°7", "A°7", "C°7"], answer: "B°7", explain: "Am7 הוא C6, והמוקטן שלו חצי טון מתחת לדו." },
  { prompt: "צליל מושאל הוא:", options: ["קול אחד מהאקורד השכן", "צליל מסולם זר", "הכפלה של הבס"], answer: "קול אחד מהאקורד השכן", explain: "שלושה קולות של הבית ואחד של המוקטן, או להפך." },
  { prompt: "שתי תיבות של אותו אקורד. מה עושה האריס?", options: ["מזיז את האקורד בסולם שלו", "מחכה", "מחליף סולם"], answer: "מזיז את האקורד בסולם שלו", explain: "כל קול מדרגה אחת." },
  { prompt: "איפה שמים את האקורד המוקטן?", options: ["במקום קצר או חלש", "על הפעמה הארוכה", "רק בסוף"], answer: "במקום קצר או חלש", explain: "כך הוא נשמע כתנועה, והבית נשאר ברור." },
];

export const Unit14 = () => (
  <Lesson num={14} title="אקורדים שזזים" lede="על הדף כתוב Dm7 לשתי תיבות. אפשר להחזיק אותו, ואפשר לתת לו ללכת.">
    <Section id="same" num="14.1" title="כל אקורד הוא סקסטה">
      <p>כדי להשתמש בסולם מהיחידה הקודמת צריך לדעת איזו סקסטה מסתתרת בכל אקורד. התרגום פשוט.</p>
      <Examples title="צלילים זהים, שמות שונים" items={SAME} />
    </Section>

    <Section id="road" num="14.2" title="ii–V–I בשלוש סקסטות">
      <p>
        ל־<span dir="ltr">V</span> בוחרים <Term he="סקסטה מינורית מעל הדומיננטה" en="minor sixth, a half step above" def="אקורד מינורי עם סקסטה, חצי טון מעל שורש הדומיננטה. הוא נותן את כל הצלילים של alt." />: חצי טון מעל השורש. היד כמעט לא זזה.
      </p>
      <Examples title="F6, ‏A♭m6, ‏G6" items={ROAD} />
    </Section>

    <Section id="walk" num="14.3" title="להזיז במקום להחזיק">
      <Examples title="שתי תיבות של Dm7" items={WALK} />
      <MoveLab />
    </Section>

    <Section id="borrow" num="14.4" title="לשאול צליל מהשכן">
      <p>
        לא חייבים להזיז את כולם. <Term he="צליל מושאל" en="borrowed note" def="קול אחד שנלקח מהאקורד השכן בסולם, ואז נפתר אל האקורד שלו." /> הוא קול אחד שמתעכב באקורד השכן ואז נופל למקומו. ככה נולדים צבעים שקשה לתת להם שם, וקל מאוד לשמוע.
      </p>
      <Examples title="קול אחד מאחר" items={BORROW} />
      <Callout label="ומה עם השם?">
        <p style={{ margin: 0 }}>בחלק השני כל צליל היה מספר: 9, ‏11, ‏♭13. כאן הוא תנועה: מאיפה הוא בא ולאן הוא הולך. אותו צליל, שתי שאלות.</p>
      </Callout>
    </Section>

    <Section id="review" num="14.5" title="נקודות לחזרה">
      <Review
        items={[
          ["m7", "הסקסטה של הטרצה שלו."],
          ["m7♭5", "סקסטה מינורית של הטרצה שלו."],
          ["alt", "סקסטה מינורית חצי טון מעל."],
          ["לזוז", "כל קול מדרגה אחת בסולם."],
          ["מושאל", "קול אחד מהשכן, שנפתר."],
          ["קצב", "הבית ארוך, המוקטן קצר."],
        ]}
      />
    </Section>

    <Section id="drills" num="14.6" title="תרגול מהיר">
      <RichDrill title="לתרגם לסקסטה" list={SIXTH} />
      <RichDrill title="איך זזים" list={MOVE} />
    </Section>

    <Onward unitId="14" blurb="מתרגמים אקורדים, מזיזים פריסה מדרגה, ומחברים ii–V–I בארבעה קולות.">
      <b>הבא בתור - יחידה 15: אקורדי בלוק.</b> כשהמנגינה מובילה את כל הקולות.
    </Onward>
  </Lesson>
);
