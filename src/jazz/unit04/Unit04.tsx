import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { HandLab } from "../labs/HandLab";
import { Examples, Lesson, Onward, Review } from "../lesson";
import { FORMS, MINOR, PLACE } from "./examples";

const ROOT: Question[] = [
  { prompt: "פה, לה, דו, מי. איזה אקורד בלי שורש זה, אם הוא ii של דו מז'ור?", options: ["Dm9", "Fmaj7", "Am7"], answer: "Dm9", explain: "3, ‏5, ‏7 ו־9 של רה. מי שמנגן אותו לבד שומע Fmaj7." },
  { prompt: "פה, לה, סי, מי מעל בס סול:", options: ["G13", "Fmaj7", "Em7"], answer: "G13", explain: "7, ‏9, ‏3 ו־13 של סול." },
  { prompt: "מי, סול, סי, רה מעל בס דו:", options: ["Cmaj9", "Em7", "G6"], answer: "Cmaj9", explain: "3, ‏5, ‏7 ו־9." },
  { prompt: "איזה צליל מחליף את הקווינטה בדומיננטה?", options: ["13", "11", "השורש"], answer: "13", explain: "כך זז רק קול אחד מה־ii אל ה־V." },
  { prompt: "איזה צליל נמצא בתחתית של פריסה A באקורד מינורי?", options: ["3", "7", "5"], answer: "3", explain: "3–5–7–9 מלמטה למעלה." },
  { prompt: "ובתחתית של פריסה B?", options: ["7", "3", "9"], answer: "7", explain: "7–9–3–5." },
];

const MOVE: Question[] = [
  { prompt: "ב־A, מ־Dm9 ל־G13, מה זז?", options: ["דו לסי", "לה לסול", "מי לרה"], answer: "דו לסי", explain: "כל השאר נשאר במקום." },
  { prompt: "מ־G13 ל־Cmaj9, מה קורה?", options: ["כל הקולות יורדים בצעד, חוץ מאחד", "כל הקולות עולים", "רק הבס זז"], answer: "כל הקולות יורדים בצעד, חוץ מאחד", explain: "סי נשאר, והוא עכשיו הספטימה." },
  { prompt: "למה לא מנגנים את האקורד הזה נמוך יותר?", options: ["הצלילים צפופים ונשמעים עכורים", "הוא מפריע ליד ימין", "קשה להגיע לשם"], answer: "הצלילים צפופים ונשמעים עכורים", explain: "ככל שיורדים, מרווחים קטנים נשמעים כבדים יותר." },
  { prompt: "ולמה לא גבוה יותר?", options: ["הוא נכנס למקום של המנגינה", "הוא נשמע עכור", "השורש נעלם"], answer: "הוא נכנס למקום של המנגינה", explain: "האזור הטוב הוא סביב דו האמצעי." },
  { prompt: "מי מנגן את השורש?", options: ["נגן הבס", "יד ימין", "אף אחד"], answer: "נגן הבס", explain: "ולבד על הפסנתר האוזן משלימה אותו מההקשר." },
];

export const Unit04 = () => (
  <Lesson num={4} title="יד שמאל בלי שורש" lede="ברגע שיש מי שמנגן את הבס, היד השמאלית לא צריכה לחזור עליו. היא מקבלת במקומו צבע, ומפנה מקום ליד ימין.">
    <Section id="forms" num="4.1" title="שתי פריסות">
      <p>
        <Term he="פריסה בלי שורש" en="rootless voicing" def="אקורד של ארבעה צלילים ביד שמאל, בלי השורש. ביל אוונס ווינטון קלי הפכו אותה לצליל המקובל." /> בנויה מ־3, ‏5, ‏7 ו־9. אפשר להתחיל מהטרצה ואפשר מהספטימה. אלה שתי הפריסות של היחידה: A ו־B.
      </p>
      <Examples title="Dm9–G13–Cmaj9 ביד שמאל" items={FORMS} />
    </Section>

    <Section id="place" num="4.2" title="איפה זה יושב">
      <p>אותה פריסה לא מתאימה לכל סולם. כשהיא יורדת מדי היא עכורה, וכשהיא עולה מדי היא מפריעה. בוחרים את זו שנשארת סביב דו האמצעי.</p>
      <Examples title="לבחור לפי המקום" items={PLACE} />
      <HandLab />
    </Section>

    <Section id="minor" num="4.3" title="במינור">
      <p>
        במינור ה־ii הוא m7♭5, וה־V מקבל צלילים משונים. הסימן <Term he="alt" en="altered" def="דומיננטה שבה 9 ו־13 משונות: ♭9 או ♯9, ♯11, ו־♭13." /> אומר: לשנות את כל מה שאפשר.
      </p>
      <Examples title="ii–V–i" items={MINOR} />
      <Callout label="בלי לנחש">
        <p style={{ margin: 0 }}>פריסה בלי שורש יכולה להיות יותר מאקורד אחד. לכן באפליקציה בודקים תמיד מול הסימן, ולא שואלים "מה השם של זה".</p>
      </Callout>
    </Section>

    <Section id="review" num="4.4" title="נקודות לחזרה">
      <Review
        items={[
          ["פריסה A", "3–5–7–9 במז'ור ובמינור."],
          ["פריסה B", "7–9–3–5. אותם צלילים, התחלה אחרת."],
          ["דומיננטה", "13 במקום 5."],
          ["התזוזה", "מ־ii ל־V זז קול אחד. מ־V ל־I יורדים בצעד."],
          ["המקום", "סביב דו האמצעי."],
          ["מינור", "ii הוא m7♭5, ו־V הוא alt."],
        ]}
      />
    </Section>

    <Section id="drills" num="4.5" title="תרגול מהיר">
      <RichDrill title="מי השורש" list={ROOT} />
      <RichDrill title="מה זז" list={MOVE} />
    </Section>

    <Onward unitId="04" blurb="מזהים שורש שלא נשמע, מובילים ארבעה קולות בצעדים קטנים, ומחפשים קפיצה מיותרת.">
      <b>הבא בתור - יחידה 5: תחליף הטריטון.</b> שני צלילים, שני שורשים, ובס שיורד בחצאי טונים.
    </Onward>
  </Lesson>
);
