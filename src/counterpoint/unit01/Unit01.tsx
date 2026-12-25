import { useState } from "react";
import { CellTone } from "../../components/Passage";
import { Drill, Question, pick } from "../../components/Drill";
import { Score, ScoreNote } from "../../components/Score";
import { Callout, Deg, PlayButton, Section, Term, Widget, usePlayer } from "../../components/ui";
import { words } from "../../workbook/notes";
import { LineView } from "../LineView";
import { CpNextUnit, CpWorkbookCta } from "../links";
import { BALANCE, CLIMAX, ENDINGS, Example, FLOW, LEAPS, MAIN, STAGES } from "./examples";

/* ---------------- one line, seen in several versions ---------------- */

const tonesOf = (e: Example): (CellTone | null)[] =>
  words(e.line).map((_, i) => (e.mark?.includes(i) ? (e.breaks ? "bad" : "ok") : null));

function Versions({ title, items }: { title: string; items: Example[] }) {
  const [at, setAt] = useState(0);
  const e = items[at];
  return (
    <Widget
      title={title}
      foot={
        <div className="tabs" role="tablist" style={{ direction: "rtl" }}>
          {items.map((x, i) => (
            <button key={x.label} role="tab" aria-selected={at === i} onClick={() => setAt(i)}>
              {x.label}
            </button>
          ))}
        </div>
      }
    >
      <LineView key={at} line={e} tones={tonesOf(e)} label={e.label} />
      <p className="cp-note">{e.note}</p>
    </Widget>
  );
}

function Stages() {
  const [at, setAt] = useState(0);
  const s = STAGES[at];
  return (
    <Widget
      title="קו אחד נבנה בארבעה שלבים (פה מז'ור)"
      foot={
        <div className="tabs" role="tablist" style={{ direction: "rtl" }}>
          {STAGES.map((x, i) => (
            <button key={x.label} role="tab" aria-selected={at === i} onClick={() => setAt(i)}>
              {i + 1}. {x.label}
            </button>
          ))}
        </div>
      }
    >
      <LineView key={at} line={{ key: ["פה", "major"], line: s.line }} label={s.label} />
      <p className="cp-note">{s.note}</p>
    </Widget>
  );
}

/* ---------------- which intervals may a line use? ---------------- */

type Step = { he: string; ok: boolean; notes: ScoreNote[]; why: string };
const two = (a: string, am: number, b: string, bm: number): ScoreNote[] => [
  { keys: [a], midi: [am] },
  { keys: [b], midi: [bm] },
];
const STEPS: Step[] = [
  { he: "סקונדה", ok: true, notes: two("c/4", 60, "d/4", 62), why: "צעד. זו רוב התנועה בכל קאנטוס." },
  { he: "טרצה", ok: true, notes: two("c/4", 60, "e/4", 64), why: "הקפיצה הקלה ביותר, גדולה או קטנה." },
  { he: "קוורטה", ok: true, notes: two("c/4", 60, "f/4", 65), why: "מותרת כשהיא זכה. אחריה רצוי לפנות לכיוון ההפוך." },
  { he: "קווינטה", ok: true, notes: two("c/4", 60, "g/4", 67), why: "מותרת כשהיא זכה, ודורשת איזון." },
  { he: "סקסטה", ok: true, notes: two("c/4", 60, "a/4", 69), why: "קפיצה רחבה ושירתית. משתמשים בה במשורה." },
  { he: "אוקטבה", ok: true, notes: two("c/4", 60, "c/5", 72), why: "הקפיצה הגדולה ביותר שמותרת." },
  { he: "ספטימה", ok: false, notes: two("c/4", 60, "b/4", 71), why: "דיסוננס. קשה לכוון אותה, והיא דורשת המשך שקו כזה לא יכול לתת." },
  { he: "טריטון", ok: false, notes: two("f/4", 65, "b/4", 71), why: "קוורטה מוגדלת או קווינטה מוקטנת. דיסוננס, אסור כקפיצה." },
  { he: "סקונדה מוגדלת", ok: false, notes: two("f/4", 65, "g#/4", 68), why: "נראית כמו צעד ונשמעת כמו קפיצה. מופיעה במינור אם מגביהים את 7 ושוכחים את 6." },
  { he: "חצי טון כרומטי", ok: false, notes: two("f/4", 65, "f#/4", 66), why: "אותו שם צליל בשני גבהים. לא שייך לסולם." },
];

function Intervals() {
  const [at, setAt] = useState(3);
  const player = usePlayer();
  const s = STEPS[at];
  return (
    <Widget
      title="המרווחים שקו יכול להשתמש בהם"
      foot={
        <>
          <div className="tabs" role="tablist" style={{ direction: "rtl" }}>
            {STEPS.map((x, i) => (
              <button key={x.he} role="tab" aria-selected={at === i} onClick={() => setAt(i)}>
                {x.he}
              </button>
            ))}
          </div>
          <PlayButton label="השמעה" player={player} bpm={72} events={s.notes.map((n, i) => ({ midi: n.midi, time: i, dur: 1, idx: i }))} />
        </>
      }
    >
      <Score notes={s.notes} width={260} highlightIndex={player.index} ariaLabel={s.he} />
      <p className="cp-note">
        <b style={{ color: s.ok ? "var(--stable)" : "var(--accent)" }}>{s.ok ? "מותר. " : "אסור. "}</b>
        {s.why}
      </p>
    </Widget>
  );
}

/* ---------------- drills ---------------- */

const intervalQuestion = (): Question => {
  const s = pick(STEPS);
  return { prompt: `${s.he} בין שני צלילים סמוכים בקו:`, options: ["מותר", "אסור"], answer: s.ok ? "מותר" : "אסור", explain: s.why };
};

const NEXT_MOVES: Question[] = [
  { prompt: "הקו קפץ קווינטה למעלה. מה הכי טוב עכשיו?", options: ["צעד למטה", "צעד למעלה", "טרצה למעלה"], answer: "צעד למטה", explain: "תנועה הפוכה, בצעד, מתחילה למלא את החלל." },
  { prompt: "הקו קפץ טרצה למעלה. מה אסור עכשיו?", options: ["עוד טרצה למעלה", "צעד למעלה", "צעד למטה"], answer: "עוד טרצה למעלה", explain: "אחרי טרצה אפשר להמשיך בצעד לכל כיוון, אבל לא לקפוץ שוב לאותו כיוון." },
  { prompt: "הקו עלה כבר חמישה צלילים ברצף. מה עכשיו?", options: ["לפנות למטה", "להמשיך לעלות", "לחזור על הצליל האחרון"], answer: "לפנות למטה", explain: "חמישה צלילים באותו כיוון הם בערך הגבול." },
  { prompt: "הקו כבר הגיע לשיא פעם אחת. מה עושים בהמשך?", options: ["נשארים מתחתיו", "מגיעים אליו שוב", "עוברים אותו"], answer: "נשארים מתחתיו", explain: "השיא מופיע פעם אחת. אם עוברים אותו, הוא כבר לא השיא." },
  { prompt: "הקו קפץ פעמיים ברצף, למעלה ואז למטה. מה עכשיו?", options: ["צעד", "עוד קפיצה למעלה", "עוד קפיצה למטה"], answer: "צעד", explain: "שלוש קפיצות ברצף מפרקות את הקו." },
];
const nextQuestion = (): Question => pick(NEXT_MOVES);

const ENDING_QS: Question[] = [
  { prompt: "דו מז'ור. איזה צליל לפני דו האחרון?", options: ["רה", "מי", "סול"], answer: "רה", explain: "ירידה בצעד. גם סי, שעולה בחצי טון, היה מתאים." },
  { prompt: "לה מינור, והסיום עולה. איזה צליל לפני לה?", options: ["סול♯", "סול", "פה♯"], answer: "סול♯", explain: "מלמטה נכנסים לטוניקה רק בחצי טון." },
  { prompt: "רה מינור, והקו מסתיים סי, דו♯, רה. איזה סי?", options: ["סי טבעי", "סי♭"], answer: "סי טבעי", explain: "מסי♭ לדו♯ יש סקונדה מוגדלת. לכן מגביהים גם את הצליל שלפני." },
  { prompt: "סול מינור, והקו יורד לסיום. איזה צליל לפני סול?", options: ["לה", "פה♯", "סי♭"], answer: "לה", explain: "ירידה בצעד, מהסופרטוניקה." },
];
const endingQuestion = (): Question => pick(ENDING_QS);

/* ---------------- the lesson ---------------- */

export function Unit01() {
  return (
    <div>
      <div className="lesson-hero">
        <div className="unit-label">קונטרפונקט · יחידה 1</div>
        <h1>קאנטוס פירמוס: הקו היחיד</h1>
        <p className="lede">
          לפני שני קולות צריך קול אחד שעומד בזכות עצמו. ביחידה הזאת כותבים קו קצר בתווים שלמים, ולומדים מה נותן לו כיוון, רצף ואיזון.
        </p>
      </div>

      <Section id="why" num="1.1" title="למה מתחילים מקו אחד">
        <p>
          ה<Term he="קאנטוס פירמוס" en="Cantus firmus" def="קו נתון בערכים שווים, שאליו מוסיפים אחר כך קולות נוספים." /> הוא הקו
          שמולו נכתוב את כל שאר הקולות בספר. אין בו מקצב, אין בו מוטיב ואין לו ליווי. נשאר רק דבר אחד לעבוד עליו: לאן הצלילים הולכים.
        </p>
        <Widget title="קאנטוס בסול מז'ור, מקורי">
          <LineView line={MAIN} label="קאנטוס לדוגמה" />
        </Widget>
        <p>
          כל התווים שלמים, ואין קווי תיבה, כי אף צליל לא חזק מהאחר. האורך הוא בדרך כלל בין שמונה לשישה־עשר צלילים: מספיק כדי להתחיל,
          להגיע לשיא ולחזור, ולא יותר מזה.
        </p>
        <Callout label="אם כבר למדתם הרמוניה">
          <p style={{ margin: 0 }}>
            ב<a href="#/unit/05">יחידה 5 בספר ההרמוניה</a> קיבלתם קאנטוס מוכן וכתבתם מולו קול שני. כאן לומדים לבנות את הקאנטוס עצמו.
          </p>
        </Callout>
      </Section>

      <Section id="material" num="1.2" title="החומר: צעדים וקפיצות שאפשר לשיר">
        <p>
          את הקו הזה צריך להיות אפשר לשיר, וזה קובע כמעט הכול. נשארים בתוך הסולם, זזים בעיקר בצעדים, וקופצים רק במרווחים קונסוננטיים. בין
          הצליל הנמוך לגבוה יש לכל היותר דצימה, ולרוב הרבה פחות.
        </p>
        <Intervals />
      </Section>

      <Section id="direction" num="1.3" title="כיוון: שיא אחד">
        <p>
          קו טוב הולך לאנשהו. היעד שלו הוא ה<Term he="שיא" en="Climax" def="הצליל הגבוה ביותר בקו. הוא מופיע פעם אחת." />: הצליל הגבוה
          ביותר. הדרך אליו היא תנועה אחת, והירידה ממנו עד הסוף היא תנועה שנייה. כדי שזה יעבוד, השיא מופיע פעם אחת בלבד.
        </p>
        <Versions title="שלושה קווים בדו מז'ור" items={CLIMAX} />
        <p>
          השיא לא יכול להיות הצליל המוביל. האוזן מחכה שם לטוניקה שמעליו, ולכן לא שומעת אותו כיעד. ובדרך אל השיא וממנו מותר, ואפילו כדאי,
          לסטות מעט לכיוון ההפוך.
        </p>
      </Section>

      <Section id="flow" num="1.4" title="רצף וגיוון">
        <p>
          צעדים מחברים. קפיצות מעניינות. קאנטוס צריך את שניהם, במינון לא שווה: רוב הקו בצעדים, ובתוכו שתיים עד ארבע קפיצות. מתוכן לכל היותר
          שתיים גדולות מקוורטה.
        </p>
        <Versions title="שלוש דרכים להגיע לשיא ולחזור" items={FLOW} />
      </Section>

      <Section id="leaps" num="1.5" title="מה עושים אחרי קפיצה">
        <p>
          קפיצה פותחת חלל. אחרי קפיצה גדולה מטרצה פונים לכיוון ההפוך, רצוי בצעד, וכך החלל מתחיל להתמלא. אחרי טרצה אפשר גם להמשיך באותו
          כיוון, בצעד.
        </p>
        <Versions title="אותה קפיצה, המשכים שונים" items={LEAPS} />
        <p>
          לא קופצים פעמיים ברצף לאותו כיוון, ולא יותר משתי קפיצות ברצף בכלל. לפני קפיצה גדולה עובד אותו עיקרון: היא נשמעת הכי טוב כשהיא
          הופכת את הכיוון שהיה לפניה.
        </p>
      </Section>

      <Section id="balance" num="1.6" title="איזון: שום דבר לא משתלט">
        <p>
          יש קווים שכל צעד בהם מותר, ועדיין משהו לא עובד. בדרך כלל דבר אחד תופס יותר מדי מקום: כיוון אחד, צליל אחד, או תבנית שחוזרת.
        </p>
        <Versions title="שלוש בעיות שלא רואים בצליל בודד" items={BALANCE} />
        <p>
          הבעיה הראשונה היא העדינה מכולן. הצלילים שבהם הקו מחליף כיוון בולטים יותר מהצלילים שביניהם, ולכן בודקים גם את המרווח בין שתי פניות
          סמוכות. ככל שיש ביניהן יותר צלילים, זה מפריע פחות.
        </p>
        <Callout label="חובה או המלצה">
          <p style={{ margin: 0 }}>
            דיסוננס, צליל שחוזר מיד או שיא כפול הם שגיאות. סולם ארוך מדי, תבנית שחוזרת או קפיצה חמישית הם עניין של מידה. בספר העבודה שגיאות
            מסומנות באדום וצריך לתקן אותן. המלצות מסומנות בזהב, והקו מתקבל גם איתן.
          </p>
        </Callout>
      </Section>

      <Section id="ends" num="1.7" title="פותחים וסוגרים">
        <p>
          מתחילים בטוניקה ומסיימים בה. אל הצליל האחרון נכנסים תמיד בצעד: ברוב המקרים בירידה, <Deg n="2" />–<Deg n="1" />, ולפעמים בעלייה,{" "}
          <Deg n="7" />–<Deg n="1" />. מלמטה הסיום משכנע רק בחצי טון, ולכן במינור מגביהים שם את <Deg n="7" />.
        </p>
        <Versions title="שלושה סיומים במינור" items={ENDINGS} />
        <p>
          אם לפני <Deg n="7" /> המוגבה בא <Deg n="6" />, מגביהים גם אותו, כדי לא ליצור סקונדה מוגדלת. בכל שאר הקו המינור נשאר טבעי. אל הצליל
          שלפני האחרון נכנסים בצעד, או לכל היותר בטרצה.
        </p>
      </Section>

      <Section id="how" num="1.8" title="איך כותבים קאנטוס">
        <p>לא כותבים משמאל לימין. קודם קובעים את העמודים, ואז מחברים ביניהם.</p>
        <Stages />
      </Section>

      <Section id="review" num="1.9" title="נקודות לחזרה">
        <div className="review-grid">
          <div className="review-chip"><b>חומר</b>תווים שלמים, 8–16 צלילים, בתוך הסולם, עד דצימה.</div>
          <div className="review-chip"><b>שיא</b>הצליל הגבוה ביותר, פעם אחת, לא על הצליל המוביל.</div>
          <div className="review-chip"><b>תנועה</b>רוב הקו בצעדים, ושתיים עד ארבע קפיצות.</div>
          <div className="review-chip"><b>אחרי קפיצה</b>גדולה מטרצה: פונים לכיוון ההפוך, רצוי בצעד.</div>
          <div className="review-chip"><b>איזון</b>עד חמישה צלילים באותו כיוון, בלי חזרות ובלי תבניות.</div>
          <div className="review-chip"><b>סיום</b>בטוניקה, ותמיד בצעד. מלמטה רק בחצי טון.</div>
        </div>
      </Section>

      <Section id="drills" num="1.10" title="תרגול מהיר">
        <Drill title="מותר בקו?" generate={intervalQuestion} />
        <Drill title="מה הצעד הבא?" generate={nextQuestion} />
        <Drill title="סוגרים את הקו" generate={endingQuestion} />
      </Section>

      <CpWorkbookCta unitId="01" blurb="מקשיבים לקווים, מוצאים מה מפריע, ואז כותבים קאנטוסים שלמים משלכם. כל קו חוקי מתקבל." />

      <CpNextUnit current={1}>
        <b>הבא בתור - יחידה 2: מין ראשון בשני קולות.</b> הקו שכתבתם מקבל בן זוג, תו מול תו.
      </CpNextUnit>
    </div>
  );
}
