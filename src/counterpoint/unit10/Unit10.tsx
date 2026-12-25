import type { Question } from "../../components/Drill";
import { Callout, Deg, Section, Term } from "../../components/ui";
import { RichDrill } from "../drill";
import { Examples, WhatFits } from "../lesson";
import { CpNextUnit, CpWorkbookCta } from "../links";
import { EIGHTHS, ENDINGS, FITS, MAIN, MIX, TURNS } from "./examples";

const RHYTHM: Question[] = [
  { prompt: "איפה שמים זוג שמיניות?", options: ["רבע שני או רביעי", "רבע ראשון או שלישי", "בכל מקום"], answer: "רבע שני או רביעי", explain: "על החלקים הקלים." },
  { prompt: "כמה זוגות שמיניות בתיבה?", options: ["אחד לכל היותר", "שניים", "כמה שרוצים"], answer: "אחד לכל היותר", explain: "שמיניות הן קישוט, לא התנועה עצמה." },
  { prompt: "שני רבעים ואז חצי. מה צריך לקרות לחצי?", options: ["להיקשר לתיבה הבאה", "לקפוץ", "להתקצר"], answer: "להיקשר לתיבה הבאה", explain: "אחרת הקו נעצר. רק לפני הסיום זה מותר." },
  { prompt: "חצי שמתחיל ברבע השני.", options: ["מותר", "אסור"], answer: "אסור", explain: "הוא מכסה את הפעמה השלישית." },
  { prompt: "שלוש תיבות של רבעים ברצף.", options: ["עדיף לשנות", "אין בעיה"], answer: "עדיף לשנות", explain: "עד שתי תיבות באותו ערך." },
  { prompt: "באיזו פעמה מתחיל חצי?", options: ["בראשונה או בשלישית", "בשנייה", "בכל פעמה"], answer: "בראשונה או בשלישית", explain: "כך הוא לא מכסה את אמצע התיבה." },
];
const TURN: Question[] = [
  { prompt: "על איזו פעמה נמצא הפתרון, גם כשהוא מעוטר?", options: ["השלישית", "השנייה", "הרביעית"], answer: "השלישית", explain: "הקישוט ממלא את הרבע השני בלבד." },
  { prompt: "דו מתעכב ונפתר לסי. איזה רבע שני מתאים?", options: ["לה", "פה", "סול♯"], answer: "לה", explain: "צעד מתחת לפתרון, ומשם עולים אליו." },
  { prompt: "מה מותר ברבע השני לפני הפתרון?", options: ["להקדים את הפתרון", "לחזור על ההשהיה", "לקפוץ אל דיסוננס אחר"], answer: "להקדים את הפתרון", explain: "הצליל נשמע מוקדם, וחוזר על הפעמה השלישית." },
  { prompt: "השהיה בלי שום קישוט. מותר?", options: ["כן", "לא"], answer: "כן", explain: "הקישוט הוא אפשרות. קו טוב מערב בין השניים." },
  { prompt: "זוג שמיניות בדרך אל הפתרון. איך הן נעות?", options: ["בצעדים", "בקפיצות", "על אותו צליל"], answer: "בצעדים", explain: "שמיניות מהירות מדי בשביל קפיצות." },
  { prompt: "דו מתעכב. איזה צליל חייב לבוא על הפעמה השלישית?", options: ["סי", "רה", "לה"], answer: "סי", explain: "הפתרון הוא צעד למטה, עם קישוט או בלעדיו." },
];

export function Unit10() {
  return (
    <div>
      <div className="lesson-hero">
        <div className="unit-label">קונטרפונקט · יחידה 10</div>
        <h1>מין חמישי בשני קולות</h1>
        <p className="lede">עד עכשיו כל מין השתמש בערך אחד. כאן כולם נפגשים בקו אחד, ואתם בוחרים גם את המקצב.</p>
      </div>

      <Section id="line" num="10.1" title="קו פורח">
        <p>
          <Term he="מין חמישי" en="Fifth species, florid" def="קו שמשלב את כל המינים: חצאים, רבעים, קשתות ומעט שמיניות." /> נשמע כמו מלודיה
          ממש. כל תיבה עדיין שומרת על הכללים של המין שממנו היא לקוחה.
        </p>
        <Examples title="שני קווים פורחים" items={MAIN} roll />
      </Section>

      <Section id="mix" num="10.2" title="איך מערבבים ערכים">
        <p>
          ערך ארוך בתחילת התיבה, קצרים אחריו. שתי תיבות רצופות לא מקבלות אותו מקצב מעורב, ותיבות של ערך אחד, כמו ארבעה רבעים, לא חוזרות שלוש פעמים ברצף.
        </p>
        <Examples title="מקצב של תיבה" items={MIX} />
      </Section>

      <Section id="eighths" num="10.3" title="שמיניות">
        <p>זוג אחד בתיבה, על הרבע השני או הרביעי, ובצעדים.</p>
        <Examples title="זוג שמיניות" items={EIGHTHS} />
      </Section>

      <Section id="turns" num="10.4" title="פתרון מעוטר">
        <p>
          החידוש הגדול של המין הזה: ההשהיה יכולה להתקצר לרבע, וברבע השני נכנס קישוט. הפתרון עצמו נשאר על הפעמה השלישית.
        </p>
        <Examples title="אותה השהיה, חמש דרכים" items={TURNS} />
      </Section>

      <Section id="shape" num="10.5" title="הקו השלם">
        <p>
          פותחים בהפוגה ובחצאים, ומאיצים בהדרגה. לפני קפיצה גדולה עוצרים על חצי. שיא אחד, כמו תמיד.
        </p>
        <Callout label="לא מוטיבים">
          <p style={{ margin: 0 }}>אם תיבה נשמעת כמו חזרה על הקודמת, משנים את המקצב או את הכיוון. כאן מחפשים זרימה, לא נושא.</p>
        </Callout>
      </Section>

      <Section id="ends" num="10.6" title="הסיום">
        <p>
          השהיה של הטוניקה, קישוט, ו־<Deg n="7" /> על הפעמה השלישית. לפני הסיום מותר לכתוב קצרים ואחריהם חצי בלי קשת.
        </p>
        <Examples title="סיום מעוטר" items={ENDINGS} />
      </Section>

      <Section id="try" num="10.7" title="נסו בעצמכם">
        <p>הקישוט יכול להשתנות. הפתרון נשאר על הפעמה השלישית.</p>
        <WhatFits title="התו החסר בפתרון המעוטר" items={FITS} />
      </Section>

      <Section id="how" num="10.8" title="סדר עבודה">
        <ol>
          <li>כותבים את הסיום.</li>
          <li>מסמנים איפה יהיו השהיות, ולאן הן נפתרות.</li>
          <li>בוחרים מקום לשיא, ומתכננים עלייה אליו.</li>
          <li>קובעים מקצב לכל תיבה, כך שלא יחזור מיד.</li>
          <li>ממלאים צלילים, ורק בסוף מוסיפים שמיניות.</li>
        </ol>
      </Section>

      <Section id="review" num="10.9" title="נקודות לחזרה">
        <div className="review-grid">
          <div className="review-chip"><b>מקצב</b>ארוך ואז קצר. משתנה מתיבה לתיבה.</div>
          <div className="review-chip"><b>חצי אחרי קצרים</b>נקשר לתיבה הבאה.</div>
          <div className="review-chip"><b>שמיניות</b>זוג אחד, רבע שני או רביעי, בצעדים.</div>
          <div className="review-chip"><b>פתרון מעוטר</b>קישוט ברבע השני, פתרון בשלישי.</div>
          <div className="review-chip"><b>פתיחה</b>הפוגה, ואז לאט.</div>
          <div className="review-chip"><b>סיום</b>השהיה מעוטרת אל <Deg n="7" />.</div>
        </div>
      </Section>

      <Section id="drills" num="10.10" title="תרגול מהיר">
        <RichDrill title="מקצב" list={RHYTHM} />
        <RichDrill title="פתרונות" list={TURN} />
      </Section>

      <CpWorkbookCta unitId="10" blurb="שומעים פתרונות מעוטרים, מזהים את המין בכל תיבה, מקשטים קו פשוט, מוצאים שגיאות, וכותבים קווים שלמים במקצב שלכם." />

      <CpNextUnit current={10}>
        <b>הבא בתור - יחידה 11: מין חמישי בשלושה קולות.</b> קו פורח אחד, ושני קולות שקטים מסביבו.
      </CpNextUnit>
    </div>
  );
}
