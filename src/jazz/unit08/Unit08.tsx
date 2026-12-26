import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { ThirdsLab } from "../labs/ThirdsLab";
import { Examples, Lesson, Onward, Review } from "../lesson";
import { FOUR, THIRDS, THREE, TWO, WHOLE } from "./examples";

const SHARE: Question[] = [
  { prompt: "איזו דומיננטה חולקת סולם מוקטן עם C7♭9?", options: ["E♭7♭9", "D7♭9", "F7♭9"], answer: "E♭7♭9", explain: "טרצה קטנה מעל דו." },
  { prompt: "ומי חולקת עם D7♭9?", options: ["A♭7♭9", "G7♭9", "E7♭9"], answer: "A♭7♭9", explain: "רה, פה, לה♭, סי. שתי טרצות קטנות מעל רה." },
  { prompt: "איזו דומיננטה לא באותה משפחה של G7♭9?", options: ["C7♭9", "B♭7♭9", "E7♭9"], answer: "C7♭9", explain: "המשפחה היא סול, סי♭, רה♭, מי." },
  { prompt: "איזה אקורד מוקטן הוא F7♭9 בלי שורש?", options: ["A°7", "F°7", "G°7"], answer: "A°7", explain: "לה, דו, מי♭, סול♭: מתחילים מהטרצה." },
  { prompt: "כמה סולמות מוקטנים שונים יש בסך הכול?", options: ["3", "4", "12"], answer: "3", explain: "כל אחד משרת ארבעה שורשים, ו־12 לחלק ל־4 הם 3." },
  { prompt: "וכמה סולמות של טונים שלמים?", options: ["2", "3", "6"], answer: "2", explain: "כל אחד משרת שישה שורשים." },
];

const WHICH: Question[] = [
  { prompt: "ב־G7♭9 מתחילים מסול ב:", options: ["חצי טון", "טון", "טרצה קטנה"], answer: "חצי טון", explain: "כדי לפגוש את ♭9, לה♭." },
  { prompt: "ב־G°7 מתחילים מסול ב:", options: ["טון", "חצי טון", "טרצה קטנה"], answer: "טון", explain: "לה, ולא לה♭." },
  { prompt: "איזה סולם מתאים ל־G7♯5 עם 9 טבעית?", options: ["טונים שלמים", "מוקטן", "alt"], answer: "טונים שלמים", explain: "הוא היחיד מהשלושה עם לה טבעי." },
  { prompt: "איזה סולם מתאים ל־G13♭9?", options: ["מוקטן", "טונים שלמים", "alt"], answer: "מוקטן", explain: "♭9 יחד עם 13 טבעית." },
  { prompt: "ומה מתאים ל־G7 עם ♭9 ו־♭13?", options: ["alt", "מוקטן", "טונים שלמים"], answer: "alt", explain: "לה♭ וגם מי♭." },
];

export const Unit08 = () => (
  <Lesson num={8} title="הסולם המוקטן וטונים שלמים" lede="שני סולמות שבנויים מצעדים שחוזרים. לכן כל מה שמנגנים בהם אפשר להזיז, והוא נשאר בפנים.">
    <Section id="two" num="8.1" title="חצי וטון, טון וחצי">
      <p>
        ב<Term he="סולם המוקטן" en="diminished scale" def="שמונה צלילים שבהם חצי טון וטון מתחלפים. לדומיננטה מתחילים בחצי טון, ולאקורד מוקטן בטון." /> שני גדלים של צעד מתחלפים. מה שקובע הוא מאיפה מתחילים.
      </p>
      <Examples title="אותם צעדים, שתי התחלות" items={TWO} />
    </Section>

    <Section id="four" num="8.2" title="ארבע דומיננטות באקורד אחד">
      <p>
        קחו 7♭9 והורידו את השורש. נשאר אקורד מוקטן. אקורד מוקטן מחלק את האוקטבה לארבעה חלקים שווים, ולכן הוא שייך לארבע דומיננטות באותה מידה.
      </p>
      <Examples title="G7♭9, ‏B♭7♭9, ‏D♭7♭9, ‏E7♭9" items={FOUR} />
    </Section>

    <Section id="lab" num="8.3" title="להזיז ולהישאר">
      <p>אם הסולם חוזר על עצמו כל טרצה קטנה, גם כל פריסה בתוכו יכולה לטפס בטרצות קטנות. ארבע פריסות, אקורד אחד.</p>
      <ThirdsLab />
      <Examples title="וגם במנגינה" items={THIRDS} />
    </Section>

    <Section id="whole" num="8.4" title="טונים שלמים">
      <p>כשכל הצעדים שווים, אין מרכז. זה טוב לדומיננטה שרוצים שתישאר באוויר עוד רגע.</p>
      <Examples title="G7♯5" items={WHOLE} />
    </Section>

    <Section id="three" num="8.5" title="שלושה צבעים לאותה דומיננטה">
      <p>אותה תיבה ראשונה, אותו סיום, ודומיננטה שונה באמצע. עברו ביניהן כמה פעמים.</p>
      <Examples title="Dm7–G7–Cmaj7" items={THREE} />
      <Callout label="איך מבדילים">
        <p style={{ margin: 0 }}>שואלים שני דברים. 9 או ♭9? ‏13 או ♭13? מוקטן: ♭9 ו־13. טונים שלמים: 9 ו־♭13. ‏alt: שתיהן נמוכות.</p>
      </Callout>
    </Section>

    <Section id="review" num="8.6" title="נקודות לחזרה">
      <Review
        items={[
          ["חצי־טון", "לדומיננטה עם ♭9."],
          ["טון־חצי", "לאקורד מוקטן."],
          ["ארבעה שורשים", "במרחק טרצה קטנה, עם אותו סולם."],
          ["♭9 בלי שורש", "אקורד מוקטן מהטרצה."],
          ["טונים שלמים", "7♯5 עם 9 טבעית. רק שני סולמות."],
          ["להזיז", "מוטיב או פריסה, בטרצות קטנות או בטונים."],
        ]}
      />
    </Section>

    <Section id="drills" num="8.7" title="תרגול מהיר">
      <RichDrill title="מי חולק עם מי" list={SHARE} />
      <RichDrill title="איזה סולם" list={WHICH} />
    </Section>

    <Onward unitId="08" blurb="מזהים את הסולם בשמיעה, בונים אקורדים, ומזיזים מוטיב בטרצות קטנות.">
      <b>הבא בתור - יחידה 9: מבנים עליונים.</b> משולש פשוט שהופך כל דומיננטה לצבעונית.
    </Onward>
  </Lesson>
);
