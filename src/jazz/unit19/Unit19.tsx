import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { GiantLab } from "../labs/GiantLab";
import { Examples, Lesson, Onward, Review } from "../lesson";
import { INSIDE, LAYERS, OLD, THREE } from "./examples";

const CHANGE: Question[] = [
  { prompt: "איזה ii מוסיפים לפני B♭7?", options: ["Fm7", "Cm7", "E♭m7"], answer: "Fm7", explain: "קווינטה מעל סי♭." },
  { prompt: "מה הדומיננטה המשנית של Gm7?", options: ["D7", "G7", "C7"], answer: "D7", explain: "ה־V של סול." },
  { prompt: "במה מחליפים את A7?", options: ["E♭7", "D7", "F♯7"], answer: "E♭7", explain: "טריטון ממנו." },
  { prompt: "איזה מוקטן מחבר בין F6 ל־Gm7?", options: ["F♯°7", "F°7", "A°7"], answer: "F♯°7", explain: "הבס עולה פה, פה♯, סול." },
  { prompt: "מה חייבים לבדוק אחרי כל שינוי?", options: ["את המנגינה מול האקורד", "את מספר האקורדים", "את הטמפו"], answer: "את המנגינה מול האקורד", explain: "אם המנגינה היא 11 טבעית מעל דומיננטה, למשל, מחפשים אקורד אחר." },
];

const CENTRE: Question[] = [
  { prompt: "שלושה מרכזים שמתחילים בפה:", options: ["פה, רה♭, לה", "פה, לה♭, סי", "פה, סי♭, מי♭"], answer: "פה, רה♭, לה", explain: "טרצות גדולות." },
  { prompt: "ושמתחילים בסול:", options: ["סול, מי♭, סי", "סול, מי, דו♯", "סול, דו, פה"], answer: "סול, מי♭, סי", explain: "סול–מי♭–סי–סול." },
  { prompt: "איזו דומיננטה מביאה לסי?", options: ["F♯7", "B7", "E7"], answer: "F♯7", explain: "קווינטה מעל סי." },
  { prompt: "כמה קבוצות שונות של שלושה מרכזים יש?", options: ["4", "3", "12"], answer: "4", explain: "שנים־עשר צלילים, שלושה בכל קבוצה." },
  { prompt: "Dm7 E♭7 | A♭maj7 B7 | Emaj7 G7 | Cmaj7. מה זה מחליף?", options: ["Dm7–G7–Cmaj7", "Cmaj7 ארבע תיבות", "בלוז בדו"], answer: "Dm7–G7–Cmaj7", explain: "אותה התחלה, אותו סוף." },
];

export const Unit19 = () => (
  <Lesson num={19} title="לשנות הרמוניה, ועד קולטריין" lede="האקורדים שעל הדף הם הצעה. נתחיל בשינוי קטן, ונגיע עד הרעיון של ג׳ון קולטריין: שלושה בתים במקום אחד.">
    <Section id="layers" num="19.1" title="המנגינה נשארת">
      <p>
        <Term he="רה־הרמוניזציה" en="reharmonization" def="לכתוב אקורדים חדשים למנגינה קיימת." /> היא לא קסם. יש ארבעה כלים, ואת כולם אתם כבר מכירים: ii לפני V, דומיננטה לפני כל אקורד, תחליף טריטון, ואקורד מוקטן שמחבר.
      </p>
      <Examples title="ארבע תיבות, חמש הרמוניות" items={LAYERS} />
      <p>ועל שיר אמיתי, בן יותר ממאה וחמישים שנה:</p>
      <Examples title="אותה מנגינה, שתי תקופות" items={OLD} />
      <Callout label="מבחן אחד לכל שינוי">
        <p style={{ margin: 0 }}>נגנו רק מנגינה ובס. אם שני הקווים האלה מספרים סיפור, האקורדים שביניהם כבר יסתדרו.</p>
      </Callout>
    </Section>

    <Section id="three" num="19.2" title="שלושה מרכזים">
      <p>
        בסוף שנות החמישים חיפש קולטריין דרך לצאת ממעגל הקווינטות. הוא חילק את האוקטבה לשלושה חלקים שווים, ונתן לכל <Term he="מרכז" en="tonal centre" def="צליל שמרגיש כמו בית לרגע, עם דומיננטה משלו." /> דומיננטה משלו. אותו רעיון של מרחקים שווים פגשנו בספר ברטוק, ביחידה 4.
      </p>
      <Examples title="דו, לה♭, מי" items={THREE} />
    </Section>

    <Section id="lab" num="19.3" title="לבנות את זה שלב אחרי שלב">
      <GiantLab />
    </Section>

    <Section id="inside" num="19.4" title="להחביא בתוך ii–V–I">
      <Examples title="שתי דרכים מאותה התחלה לאותו סוף" items={INSIDE} />
      <p>להאזנה: ג׳ון קולטריין, Giant Steps ו־Countdown. בשני זה בדיוק מה שקורה: ii–V–I רגילים, שמולאו בשלושה מרכזים.</p>
    </Section>

    <Section id="review" num="19.5" title="נקודות לחזרה">
      <Review
        items={[
          ["ii", "אפשר להוסיף לפני כל V."],
          ["משנית", "V של כל אקורד, לא רק של הבית."],
          ["תחליף", "דומיננטה במרחק טריטון."],
          ["מחבר", "מוקטן בין שתי מדרגות."],
          ["שלושה בתים", "טרצות גדולות: I, ‏♭VI, ‏III."],
          ["הבדיקה", "מנגינה ובס קודם."],
        ]}
      />
    </Section>

    <Section id="drills" num="19.6" title="תרגול מהיר">
      <RichDrill title="ארבעה כלים" list={CHANGE} />
      <RichDrill title="שלושה מרכזים" list={CENTRE} />
    </Section>

    <Onward unitId="19" blurb="שומעים מה הוחלף, מזהים מרכזים, וכותבים בס חדש למנגינה.">
      מנגינה אחת, וכל מה שלמדנו.
    </Onward>
  </Lesson>
);
