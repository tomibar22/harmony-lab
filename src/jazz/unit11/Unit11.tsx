import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { DimLab } from "../labs/DimLab";
import { Examples, Lesson, Onward, Review } from "../lesson";
import { LINES, MINOR, ONE, WORK } from "./examples";

const COVER: Question[] = [
  { prompt: "איזה סולם דומיננטה מכסה את Cm7–F7?", options: ["F7", "C7", "B♭7"], answer: "F7", explain: "Cm7 כולו בתוך הסולם של F7." },
  { prompt: "ואת Fm7–B♭7?", options: ["B♭7", "F7", "E♭7"], answer: "B♭7", explain: "ה־V קובע." },
  { prompt: "ואת Bm7–E7?", options: ["E7", "B7", "A7"], answer: "E7", explain: "ii ו־V של לה." },
  { prompt: "איזה סולם מנגנים על Dm7♭5, לפני G7?", options: ["B♭7", "G7", "D7"], answer: "B♭7", explain: "טרצה קטנה מעל G7. ‏Dm7♭5 הוא B♭9 בלי שורש." },
  { prompt: "ועל Am7♭5, לפני D7?", options: ["F7", "D7", "A7"], answer: "F7", explain: "טרצה קטנה מעל רה." },
  { prompt: "ובאיזה צליל עוצרים כשמגיעים ל־D7?", options: ["פה♯", "פה", "לה"], answer: "פה♯", explain: "הטרצה של D7." },
];

const DIM: Question[] = [
  { prompt: "ב־B°7 מורידים את לה♭ לסול. מה יצא?", options: ["G7", "C7", "E♭7"], answer: "G7", explain: "הצליל שירד הוא השורש." },
  { prompt: "ומה יוצא אם מורידים את פה למי?", options: ["E7", "F7", "A7"], answer: "E7", explain: "מי, ומעליו סול♯, סי, רה." },
  { prompt: "מאיזה אקורד מוקטן בא A7?", options: ["C♯°7", "C°7", "B°7"], answer: "C♯°7", explain: "דו♯, מי, סול הם הטרצה, הקווינטה והספטימה של A7." },
  { prompt: "אילו דומיננטות הן אחיות של C7?", options: ["E♭7, G♭7, A7", "D7, E7, F♯7", "F7, B♭7, E♭7"], answer: "E♭7, G♭7, A7", explain: "כולן באות מאותו אקורד מוקטן." },
  { prompt: "כמה אקורדים מוקטנים שונים יש?", options: ["3", "4", "12"], answer: "3", explain: "ומהם יוצאות כל 12 הדומיננטות." },
];

export const Unit11 = () => (
  <Lesson num={11} title="סולם אחד לשני אקורדים" lede="בחלק הקודם כל אקורד קיבל סולם משלו. בארי האריס, פסנתרן ומורה מדטרויט, שאל שאלה אחרת: ואם שני אקורדים הם בעצם אחד?">
    <Section id="one" num="11.1" title="שוכחים מה־ii">
      <p>
        <span dir="ltr">Dm7</span> ו־<span dir="ltr">G7</span> עשויים מאותם שבעה צלילים. אפשר לחשוב על דורי ואז על מיקסולידי, ואפשר לחשוב רק על <Term he="סולם הדומיננטה" en="dominant scale" def="הסולם של ה־V, משורש עד ספטימה ובחזרה. מנגנים אותו גם על ה־ii." />. הראש פנוי יותר, והקו ארוך יותר.
      </p>
      <Examples title="הסולם של G7" items={ONE} />
    </Section>

    <Section id="work" num="11.2" title="מה עושים איתו">
      <p>סולם הוא עוד לא מנגינה. לפני שמאלתרים, מפרקים אותו לחלקים קטנים.</p>
      <Examples title="שלוש דרכים לתרגל" items={WORK} />
      <Examples title="ומהחלקים לקו" items={LINES} />
    </Section>

    <Section id="dim" num="11.3" title="מאיפה באה הדומיננטה">
      <p>
        אצל האריס הכול מתחיל באקורד המוקטן. הוא מחלק את האוקטבה לארבעה חלקים שווים, ואין בו בית. מספיק להוריד צליל אחד בחצי טון, ומופיעה דומיננטה.
      </p>
      <DimLab />
      <p>
        ארבע הדומיננטות שיוצאות מאקורד אחד הן <Term he="אחיות" en="related dominants" def="ארבע דומיננטות במרחק טרצה קטנה זו מזו, שיוצאות מאותו אקורד מוקטן ויכולות להחליף זו את זו." />. ביחידה 8 פגשנו אותן דרך סולם. כאן הן באות מתנועה של אצבע אחת.
      </p>
    </Section>

    <Section id="minor" num="11.4" title="במינור: האחות עוזרת">
      <p>ל־<span dir="ltr">m7♭5</span> לא צריך סולם מיוחד. לוקחים את הדומיננטה שטרצה קטנה מעל ה־V, ויורדים בה עד הטרצה של ה־V.</p>
      <Examples title="Dm7♭5–G7–Cm" items={MINOR} />
      <Callout label="שתי דרכים לאותו מקום">
        <p style={{ margin: 0 }}>ביחידה 7 בחרנו לכל אקורד מינור מלודי. כאן יש סולם אחד וצליל אחד שמשתנה. שתי הדרכים טובות. נגנו את שתיהן, ובדקו באיזו מהן אתם שומעים קדימה.</p>
      </Callout>
    </Section>

    <Section id="review" num="11.5" title="נקודות לחזרה">
      <Review
        items={[
          ["ii–V", "סולם אחד: זה של ה־V."],
          ["עד הספטימה", "ובחזרה. שבעה צלילים, בלי אוקטבה."],
          ["לתרגל", "טרצות, משולשים, ספטאקורדים."],
          ["מוקטן", "צליל אחד יורד, ונולדת דומיננטה."],
          ["אחיות", "ארבע דומיננטות מאותו מוקטן."],
          ["m7♭5–V", "הסולם של האחות, עד הטרצה של V."],
        ]}
      />
    </Section>

    <Section id="drills" num="11.6" title="תרגול מהיר">
      <RichDrill title="איזה סולם מכסה" list={COVER} />
      <RichDrill title="מהמוקטן לדומיננטה" list={DIM} />
    </Section>

    <Onward unitId="11" blurb="מוצאים סולם לשני אקורדים, מחלצים דומיננטה ממוקטן, וכותבים קו.">
      <b>הבא בתור - יחידה 12: חצאי טונים שנופלים נכון.</b> צליל אחד קטן מסדר את כל הקו.
    </Onward>
  </Lesson>
);
