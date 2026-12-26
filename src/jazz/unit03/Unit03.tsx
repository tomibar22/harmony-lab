import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { SlashLab } from "../labs/SlashLab";
import { Examples, Lesson, Onward, Review, S } from "../lesson";
import { HOW, PHRYGIAN, SUS } from "./examples";

const BUILD: Question[] = [
  { prompt: "איזה משולש מנגנים מעל סול כדי לקבל G7sus?", options: ["פה מז׳ור", "סול מז׳ור", "רה מז׳ור"], answer: "פה מז׳ור", explain: "טון מתחת לשורש." },
  { prompt: "איזה משולש ל־C7sus?", options: ["סי♭ מז׳ור", "פה מז׳ור", "דו מז׳ור"], answer: "סי♭ מז׳ור", explain: "טון מתחת לדו." },
  { prompt: "איזה צליל מחליף את הטרצה ב־D7sus?", options: ["סול", "פה♯", "לה"], answer: "סול", explain: "הקוורטה של רה." },
  { prompt: "איזה משולש ל־Dsus♭9?", options: ["מי♭ מז׳ור", "דו מז׳ור", "מי מז׳ור"], answer: "מי♭ מז׳ור", explain: "חצי טון מעל השורש. כאן הבס מתחת למשולש." },
  { prompt: "F/G הוא:", options: ["G7sus", "Fmaj7", "Gm7"], answer: "G7sus", explain: "פה מז׳ור מעל בס סול." },
  { prompt: "איזה ii–V מתחבא ב־B♭7sus?", options: ["Fm7–B♭7", "Cm7–B♭7", "Fm7–E♭7"], answer: "Fm7–B♭7", explain: "הצלילים של Fm7 מעל סי♭." },
];

const FEEL: Question[] = [
  { prompt: "מה אין באקורד sus?", options: ["טריטון", "ספטימה", "שורש"], answer: "טריטון", explain: "בלי הטרצה הגדולה אין טריטון, ולכן אין משיכה חזקה." },
  { prompt: "באיזה אקורד הבס נמצא חצי טון מתחת למשולש?", options: ["sus♭9", "7sus", "maj7"], answer: "sus♭9", explain: "למשל פה מז׳ור מעל מי." },
  { prompt: "האם sus חייב להיפתר?", options: ["לא", "כן", "רק במינור"], answer: "לא", explain: "בג׳אז הוא יכול לעמוד לבדו, ולעבור ל־sus אחר." },
  { prompt: "איפה שמים טרצה גדולה באקורד sus?", options: ["מעל הקוורטה", "מתחת לקוורטה", "בבס"], answer: "מעל הקוורטה", explain: "במרחק ספטימה גדולה הן מסתדרות." },
  { prompt: "איזה מודוס מתאים ל־Esus♭9?", options: ["פריגי", "לידי", "דורי"], answer: "פריגי", explain: "בפריגי הדרגה השנייה נמוכה, והקוורטה זכה." },
];

export const Unit03 = () => (
  <Lesson num={3} title="sus ופריגי" lede="עד עכשיו הטרצה הייתה הצליל החשוב ביותר. הפעם מוציאים אותה, ומגלים אקורד שלא ממהר לשום מקום.">
    <Section id="sus" num="3.1" title="קוורטה במקום טרצה">
      <p>
        ב־<Term he="אקורד sus" en="suspended" def="דומיננטה שבה הקוורטה באה במקום הטרצה. השם בא מהשהיה, אבל בג׳אז היא לא חייבת להיפתר." /> הקוורטה תופסת את מקום הטרצה. בהרמוניה קלאסית היא השהיה, והיא חייבת לרדת. בג׳אז היא יכולה לרדת, ויכולה גם להישאר.
      </p>
      <Examples title="שלוש דרכים להשתמש ב־G7sus" items={SUS} />
    </Section>

    <Section id="how" num="3.2" title="איך בונים">
      <p>הדרך הקלה היא לחשוב על משולש ביד ימין ועל בס ביד שמאל. המשולש נמצא טון מתחת לבס.</p>
      <Examples title="אותו אקורד, ארבע פריסות" items={HOW} />
    </Section>

    <Section id="lab" num="3.3" title="מה עושה הבס">
      <p>כשהמשולש קבוע, הבס מחליט מה שומעים. עברו על כל שנים־עשר הבסים ושימו לב אילו מהם מרחפים.</p>
      <SlashLab />
    </Section>

    <Section id="phrygian" num="3.4" title="הפריגי">
      <p>
        אם ב־sus מורידים את 9 בחצי טון, מתקבל <S>sus♭9</S>. השם השני שלו הוא האקורד הפריגי, כי הצלילים שלו באים מהמודוס הפריגי. ה־♭9 יושבת חצי טון מעל השורש, והחיכוך הזה הוא כל הצבע: אין כאן טרצה שהוא יפריע לה.
      </p>
      <Examples title="Esus♭9" items={PHRYGIAN} />
      <Callout label="לשמוע">
        <p style={{ margin: 0 }}>האזינו ל־Maiden Voyage של הרבי הנקוק, שכל האקורדים בו הם sus, ול־Flamenco Sketches של מיילס דייוויס, שיש בו קטע פריגי ארוך.</p>
      </Callout>
    </Section>

    <Section id="review" num="3.5" title="נקודות לחזרה">
      <Review
        items={[
          ["sus", "קוורטה במקום טרצה. בלי טריטון, ולכן בלי לחץ."],
          ["הדרך המהירה", "משולש מז׳ורי טון מתחת לבס."],
          ["ii ו־V יחד", "Dm7 מעל סול הוא G7sus."],
          ["טרצה", "מותרת, אם היא מעל הקוורטה."],
          ["פריגי", "משולש מז׳ורי חצי טון מעל הבס."],
        ]}
      />
    </Section>

    <Section id="drills" num="3.6" title="תרגול מהיר">
      <RichDrill title="משולש ובס" list={BUILD} />
      <RichDrill title="איך זה מתנהג" list={FEEL} />
    </Section>

    <Onward unitId="03" blurb="שומעים אם אקורד נפתר או מרחף, בונים sus על המקלדת, ומתאימים בס למשולש.">
      <b>הבא בתור - יחידה 4: יד שמאל בלי שורש.</b> הבס עובר לנגן הבס, ויד שמאל משתחררת.
    </Onward>
  </Lesson>
);
