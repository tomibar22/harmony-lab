import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { Garden, Layers, Lesson, Onward, Review } from "../lesson";
import { BACH, BASSES, PATHS } from "./examples";

const BASS: Question[] = [
  { prompt: "בדו מז'ור, מה הבס של I–ii6–V–I?", options: ["דו–פה–סול–דו", "דו–רה–סול–דו", "דו–לה–סול–דו"], answer: "דו–פה–סול–דו", explain: "ii6 עומד על הטרצה שלו, פה." },
  { prompt: "בלה מינור, מה הבס של i–III–V–i?", options: ["לה–דו–מי–לה", "לה–רה–מי–לה", "לה–פה–מי–לה"], answer: "לה–דו–מי–לה", explain: "הבס מטפס על צלילי האקורד הביתי." },
  { prompt: "המנגינה על 2. איזה אקורד תומך בה הכי חזק?", options: ["V", "I", "IV"], answer: "V", explain: "2 הוא הקווינטה של V." },
  { prompt: "המנגינה על 4. איזה אקורד תומך בה?", options: ["IV", "I", "iii"], answer: "IV", explain: "4 הוא השורש של IV. גם ii ו־V7 מכילים אותו." },
  { prompt: "מה משותף לכל הדרכים?", options: ["V שמוביל ל־I", "III באמצע", "IV בהתחלה"], answer: "V שמוביל ל־I", explain: "הצעד האחרון תמיד אותו צעד." },
];

const LINE: Question[] = [
  { prompt: "משפט מתחיל בסול, בדו מז'ור, ויורד הביתה. כמה צלילי שלד?", options: ["חמישה", "שלושה", "שמונה"], answer: "חמישה", explain: "סול, פה, מי, רה, דו." },
  { prompt: "ואם הוא מתחיל במי?", options: ["שלושה", "חמישה", "ארבעה"], answer: "שלושה", explain: "מי, רה, דו." },
  { prompt: "מעל V, מה המרווח בין הבס ל־2?", options: ["קווינטה", "טרצה", "אוקטבה"], answer: "קווינטה", explain: "מעל סול עומד רה." },
  { prompt: "מעל I, מה המרווח בין הבס ל־3?", options: ["טרצה", "קווינטה", "סקסטה"], answer: "טרצה", explain: "מעל דו עומד מי. בדרך כלל באוקטבה גבוהה יותר." },
  { prompt: "איך זזים הקולות החיצוניים מ־I ל־V ב־3–2?", options: ["המנגינה בצעד, הבס בקפיצה", "שניהם בצעד", "שניהם בקפיצה"], answer: "המנגינה בצעד, הבס בקפיצה", explain: "קו מול יסוד. זה ההבדל בין שני התפקידים." },
];

export const Unit03 = () => (
  <Lesson num={3} title="מנגינה ובס" lede="שני קולות מספיקים כדי לספר את הסיפור של משפט: אחד יורד הביתה, והשני מראה את הדרך.">
    <Section id="paths" num="3.1" title="ארבע דרכים מהבית ובחזרה">
      <p>
        השלד של משפט הוא <Term he="זוג חיצוני" en="outer voices" def="המנגינה והבס. שני הקולות שהאוזן עוקבת אחריהם ראשונים." />: קו שיורד בצעדים, ובס שעובר מהבית לדומיננטה וחוזר. מה שמשתנה הוא מה שקורה בדרך אל הדומיננטה.
      </p>
      <Layers title="הבס בוחר דרך" items={PATHS} />
    </Section>

    <Section id="lines" num="3.2" title="שלוש או חמש">
      <Review
        items={[
          ["3–2–1", "הירידה הקצרה. מספיקים לה I, V, I."],
          ["5–4–3–2–1", "הירידה הארוכה. 4 ו־3 צריכים תמיכה בדרך."],
          ["2", "כמעט תמיד מעל V."],
          ["1", "כמעט תמיד עם I, ושניהם נוחתים יחד."],
        ]}
      />
      <p>כאן כדאי לשיר: שירו את השלד העליון, ונגנו את הבס. אחר כך החליפו.</p>
    </Section>

    <Section id="bach" num="3.3" title="שתי תיבות של באך">
      <Layers title="חמש מדרגות בכורל" items={BACH} />
      <Callout label="לשים לב">
        <p style={{ margin: 0 }}>באך עבר דרך III ו־iv6, אבל בשכבת השלד נשאר רק מהלך אחד: בית, דומיננטה, בית. האקורדים שבאמצע הם הדרך של הבס.</p>
      </Callout>
    </Section>

    <Section id="basses" num="3.4" title="אותה מנגינה, בס אחר">
      <p>שלושה צלילים שאתם כבר מכירים. בכל לשונית מחכה להם בס אחר.</p>
      <Garden title="שני קולות" items={BASSES} />
    </Section>

    <Section id="drills" num="3.5" title="תרגול מהיר">
      <RichDrill title="מה עושה הבס" list={BASS} />
      <RichDrill title="מה עושה המנגינה" list={LINE} />
    </Section>

    <Onward unitId="03" blurb="לזהות את הדרך של הבס, לכתוב אותו, ולמצוא את השלד בכורל של באך.">
      <b>הבא בתור - יחידה 4: אקורדים שעוברים.</b> מה קורה כשכמה קולות מתקשטים יחד.
    </Onward>
  </Lesson>
);
