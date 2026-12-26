import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { HalfLab } from "../labs/HalfLab";
import { Examples, Lesson, Onward, Review } from "../lesson";
import { ENTRY, EVEN, MAJOR, ODD, PROBLEM } from "./examples";

const COUNT: Question[] = [
  { prompt: "יורדים בסולם G7 מהשורש, מהפעמה. כמה חצאי טונים מוסיפים?", options: ["אחד", "שניים", "אף אחד"], answer: "אחד", explain: "בין סול לפה." },
  { prompt: "ומהקווינטה?", options: ["אחד", "שניים", "אף אחד"], answer: "אחד", explain: "גם 5 הוא צליל של האקורד." },
  { prompt: "ומ־9?", options: ["אף אחד", "אחד", "שלושה"], answer: "אף אחד", explain: "מצליל זוגי מוסיפים אפס או שניים." },
  { prompt: "ומ־13?", options: ["אף אחד או שניים", "אחד או שלושה", "תמיד אחד"], answer: "אף אחד או שניים", explain: "13 היא אותה דרגה כמו 6: זוגית." },
  { prompt: "ומ־3?", options: ["אחד או שלושה", "אף אחד או שניים", "תמיד שניים"], answer: "אחד או שלושה", explain: "3 הוא צליל של האקורד." },
];

const WHERE: Question[] = [
  { prompt: "איזה חצי טון מוסיפים קודם ב־C7?", options: ["סי", "רה♭", "סול♯"], answer: "סי", explain: "בין דו לסי♭." },
  { prompt: "ואיזה ב־B♭7?", options: ["לה", "סי", "דו♯"], answer: "לה", explain: "בין סי♭ ללה♭." },
  { prompt: "ואיזה באקורד הבית F6?", options: ["דו♯", "מי♭", "פה♯"], answer: "דו♯", explain: "בין 6, רה, ל־5, דו." },
  { prompt: "ואיזה ב־E♭6?", options: ["סי", "רה♭", "לה"], answer: "סי", explain: "בין דו לסי♭." },
  { prompt: "למה צריך את זה בכלל?", options: ["בסולם 7 צלילים, ובתיבה 8 שמיניות", "כי הסולם לא מתאים לאקורד", "כדי לנגן מהר יותר"], answer: "בסולם 7 צלילים, ובתיבה 8 שמיניות", explain: "הצליל השמיני מסדר את כולם." },
];

export const Unit12 = () => (
  <Lesson num={12} title="חצאי טונים שנופלים נכון" lede="למה קו אחד נשמע כמו האקורד, וקו אחר, עם אותם צלילים, נשמע מבולבל? לרוב ההבדל הוא חצי טון אחד.">
    <Section id="problem" num="12.1" title="שבע לא נכנס בשמונה">
      <p>בסולם שבעה צלילים, ובתיבה שמונה שמיניות. אם יורדים בלי לחשוב, צלילי האקורד בורחים מהפעמות.</p>
      <Examples title="G7 יורד מהשורש" items={PROBLEM} />
      <p>
        הסולם עם התוספת מוכר גם בשם <Term he="סולם ביבופ" en="bebop scale" def="סולם של שבעה צלילים ועוד חצי טון אחד, כדי שבירידה בשמיניות צלילי האקורד יישארו על הפעמות." />. האריס לא קרא לו סולם. מבחינתו אלה כללים: מאיפה מתחילים, וכמה מוסיפים.
      </p>
    </Section>

    <Section id="lab" num="12.2" title="לחפש לבד">
      <p>בחרו צליל פתיחה, והוסיפו חצאי טונים עד שכל הפעמות ירוקות.</p>
      <HalfLab />
    </Section>

    <Section id="odd" num="12.3" title="מצליל של האקורד: אחד או שלושה">
      <Examples title="1, 3, 5 או 7 על הפעמה" items={ODD} />
    </Section>

    <Section id="even" num="12.4" title="מצליל אחר: אף אחד או שניים">
      <p>מתחילים מ־2, ‏4 או 6? הסולם יגיע לפעמות לבד, בזכות הטון השלם בין השורש לספטימה.</p>
      <Examples title="2, 4 או 6 על הפעמה" items={EVEN} />
      <Examples title="ובאקורד הבית" items={MAJOR} />
    </Section>

    <Section id="entry" num="12.5" title="איך נכנסים">
      <p>קו לא חייב להתחיל בירידה. עולים בארפג׳, ואז הכלל נכנס לפעולה מהצליל שבו מתחילים לרדת.</p>
      <Examples title="שתי כניסות" items={ENTRY} />
      <Callout label="לזכור">
        <p style={{ margin: 0 }}>1, ‏3, ‏5, ‏7: אחד או שלושה. ‏2, ‏4, ‏6: אפס או שניים. התוספת הראשונה תמיד בין השורש לספטימה.</p>
      </Callout>
      <p>
        זה תרגול, ולא חוק. במחקר על יותר מ־300 אלף צלילים בסולואים, צלילי האקורד מפוזרים כמעט שווה בשווה על הפעמה וביניהן. ב<a href="#/tool/line">סדנת הקו</a> רואים מה כל צליל עושה, ושומעים קווים שנוחתים גם לפני הפעמה ואחריה.
      </p>
    </Section>

    <Section id="review" num="12.6" title="נקודות לחזרה">
      <Review
        items={[
          ["הבעיה", "7 צלילים, 8 שמיניות."],
          ["הפתרון", "חצי טון בין 1 ל־7."],
          ["צליל אי־זוגי", "אחד או שלושה."],
          ["צליל זוגי", "אפס או שניים."],
          ["אקורד הבית", "חצי טון בין 6 ל־5."],
          ["כניסה", "ארפג׳ בשמיניות או בטריולה."],
        ]}
      />
    </Section>

    <Section id="drills" num="12.7" title="תרגול מהיר">
      <RichDrill title="כמה מוסיפים" list={COUNT} />
      <RichDrill title="איפה מוסיפים" list={WHERE} />
    </Section>

    <Onward unitId="12" blurb="שומעים אם משהו נוסף, משלימים קו יורד, ומחפשים צליל שברח מהפעמה.">
      חצי הטון הזה הופך לחצי מההרמוניה.
    </Onward>
  </Lesson>
);
