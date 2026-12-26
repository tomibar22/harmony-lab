import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { FormLab } from "../labs/FormLab";
import { Examples, Lesson, Onward, Review } from "../lesson";
import { BLUE, BRIDGES, HEAD } from "./examples";

const WHERE: Question[] = [
  { prompt: "בלוז בפה. מה תמיד מגיע בתיבה 5?", options: ["B♭7", "C7", "F7"], answer: "B♭7", explain: "הרביעית. זה הסימן הכי ברור בצורה." },
  { prompt: "כמה תיבות יש בבלוז?", options: ["12", "16", "32"], answer: "12", explain: "שלוש פעמים ארבע." },
  { prompt: "בלוז בסול. מה הדומיננטה של תיבה 9 בגרסה הפשוטה?", options: ["D7", "C7", "A7"], answer: "D7", explain: "החמישית של סול." },
  { prompt: "בביבופ, מה בתיבה 4 של בלוז בפה?", options: ["Cm7–F7", "Gm7–C7", "F7"], answer: "Cm7–F7", explain: "ii–V שמוביל אל B♭7." },
  { prompt: "ומה בתיבה 6?", options: ["B°7", "B♭maj7", "C7"], answer: "B°7", explain: "חצי טון מעל הרביעית, בדרך חזרה הביתה." },
];

const RHYTHM: Question[] = [
  { prompt: "כמה תיבות יש ב־AABA?", options: ["32", "24", "12"], answer: "32", explain: "ארבעה חלקים של שמונה." },
  { prompt: "ריתם בסי♭. באיזה אקורד מתחיל הגשר?", options: ["D7", "B♭7", "F7"], answer: "D7", explain: "ארבע קווינטות מהבית: רה, סול, דו, פה, סי♭." },
  { prompt: "כמה תיבות מקבלת כל דומיננטה בגשר?", options: ["2", "1", "4"], answer: "2", explain: "ארבע דומיננטות בשמונה תיבות." },
  { prompt: "מה בא אחרי הגשר?", options: ["עוד פעם A", "סוף", "עוד גשר"], answer: "עוד פעם A", explain: "A, A, B, A." },
  { prompt: "איזה תחליף טריטון עומד בין G7 ל־C7?", options: ["D♭7", "F7", "A♭7"], answer: "D♭7", explain: "הבס יורד סול, רה♭, דו: טריטון וחצי טון." },
];

export const Unit18 = () => (
  <Lesson num={18} title={'בלוז ו"ריתם"'} lede="שתי צורות שאפשר לנגן עם כל נגן בעולם, בלי לדבר. שווה להכיר אותן לא כרשימה של אקורדים, אלא כסיפור.">
    <Section id="head" num="18.1" title="שתים־עשרה תיבות של שיחה">
      <p>
        ה<Term he="בלוז" en="twelve-bar blues" def="צורה של שתים־עשרה תיבות בשלוש שורות: שאלה, אותה שאלה, תשובה." /> בנוי משלוש שורות. לכל שורה ארבע תיבות: שתיים של מנגינה ושתיים של תשובה.
      </p>
      <Examples title="מנגינה מקורית בפה, שורה אחרי שורה" items={HEAD} />
    </Section>

    <Section id="blues" num="18.2" title="מהפשוט לעמוס">
      <p>אותן שתים־עשרה תיבות, בארבעה שלבים. שימו לב מה לא משתנה: תיבה 1 בבית, תיבה 5 ברביעית.</p>
      <FormLab only={[0]} />
    </Section>

    <Section id="scales" num="18.3" title="מה מנגנים על זה">
      <Examples title="סולם אחד, או שלושה" items={BLUE} />
    </Section>

    <Section id="rhythm" num="18.4" title="ריתם צ'יינג'ס">
      <p>
        <Term he="ריתם" en="rhythm changes" def="המהלך של שיר אחד מ־1930, I Got Rhythm של גרשווין, שעליו נכתבו עשרות מנגינות חדשות." /> הוא צורה של 32 תיבות: A, ‏A, <Term he="גשר" en="bridge" def="החלק השלישי ב־AABA. לרוב הוא עובר לאזור אחר, ומכין את החזרה." />, ‏A. החלק A מסתובב בבית. הגשר יוצא רחוק, וחוזר במעגל של קווינטות.
      </p>
      <FormLab only={[1, 2]} />
    </Section>

    <Section id="bridge" num="18.5" title="רעיון אחד לגשר שלם">
      <Examples title="קו על ארבע דומיננטות" items={BRIDGES} />
      <Callout label="איך לא הולכים לאיבוד">
        <p style={{ margin: 0 }}>לא סופרים תיבות, אלא מקשיבים לתחנות. בבלוז: הרביעית בתיבה 5, והכנה לסיום בתיבה 9. בריתם: הרגע שבו הבית נעלם, שם מתחיל הגשר.</p>
      </Callout>
      <p>להאזנה: בלוז אצל צ'ארלי פרקר ואצל רד גרלנד, וריתם אצל סוני רולינס. נסו להרים יד בכל פעם שמתחיל סיבוב חדש.</p>
    </Section>

    <Section id="review" num="18.6" title="נקודות לחזרה">
      <Review
        items={[
          ["בלוז", "12 תיבות: שאלה, שאלה, תשובה."],
          ["תיבה 5", "תמיד הרביעית."],
          ["להעמיס", "ii–V לפני כל תחנה."],
          ["ריתם", "32 תיבות, AABA."],
          ["הגשר", "III7–VI7–II7–V7, שתי תיבות לכל אחד."],
          ["קו", "רעיון אחד שזז עם האקורדים."],
        ]}
      />
    </Section>

    <Section id="drills" num="18.7" title="תרגול מהיר">
      <RichDrill title="איפה אנחנו בבלוז" list={WHERE} />
      <RichDrill title="איפה אנחנו בריתם" list={RHYTHM} />
    </Section>

    <Onward unitId="18" blurb="מזהים תיבה לפי השמיעה, משלימים אקורדים, וכותבים קו על גשר.">
      <b>הבא בתור - יחידה 19: לשנות הרמוניה, ועד קולטריין.</b> מה עושים כשהאקורדים שעל הדף משעממים.
    </Onward>
  </Lesson>
);
