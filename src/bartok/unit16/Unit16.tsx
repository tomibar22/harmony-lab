import type { Question } from "../../components/Drill";
import { Callout, Section, Term } from "../../components/ui";
import { RichDrill } from "../../counterpoint/drill";
import { TowerLab } from "../labs/TowerLab";
import { Examples, Lesson, Onward, Review } from "../lesson";
import { FIFTHS, MOST_OPEN, SEVENTHS } from "./examples";

const BUILD: Question[] = [
  { prompt: "4 ואז 3. איזה משולש?", options: ["מז'ורי", "מינורי", "מוגדל"], answer: "מז'ורי", explain: "טרצה גדולה למטה, קטנה מעליה." },
  { prompt: "4 ועוד 4?", options: ["מוגדל", "מז'ורי", "מוקטן"], answer: "מוגדל", explain: "שתי טרצות גדולות. אין בו קווינטה זכה." },
  { prompt: "3 ועוד 3?", options: ["מוקטן", "מינורי", "מוגדל"], answer: "מוקטן", explain: "שתי טרצות קטנות, וזה כבר חומר של העולם הכרומטי." },
  { prompt: "איך בונים אקורד מז'ורי עם ספטימה גדולה?", options: ["4, 3, 4", "4, 3, 3", "3, 4, 4"], answer: "4, 3, 4", explain: "רה, פה♯, לה, דו♯." },
  { prompt: "כמה קווינטות זכות יש בו?", options: ["שתיים", "אחת", "אף אחת"], answer: "שתיים", explain: "כל 4 ו־3 סמוכים נותנים 7." },
];
const WORLD: Question[] = [
  { prompt: "סולם פנטטוני. לאיזה עולם הוא שייך אצל לנדוואי?", options: ["כרומטי", "דיאטוני", "לאף אחד"], answer: "כרומטי", explain: "צעדיו 2 ו־3, מספרי פיבונאצ'י. הוא מלודי ופונה פנימה." },
  { prompt: "והסולם האקוסטי?", options: ["דיאטוני", "כרומטי", "שניהם"], answer: "דיאטוני", explain: "הוא בא מהצלילים העיליים." },
  { prompt: "ומודל 1:5?", options: ["כרומטי", "דיאטוני", "שניהם"], answer: "כרומטי", explain: "כל המודלים שייכים לשם, יחד עם האלפא." },
  { prompt: "וערימת קווינטות?", options: ["דיאטוני", "כרומטי", "לאף אחד"], answer: "דיאטוני", explain: "הקווינטה היא הצליל העילי השלישי." },
  { prompt: "במה העולם הדיאטוני חזק יותר?", options: ["בהרמוניה", "במנגינה", "במקצב"], answer: "בהרמוניה", explain: "הצלילים העיליים נשמעים יחד. העולם הכרומטי נולד מהמנגינה." },
];

const TABLE: [string, string, string][] = [
  ["סולם", "פנטטוני, 1:2, 1:3, 1:5", "אקוסטי, מז'ור"],
  ["אקורד", "אלפא ומשפחתו", "צלילים עיליים, אלפא הפוך"],
  ["מרווחים", "2, 3, 5, 8", "4, 7, 9, 10"],
  ["בנייה", "מרווחים שווים", "טרצות וקווינטות"],
  ["צורה", "מעגל", "קו"],
  ["אופי", "מתוח, פנימי, מלודי", "משוחרר, חיצוני, הרמוני"],
];

export const Unit16 = () => (
  <Lesson num={16} title="אקורדים פתוחים" lede="מה מנגנים כשרוצים אור? טרצות, קווינטות, ומרחק מהבס.">
    <Section id="most" num="16.1" title="הצליל שבאמצע">
      <p>
        האקורד הפתוח ביותר נבנה סביב הצליל הראשי: טרצה גדולה מעליו, וטרצה קטנה מתחתיו. הוא היפוכו של ה<Term he="אלפא" en="alpha" def="האקורד הכרומטי מיחידה 7: טרצות קטנות וקוורטות צפופות." />, שבו הכול נסגר פנימה.
      </p>
      <Examples title="מדו לשני הצדדים" items={MOST_OPEN} />
    </Section>

    <Section id="sevenths" num="16.2" title="הספטימה הגדולה">
      <p>מעל משולש אפשר להניח עוד טרצה גדולה. התוצאה רחבה ומתגעגעת.</p>
      <Examples title="חתימה" items={SEVENTHS} />
    </Section>

    <Section id="tower" num="16.3" title="לבנות לבד">
      <p>הוסיפו טרצה אחרי טרצה. שימו לב מתי המגדל יציב ומתי הוא מתנדנד.</p>
      <TowerLab />
    </Section>

    <Section id="fifths" num="16.4" title="קווינטות, ואקורד אחד על הגבול">
      <Examples title="שלוש דרכים לפתוח" items={FIFTHS} />
    </Section>

    <Section id="table" num="16.5" title="שני העולמות, זה מול זה">
      <table className="bb-table">
        <thead><tr><td /><th scope="col">כרומטי</th><th scope="col">דיאטוני</th></tr></thead>
        <tbody>{TABLE.map(([k, a, b]) => <tr key={k}><th scope="row">{k}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
      </table>
      <Callout label="לא חוק">
        <p style={{ margin: 0 }}>זו מפה, לא משטרה. ברטוק עצמו מערבב, ודווקא המעברים בין הצדדים הם מה שמעניין.</p>
      </Callout>
    </Section>

    <Section id="review" num="16.6" title="נקודות לחזרה">
      <Review
        items={[
          ["4 למעלה, 3 למטה", "הבסיס של האקורד הפתוח."],
          ["פה♯, לה, דו, מי", "הלב של האקורד האקוסטי על דו."],
          ["4, 3, 4", "מז'ורי עם ספטימה גדולה."],
          ["3, 4, 4", "מינורי עם ספטימה גדולה."],
          ["קווינטות", "יציבות ומרחב."],
          ["מוגדל", "רק טרצות גדולות. על הגבול."],
        ]}
      />
    </Section>

    <Section id="drills" num="16.7" title="תרגול מהיר">
      <RichDrill title="לבנות" list={BUILD} />
      <RichDrill title="לאיזה עולם?" list={WORLD} />
    </Section>

    <Onward unitId="16" blurb="שומעים ספטימות, בונים מגדלים, וממיינים אקורדים לשני העולמות.">
      <b>הבא בתור - יחידה 17: זוגי ואי־זוגי.</b> גם למשקל יש צד פתוח וצד סגור.
    </Onward>
  </Lesson>
);
