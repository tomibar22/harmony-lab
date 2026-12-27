import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { LeftLab } from "../labs/LeftLab";
import { Examples, Lesson, Onward, Review } from "../lesson";
import { RAGS, ROOM, SHELLS, STRIDE, TENTHS } from "./examples";

const WHICH: Question[] = [
  { prompt: "קו מהיר ביד ימין, טמפו גבוה. מה ביד שמאל?", options: ["shells", "סטרייד", "דצימות מתהלכות"], answer: "shells", explain: "שני צלילים, והיד לא נוסעת לשום מקום." },
  { prompt: "פסנתר סולו, אווירה של שנות העשרים. מה מתאים?", options: ["סטרייד", "shells", "אקורדים בלי שורש"], answer: "סטרייד", explain: "הבס והאקורד מחליפים תזמורת שלמה." },
  { prompt: "בלדה לבד, והבס צריך להישאר. מה חם ורחב?", options: ["דצימות", "shells נמוכים", "אקורדים צפופים"], answer: "דצימות", explain: "הטרצה עולה אוקטבה, והכול נושם." },
  { prompt: "יש נגן בס. מה הכי פחות נחוץ ביד שמאל?", options: ["השורש", "הטרצה", "הספטימה"], answer: "השורש", explain: "הבס כבר מנגן אותו. זו יחידה 3." },
  { prompt: "המנגינה ירדה עד דו האמצעי. מה עושים?", options: ["עוברים לשני צלילים נמוכים", "מנגנים אקורד מעל המנגינה", "מפסיקים לנגן מנגינה"], answer: "עוברים לשני צלילים נמוכים", explain: "מפנים לה מקום." },
];

const TONES: Question[] = [
  { prompt: "shell של Gm7 עם 7:", options: ["סול–פה", "סול–סי♭", "סול–רה"], answer: "סול–פה", explain: "7 של Gm7 היא פה." },
  { prompt: "shell של C7 עם 3:", options: ["דו–מי", "דו–מי♭", "דו–סי♭"], answer: "דו–מי", explain: "טרצה גדולה." },
  { prompt: "אחרי Gm7 עם 7, איזה shell של C7 הכי קרוב?", options: ["עם 3", "עם 7"], answer: "עם 3", explain: "פה יורד למי." },
  { prompt: "ואחריו, איזה shell של Fmaj7?", options: ["עם 7", "עם 3"], answer: "עם 7", explain: "מי נשאר במקום." },
  { prompt: "דצימה מעל A♭ באקורד A♭maj7:", options: ["דו", "מי♭", "סול"], answer: "דו", explain: "הטרצה, אוקטבה למעלה." },
  { prompt: "בסטרייד, מה הבס השני בתיבה?", options: ["הקווינטה", "הטרצה", "הספטימה"], answer: "הקווינטה", explain: "לרוב הקווינטה שמתחת לשורש." },
];

export const Unit16 = () => (
  <Lesson num={16} title="יד שמאל: סטרייד ו־shells" lede="עד עכשיו יד שמאל החזיקה אקורדים. עכשיו היא מקבלת תפקיד: לפעמים בס, לפעמים תוף, ולפעמים כמעט כלום.">
    <Section id="shells" num="16.1" title="שני צלילים">
      <p>
        ב־<Term he="shell" en="shell voicing" def="אקורד שנשארו ממנו שני צלילים: השורש, ועוד הטרצה, הסקסטה או הספטימה." /> נשארים רק השורש ועוד צליל אחד. הכלל פשוט: אם הבס זז בקווינטה, מחליפים בין 7 ל־3.
      </p>
      <Examples title="לסירוגין" items={SHELLS} />
    </Section>

    <Section id="tenths" num="16.2" title="דצימות">
      <Examples title="אותה טרצה, רחוק יותר" items={TENTHS} />
    </Section>

    <Section id="stride" num="16.3" title="סטרייד">
      <p>
        <Term he="סטרייד" en="stride" def="יד שמאל מנגנת בס נמוך על הפעמות החזקות ואקורד גבוה יותר על החלשות." /> התפתח מהרגטיים, בהארלם של שנות העשרים. היד עושה שני תפקידים, ולכן היא זזה כל פעמה.
      </p>
      <Examples title="לפני הסטרייד: ג׳ופלין" items={RAGS} />
      <p>ברגטיים כל תו כתוב, והשש־עשריות שוות. נגני הסטרייד לקחו את יד שמאל הזאת, הרחיבו אותה, והתחילו לאלתר.</p>
      <Examples title="בס, אקורד, בס, אקורד" items={STRIDE} />
      <p>להאזנה: ג׳יימס פ. ג׳ונסון ופאטס וולר לסטרייד, טדי וילסון לדצימות, באד פאוול ל־shells.</p>
    </Section>

    <Section id="lab" num="16.4" title="להחליף יד">
      <LeftLab />
    </Section>

    <Section id="room" num="16.5" title="להשאיר מקום">
      <Examples title="קו נמוך ביד ימין" items={ROOM} />
      <Callout label="לזכור">
        <p style={{ margin: 0 }}>שני צלילים קרובים נשמעים עכורים כשהם נמוכים. טרצה עובדת בערך מדו שמתחת לדו האמצעי ומעלה. מתחתיו עדיף ספטימה, או דצימה.</p>
      </Callout>
    </Section>

    <Section id="review" num="16.6" title="נקודות לחזרה">
      <Review
        items={[
          ["shell", "שורש ועוד 3 או 7."],
          ["בקווינטות", "7, ואז 3, ואז 7."],
          ["דצימה", "שורש, וטרצה אוקטבה מעל."],
          ["סטרייד", "בס על 1 ו־3, אקורד על 2 ו־4."],
          ["נמוך", "רק מרווחים רחבים."],
          ["מקום", "המנגינה יורדת? יד שמאל מצטמצמת."],
        ]}
      />
    </Section>

    <Section id="drills" num="16.7" title="תרגול מהיר">
      <RichDrill title="איזו יד שמאל" list={WHICH} />
      <RichDrill title="אילו צלילים" list={TONES} />
    </Section>

    <Onward unitId="16" blurb="מזהים יד שמאל, כותבים shells לשמונה תיבות, ומשלימים בס של סטרייד.">
      לא איזה אקורד, אלא מתי.
    </Onward>
  </Lesson>
);
