import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { PlaneLab } from "../labs/PlaneLab";
import { Examples, Lesson, Onward, Review } from "../lesson";
import { ONE, PENTAS, PLANES, TOWERS } from "./examples";

const PENTA: Question[] = [
  { prompt: "איזה פנטטוני מכסה את ii–V–I בפה מז׳ור?", options: ["של דו", "של פה", "של סול"], answer: "של דו", explain: "הדרגה החמישית של פה." },
  { prompt: "ובסי♭ מז׳ור?", options: ["של פה", "של סי♭", "של מי♭"], answer: "של פה", explain: "פה, סול, לה, דו, רה." },
  { prompt: "ובמי♭ מז׳ור?", options: ["של סי♭", "של מי♭", "של פה"], answer: "של סי♭", explain: "סי♭, דו, רה, פה, סול." },
  { prompt: "איזה פנטטוני נותן צבע לידי מעל Fmaj7♯11?", options: ["של סול", "של פה", "של דו"], answer: "של סול", explain: "טון מעל השורש. יש בו סי, ♯11." },
  { prompt: "אילו שני צלילים של סולם דו מז׳ור חסרים בפנטטוני של סול?", options: ["דו ופה", "מי וסי", "רה ולה"], answer: "דו ופה", explain: "אלה צלילי הזהירות של המהלך." },
];

const FOURTH: Question[] = [
  { prompt: "מה יש בפריסה של חמישה צלילים?", options: ["שלוש קוורטות וטרצה", "ארבע קוורטות", "שתי קוורטות וקווינטה"], answer: "שלוש קוורטות וטרצה", explain: "רה, סול, דו, פה, לה." },
  { prompt: "מי–לה–רה מעל דו הם:", options: ["3, 6 ו־9", "1, 4 ו־7", "3, 5 ו־7"], answer: "3, 6 ו־9", explain: "C6/9 בלי שורש." },
  { prompt: "ואותם מי–לה–רה מעל לה?", options: ["5, 1 ו־4", "3, 6 ו־9", "7, 3 ו־6"], answer: "5, 1 ו־4", explain: "אקורד sus." },
  { prompt: "למה קל להזיז אקורד בקוורטות?", options: ["אין לו שורש ברור", "הוא תמיד מז׳ורי", "יש בו טריטון"], answer: "אין לו שורש ברור", explain: "לכן האוזן שומעת צבע שנע, ולא מהלך." },
  { prompt: "יצאתם חצי טון מהסולם. מה הכי חשוב עכשיו?", options: ["לחזור", "להישאר בחוץ", "להוסיף טרצה"], answer: "לחזור", explain: "היציאה נשמעת מכוונת בזכות החזרה." },
];

export const Unit10 = () => (
  <Lesson num={10} title="קוורטות ופנטטוניות" lede="בסוף שנות החמישים ובשנות השישים הפסנתר בג׳אז קיבל צליל חדש: קוורטות במקום טרצות, וסולם של חמישה צלילים במקום שבעה.">
    <Section id="towers" num="10.1" title="לבנות בקוורטות">
      <p>
        במודוס אחד ארוך אין מהלך שצריך להבהיר. לכן אפשר לוותר על הטרצות ולבנות <Term he="בקוורטות" en="quartal voicing" def="אקורד שבנוי מקוורטות זו על זו, במקום טרצות." />.
      </p>
      <Examples title="שני מגדלים" items={TOWERS} />
    </Section>

    <Section id="planes" num="10.2" title="לזוז במקביל">
      <p>האקורד הוא צורה של היד. מזיזים את היד, והצורה נוסעת איתה.</p>
      <PlaneLab />
      <Examples title="שני שימושים" items={PLANES} />
    </Section>

    <Section id="penta" num="10.3" title="שלושה פנטטוניים לאקורד אחד">
      <p>
        ב<Term he="סולם הפנטטוני" en="pentatonic scale" def="חמישה צלילים בלי חצי טון: 1, 2, 3, 5, 6 של המז׳ור." /> אין חצאי טונים, אז שום צליל בו לא מתנגש בצליל אחר. נשאר לבחור מאיזה צליל לבנות אותו. ככל שמתרחקים בקווינטות, הצבע נפתח.
      </p>
      <Examples title="מעל Cmaj7" items={PENTAS} />
    </Section>

    <Section id="one" num="10.4" title="אחד לכל המהלך, ואחד החוצה">
      <Examples title="חמישה צלילים בפעולה" items={ONE} />
      <Callout label="לזכור">
        <p style={{ margin: 0 }}>ב־ii–V–I במז׳ור מנגנים את הפנטטוני של הדרגה החמישית. לא צריך להחליף כלום באמצע.</p>
      </Callout>
      <p>להאזנה: מקוי טיינר ברביעייה של ג׳ון קולטריין. הקשיבו ליד שמאל שלו: קווינטה נמוכה, ומעליה קוורטות שזזות.</p>
    </Section>

    <Section id="review" num="10.5" title="נקודות לחזרה">
      <Review
        items={[
          ["חמישה צלילים", "שלוש קוורטות וטרצה למעלה."],
          ["שתי קוורטות", "הבס נותן להן שם."],
          ["במקביל", "בתוך הסולם, או צורה קבועה."],
          ["פנטטוני של V", "מכסה את כל ii–V–I."],
          ["פנטטוני של II", "לידי, עם ♯11."],
          ["החוצה", "חצי טון הצידה, מוטיב ברור, וחזרה."],
        ]}
      />
    </Section>

    <Section id="drills" num="10.6" title="תרגול מהיר">
      <RichDrill title="איזה פנטטוני" list={PENTA} />
      <RichDrill title="קוורטות" list={FOURTH} />
    </Section>

    <Onward unitId="10" blurb="משלימים מגדלים, מהרמנים מנגינה במקביל, וכותבים קו בחמישה צלילים.">
      <b>הבא בתור - יחידה 11: סולם אחד לשני אקורדים.</b> מתחילים את הדרך של בארי האריס.
    </Onward>
  </Lesson>
);
