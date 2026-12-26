import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { MelodicLab } from "../labs/MelodicLab";
import { Examples, Lesson, Onward, Review } from "../lesson";
import { FAMILY, SCALE, THREE } from "./examples";

const FROM: Question[] = [
  { prompt: "G7alt בא ממינור מלודי של:", options: ["לה♭", "סול", "דו"], answer: "לה♭", explain: "חצי טון מעל השורש." },
  { prompt: "C7alt בא ממינור מלודי של:", options: ["רה♭", "פה", "דו"], answer: "רה♭", explain: "חצי טון מעל דו." },
  { prompt: "Dm7♭5 עם 9 טבעית בא ממינור מלודי של:", options: ["פה", "רה", "דו"], answer: "פה", explain: "טרצה קטנה מעל השורש." },
  { prompt: "F7♯11 בא ממינור מלודי של:", options: ["דו", "פה", "סי♭"], answer: "דו", explain: "קווינטה מעל השורש." },
  { prompt: "B♭7♯11 בא ממינור מלודי של:", options: ["פה", "סי♭", "מי♭"], answer: "פה", explain: "קווינטה מעל סי♭." },
  { prompt: "E♭maj7♯5 בא ממינור מלודי של:", options: ["דו", "מי♭", "סול"], answer: "דו", explain: "טרצה קטנה מתחת לשורש." },
  { prompt: "Cm6 בא ממינור מלודי של:", options: ["דו", "מי♭", "פה"], answer: "דו", explain: "זה הבית." },
];

const WHAT: Question[] = [
  { prompt: "במה שונה המינור המלודי מהמז'ור?", options: ["רק בטרצה", "בטרצה ובספטימה", "בסקסטה ובספטימה"], answer: "רק בטרצה", explain: "דו, רה, מי♭, פה, סול, לה, סי." },
  { prompt: "מה עושים בירידה, בג'אז?", options: ["אותם צלילים", "מנמיכים את 6 ו־7", "מנמיכים את 2"], answer: "אותם צלילים", explain: "הסולם שייך לאקורד, ולא לכיוון." },
  { prompt: "איזה צליל זהירות יש ב־F7♯11?", options: ["אין", "סי", "דו"], answer: "אין", explain: "הקוורטה מוגבהת, ולכן היא רחוקה מהטרצה." },
  { prompt: "אילו שני אקורדים חולקים את דו מינור מלודי?", options: ["F13 ו־B7alt", "F13 ו־G7alt", "C7 ו־B7alt"], answer: "F13 ו־B7alt", explain: "דרגות 4 ו־7. הם גם תחליף טריטון זה של זה." },
  { prompt: "ב־ii–V–i, כמה עולה המינור המלודי מ־ii ל־V?", options: ["טרצה קטנה", "קוורטה", "חצי טון"], answer: "טרצה קטנה", explain: "מ־Dm7♭5 ל־G7alt: מפה מינור ללה♭ מינור." },
];

export const Unit07 = () => (
  <Lesson num={7} title="מינור מלודי" lede="יש אקורדים שלא מוצאים להם מקום באף מז'ור: alt, ‏maj7♯5, ‏m7♭5 עם 9 גבוהה. כולם באים מסולם אחד.">
    <Section id="scale" num="7.1" title="מז'ור עם טרצה נמוכה">
      <p>
        קחו סולם מז'ורי והנמיכו רק את הדרגה השלישית. זה ה<Term he="מינור המלודי" en="melodic minor" def="בג'אז: 1, 2, ♭3, 4, 5, 6, 7 בעלייה ובירידה כאחד." />. בספר ההרמוניה הוא היה דרך לעלות אל הטוניקה. כאן הוא מקור לאקורדים.
      </p>
      <Examples title="דו מינור מלודי" items={SCALE} />
    </Section>

    <Section id="family" num="7.2" title="אותו סולם, אקורדים אחרים">
      <p>כמו במז'ור, מכל דרגה יוצא מודוס. חמישה מהם שימושיים במיוחד, וכל השאר נדירים.</p>
      <Examples title="המשפחה של דו מינור מלודי" items={FAMILY} />
    </Section>

    <Section id="lab" num="7.3" title="פריסה אחת לכולם">
      <p>
        במינור מלודי אין צליל זהירות, ולכן כל הצלילים מסתדרים עם כולם. מכאן בא קיצור דרך גדול: פריסה אחת שמתאימה לכל האקורדים של הסולם. רק הבס מחליט מה שמה.
      </p>
      <MelodicLab />
    </Section>

    <Section id="three" num="7.4" title="ii–V–i במינור">
      <p>במינור לא מספיק סולם אחד לכל המהלך. יש שלושה מינורים מלודיים, אחד לכל אקורד.</p>
      <Examples title="Dm7♭5–G7alt–Cm6" items={THREE} />
      <Callout label="לזכור מהר">
        <p style={{ margin: 0 }}>alt: חצי טון מעל השורש. ‏m7♭5: טרצה קטנה מעל השורש. ‏7♯11: קווינטה מעל השורש.</p>
      </Callout>
    </Section>

    <Section id="review" num="7.5" title="נקודות לחזרה">
      <Review
        items={[
          ["הסולם", "מז'ור עם טרצה קטנה, בשני הכיוונים."],
          ["דרגה 4", "7♯11, לידי דומיננטי."],
          ["דרגה 6", "m7♭5 עם 9 טבעית."],
          ["דרגה 7", "alt."],
          ["בלי זהירות", "כל הצלילים טובים, ולכן פריסה אחת מתאימה לכולם."],
          ["ii–V–i", "שלושה סולמות. מה־ii ל־V עולים בטרצה קטנה."],
        ]}
      />
    </Section>

    <Section id="drills" num="7.6" title="תרגול מהיר">
      <RichDrill title="מאיזה סולם" list={FROM} />
      <RichDrill title="מה מיוחד בו" list={WHAT} />
    </Section>

    <Onward unitId="07" blurb="שומעים את הסולם, מחליפים בס מתחת לפריסה, וכותבים קו על ii–V–i.">
      <b>הבא בתור - יחידה 8: הסולם המוקטן וטונים שלמים.</b> סולמות שחוזרים על עצמם.
    </Onward>
  </Lesson>
);
