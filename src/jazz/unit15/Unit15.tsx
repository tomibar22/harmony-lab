import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { BlockLab } from "../labs/BlockLab";
import { Examples, Lesson, Onward, Review } from "../lesson";
import { CLOSE, DROP, PASS, TUNE } from "./examples";

const WHO: Question[] = [
  { prompt: "הבית הוא F6, והמנגינה על לה. איזה אקורד?", options: ["F6", "מוקטן"], answer: "F6", explain: "לה היא הטרצה." },
  { prompt: "הבית הוא F6, והמנגינה על סול.", options: ["מוקטן", "F6"], answer: "מוקטן", explain: "סול לא שייך ל־F6." },
  { prompt: "הבית הוא E♭6, והמנגינה על דו.", options: ["E♭6", "מוקטן"], answer: "E♭6", explain: "דו הוא 6." },
  { prompt: "הבית הוא E♭6, והמנגינה על רה.", options: ["מוקטן", "E♭6"], answer: "מוקטן", explain: "רה, פה, לה♭, סי." },
  { prompt: "הבית הוא Gm6, והמנגינה על מי.", options: ["Gm6", "מוקטן"], answer: "Gm6", explain: "מי הוא הסקסטה." },
  { prompt: "הבית הוא Gm6, והמנגינה על פה♯.", options: ["מוקטן", "Gm6"], answer: "מוקטן", explain: "פה♯ הוא הצליל המוביל." },
];

const DROPS: Question[] = [
  { prompt: "איזה קול יורד ב־drop 2?", options: ["השני מלמעלה", "השני מלמטה", "העליון"], answer: "השני מלמעלה", explain: "סופרים מהמנגינה." },
  { prompt: "מי–סול–לה–דו הופך ב־drop 2 ל:", options: ["לה–מי–סול–דו", "סול–מי–לה–דו", "דו–מי–סול–לה"], answer: "לה–מי–סול–דו", explain: "לה, השני מלמעלה, ירד אוקטבה." },
  { prompt: "רה–פה–סול–סי הופך ב־drop 2 ל:", options: ["סול–רה–פה–סי", "פה–רה–סול–סי", "רה–סול–סי–פה"], answer: "סול–רה–פה–סי", explain: "הפעם סול הוא השני מלמעלה." },
  { prompt: "מה לא משתנה ב־drop 2?", options: ["המנגינה", "הרווחים בין הקולות", "הצליל הנמוך"], answer: "המנגינה", explain: "העליון נשאר במקומו." },
  { prompt: "איזה מוקטן מתאים לצליל כרומטי בדו מז׳ור?", options: ["F♯°7", "B°7", "G°7"], answer: "F♯°7", explain: "המוקטן שמוביל ל־G, הדומיננטה." },
];

export const Unit15 = () => (
  <Lesson num={15} title="אקורדי בלוק" lede="מה אם כל צליל במנגינה יביא איתו אקורד שלם? עם שני אקורדים בלבד זה אפשרי, ואפילו במהירות.">
    <Section id="close" num="15.1" title="ארבעה קולות צמודים">
      <p>
        ב<Term he="אקורדי בלוק" en="block chords / locked hands" def="הרמון שבו כל צליל של המנגינה מקבל אקורד של ארבעה קולות, והכול זז יחד." /> שואלים על כל צליל שאלה אחת: הוא שייך לאקורד? אם כן, הוא מקבל סקסטה. אם לא, מוקטן.
      </p>
      <Examples title="C6 ומוקטן מתחת למנגינה" items={CLOSE} />
    </Section>

    <Section id="lab" num="15.2" title="ארבע דרכים לידיים">
      <p>
        הפסנתרנים מילט בקנר וג׳ורג׳ שירינג הכפילו את המנגינה ביד שמאל. אחרים פתחו את האקורד ב־<Term he="drop 2" en="drop 2" def="לוקחים אקורד צפוף, ומורידים את הקול השני מלמעלה אוקטבה." />.
      </p>
      <BlockLab />
      <Examples title="מצפוף לפתוח" items={DROP} />
    </Section>

    <Section id="pass" num="15.3" title="צלילים עוברים">
      <p>לצליל עובר מהסולם יש מוקטן אחד, ולצליל כרומטי יש מוקטן אחר. שניהם מובילים קדימה.</p>
      <Examples title="שני מוקטנים" items={PASS} />
    </Section>

    <Section id="tune" num="15.4" title="משפט שלם">
      <Examples title="אותה מנגינה, לבד ובאקורדי בלוק" items={TUNE} />
      <Callout label="כאן שתי הדרכים נפגשות">
        <p style={{ margin: 0 }}>בדרך של אקורד וסולם מדברים על סולם ביבופ מז׳ורי, ומהרמנים את הצלילים שלו באקורד ובמוקטן. אצל האריס זה סולם הסקסטה־מוקטן. אלה אותם שמונה צלילים, ואותם שני אקורדים. רק הסיפור שונה.</p>
      </Callout>
      <p>להאזנה: ההקלטות של חמישיית ג׳ורג׳ שירינג משנות החמישים, וסולואים של בארי האריס בבלדות.</p>
    </Section>

    <Section id="review" num="15.5" title="נקודות לחזרה">
      <Review
        items={[
          ["השאלה", "הצליל שייך לאקורד או לא?"],
          ["שייך", "סקסטה, צפופה, מתחת למנגינה."],
          ["לא שייך", "מוקטן."],
          ["כרומטי", "המוקטן של V של V."],
          ["הכפלה", "יד שמאל מכפילה את המנגינה."],
          ["drop 2", "השני מלמעלה יורד אוקטבה."],
        ]}
      />
    </Section>

    <Section id="drills" num="15.6" title="תרגול מהיר">
      <RichDrill title="סקסטה או מוקטן" list={WHO} />
      <RichDrill title="לפתוח את האקורד" list={DROPS} />
    </Section>

    <Onward unitId="15" blurb="משלימים קולות מתחת למנגינה, פותחים ל־drop 2, ומחפשים אקורד שנשאר סגור.">
      <b>הבא בתור - יחידה 16: יד שמאל, סטרייד ו־shells.</b> חוזרים למטה, אל הבס.
    </Onward>
  </Lesson>
);
