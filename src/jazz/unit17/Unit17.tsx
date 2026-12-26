import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { CompLab } from "../labs/CompLab";
import { Examples, Lesson, Onward, Review } from "../lesson";
import { BOSSA, PLACE, SING, UNDER } from "./examples";

const WHEN: Question[] = [
  { prompt: "איפה נופלים האקורדים בצ׳רלסטון?", options: ["1 ואחרי 2", "1 ו־3", "2 ו־4"], answer: "1 ואחרי 2", explain: "ארוך, ואז קצר." },
  { prompt: "אקורד חצי פעמה לפני התיבה הבאה שייך ל:", options: ["התיבה הבאה", "התיבה הנוכחית", "אף אחת"], answer: "התיבה הבאה", explain: "זו הקדמה. היא מביאה את ההרמוניה החדשה מוקדם." },
  { prompt: "איך מנגנים את השמיניות בבוסה?", options: ["שוות", "ארוך־קצר", "בטריולות"], answer: "שוות", explain: "בלי סווינג." },
  { prompt: "כמה נגיעות יש בשתי תיבות של הקלאבה?", options: ["5", "4", "8"], answer: "5", explain: "שלוש ואז שתיים." },
  { prompt: "איפה נוקש המתופף עם הרגל בסווינג?", options: ["2 ו־4", "1 ו־3", "בכל פעמה"], answer: "2 ו־4", explain: "זה הקליק ששומעים כאן בדוגמאות." },
];

const MANNERS: Question[] = [
  { prompt: "הסולן מנגן הרבה תווים מהר. מה עושה המלווה?", options: ["מנגן פחות", "מנגן יותר", "מנגן באותו רגיסטר"], answer: "מנגן פחות", explain: "כשאחד מדבר, השני מקשיב." },
  { prompt: "הסולן עצר לשתי פעמות. זה הזמן:", options: ["לענות לו", "לעצור גם", "להחליף טמפו"], answer: "לענות לו", explain: "ליווי הוא שיחה." },
  { prompt: "מה הכי שומעים בליווי של ארבעה קולות?", options: ["את הקול העליון", "את האמצעי", "את התחתון"], answer: "את הקול העליון", explain: "לכן כדאי שתהיה לו מנגינה." },
  { prompt: "הסולן בסביבות דו האמצעי. איפה הליווי?", options: ["נמוך ודליל", "בדיוק שם", "גבוה ומלא"], answer: "נמוך ודליל", explain: "shell אחד מספיק." },
  { prompt: "ליווי מלא שמונה נגיעות בתיבה הוא:", options: ["לרוב יותר מדי", "ברירת המחדל", "כלל של בוסה"], answer: "לרוב יותר מדי", explain: "גם השקט הוא חלק מהקצב." },
];

export const Unit17 = () => (
  <Lesson num={17} title="ליווי" lede="אתם כבר יודעים אילו צלילים. עכשיו השאלה היא מתי, וכמה. רוב הזמן התשובה היא: פחות.">
    <Section id="place" num="17.1" title="איפה בתיבה">
      <p>
        <Term he="ליווי" en="comping" def="מ־accompany: לנגן אקורדים בקצב חופשי מתחת לסולן, בתגובה למה שהוא מנגן." /> בג׳אז הוא לא תבנית קבועה. ובכל זאת, יש כמה מקומות בתיבה שתמיד עובדים.
      </p>
      <Examples title="אותם אקורדים, שלושה קצבים" items={PLACE} />
      <p>
        ה<Term he="הקדמה" en="anticipation" def="אקורד שמנוגן חצי פעמה לפני המקום שלו, ונמשך אליו." /> היא הסוד הקטן של הסווינג: ההרמוניה מגיעה רגע לפני הזמן.
      </p>
    </Section>

    <Section id="lab" num="17.2" title="לכתוב קצב">
      <p>הקישו על המקומות שבהם ייפול אקורד. הבס ממשיך ללכת, והקצב חוזר פעמיים.</p>
      <CompLab />
    </Section>

    <Section id="bossa" num="17.3" title="בוסה נובה">
      <p>
        בבוסה יש תבנית של שתי תיבות, <Term he="קלאבה" en="bossa clave" def="דפוס קצבי של שתי תיבות שכולם מתייחסים אליו: שלוש נגיעות ואז שתיים, או להפך." />. לא חייבים לנגן אותה במדויק. מספיק להרגיש איפה היא.
      </p>
      <Examples title="שלוש ועוד שתיים" items={BOSSA} />
    </Section>

    <Section id="sing" num="17.4" title="הקול העליון">
      <Examples title="אותו קצב, מנגינה אחרת" items={SING} />
    </Section>

    <Section id="under" num="17.5" title="לא להפריע">
      <Examples title="סולו באמצע המקלדת" items={UNDER} />
      <Callout label="שלוש שאלות לפני כל אקורד">
        <p style={{ margin: 0 }}>האם צריך אותו? האם יש לו מקום? האם אפשר לזמזם את הצליל העליון שלו?</p>
      </Callout>
      <p>להאזנה: רד גרלנד ווינטון קלי עם מיילס דייוויס, וסוני קלארק. הקשיבו רק לפסנתר, מתחת לסולואים של האחרים.</p>
    </Section>

    <Section id="review" num="17.6" title="נקודות לחזרה">
      <Review
        items={[
          ["צ׳רלסטון", "1, ואחרי 2."],
          ["הקדמה", "חצי פעמה לפני, עם האקורד הבא."],
          ["בוסה", "שמיניות שוות. שלוש ועוד שתיים."],
          ["קול עליון", "מנגינה קטנה, לא צליל קבוע."],
          ["רגיסטר", "מתחת לסולן, לא איתו."],
          ["שקט", "גם הוא ליווי."],
        ]}
      />
    </Section>

    <Section id="drills" num="17.7" title="תרגול מהיר">
      <RichDrill title="מתי" list={WHEN} />
      <RichDrill title="נימוסים" list={MANNERS} />
    </Section>

    <Onward unitId="17" blurb="שומעים איפה נפל האקורד, מוצאים הקדמות, וכותבים ליווי מתחת לסולו.">
      שתי צורות, ואלפי מנגינות.
    </Onward>
  </Lesson>
);
