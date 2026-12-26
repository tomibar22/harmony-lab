import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { TritoneLab } from "../labs/TritoneLab";
import { Examples, Lesson, Onward, Review } from "../lesson";
import { CHAINS, SHARED, TUNE } from "./examples";

const SWAP: Question[] = [
  { prompt: "התחליף של G7:", options: ["D♭7", "D7", "A♭7"], answer: "D♭7", explain: "סול ורה♭ במרחק טריטון." },
  { prompt: "התחליף של C7:", options: ["G♭7", "F7", "D♭7"], answer: "G♭7", explain: "דו וסול♭." },
  { prompt: "התחליף של F7:", options: ["B7", "B♭7", "E7"], answer: "B7", explain: "פה וסי." },
  { prompt: "התחליף של A7:", options: ["E♭7", "E7", "B♭7"], answer: "E♭7", explain: "לה ומי♭." },
  { prompt: "התחליף של B♭7:", options: ["E7", "E♭7", "A7"], answer: "E7", explain: "סי♭ ומי." },
  { prompt: "התחליף של D7:", options: ["A♭7", "A7", "G7"], answer: "A♭7", explain: "רה ולה♭." },
];

const WHY: Question[] = [
  { prompt: "מה משותף ל־G7 ול־D♭7?", options: ["3 ו־7", "השורש", "הקווינטה"], answer: "3 ו־7", explain: "פה וסי, בתפקידים מוחלפים." },
  { prompt: "לאן יורד הבס אחרי D♭7, בדרך לדו?", options: ["חצי טון", "קווינטה", "טון"], answer: "חצי טון", explain: "רה♭ לדו." },
  { prompt: "המנגינה היא הקווינטה של G7. מה היא ב־D♭7?", options: ["♭9", "♯11", "13"], answer: "♭9", explain: "רה הוא חצי טון מעל רה♭." },
  { prompt: "המנגינה היא השורש של G7. מה היא ב־D♭7?", options: ["♯11", "5", "♭9"], answer: "♯11", explain: "סול הוא טריטון מעל רה♭." },
  { prompt: "איזה אקורד בהרמוניה הקלאסית נשמע כמו D♭7 בדרך לדו?", options: ["סקסטה מוגדלת", "סקסטה נפוליטנית", "ספטאקורד מוקטן"], answer: "סקסטה מוגדלת", explain: "גם שם הצליל שנכתב סי עולה לדו, והבס יורד אליו בחצי טון." },
];

export const Unit05 = () => (
  <Lesson num={5} title="תחליף הטריטון" lede="G7 ו־D♭7 רחוקים זה מזה ככל שאפשר במעגל. ובכל זאת אפשר להחליף ביניהם באמצע שיר, ויד ימין לא תרגיש.">
    <Section id="shared" num="5.1" title="שני צלילים, שני שורשים">
      <p>
        בדומיננטה, 3 ו־7 יוצרות טריטון. טריטון הוא חצי אוקטבה, ולכן כשהופכים אותו מקבלים שוב טריטון. לכן אותם שני צלילים שייכים לשתי דומיננטות, והשורשים שלהן גם הם במרחק טריטון. זה <Term he="תחליף טריטון" en="tritone substitution" def="להחליף דומיננטה בדומיננטה שהשורש שלה במרחק טריטון. 3 ו־7 נשארות, והבס יורד אל היעד בחצי טון." />.
      </p>
      <Examples title="G7 ו־D♭7" items={SHARED} />
    </Section>

    <Section id="chains" num="5.2" title="שרשרת">
      <p>במעגל של דומיננטות אפשר להחליף כל אקורד שני, ואז הבס יורד בסולם כרומטי. כאן אתם מחליטים את מי להחליף.</p>
      <TritoneLab />
      <Examples title="עוד שרשראות" items={CHAINS} />
    </Section>

    <Section id="tune" num="5.3" title="מה קורה למנגינה">
      <p>
        השלד לא משתנה, אבל המנגינה כן מרגישה את ההחלפה. כל צליל מקבל מספר חדש. צלילים רגילים נעשים משונים, ומשונים נעשים רגילים.
      </p>
      <Examples title="אותו צליל לפני ואחרי" items={TUNE} />
      <Callout label="מתי להחליף">
        <p style={{ margin: 0 }}>נגנו את המנגינה עם הבס החדש בלבד. אם היא נשמעת טוב בשני קולות, גם האקורד המלא יעבוד.</p>
      </Callout>
    </Section>

    <Section id="ties" num="5.4" title="כבר פגשתם את זה">
      <p>
        בספר ההרמוניה קראו לזה <a href="#/unit/25">סקסטה מוגדלת</a>: אקורד שיורד בחצי טון אל המטרה. בספר ברטוק קראו לזה <a href="#/bartok/02">קוטב נגדי</a>. שלושה עולמות מצאו את אותה דלת.
      </p>
    </Section>

    <Section id="review" num="5.5" title="נקודות לחזרה">
      <Review
        items={[
          ["3 ו־7", "מתחלפות בתפקיד, והצלילים נשארים."],
          ["השורש", "זז בטריטון."],
          ["הבס", "יורד בחצי טון אל היעד."],
          ["המנגינה", "מקבלת מספר חדש. 5 הופכת ל־♭9, ו־1 ל־♯11."],
          ["עם ii", "אפשר להביא לתחליף גם את ה־ii שלו."],
        ]}
      />
    </Section>

    <Section id="drills" num="5.6" title="תרגול מהיר">
      <RichDrill title="מה התחליף" list={SWAP} />
      <RichDrill title="למה זה עובד" list={WHY} />
    </Section>

    <Onward unitId="05" blurb="מוצאים תחליפים, כותבים בס כרומטי, ומסמנים איפה הוחלף אקורד.">
      <b>הבא בתור - יחידה 6: מודוס לכל אקורד.</b> עד כאן ניגנו אקורדים. מכאן מנגנים מעליהם.
    </Onward>
  </Lesson>
);
