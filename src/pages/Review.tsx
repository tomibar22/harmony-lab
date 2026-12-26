import { CloseIcon } from "../components/icons";
import { FigText } from "../components/text";
import { unitOfKey } from "../books";
import { useProgressVersion } from "../progress";
import { dueNow, forget, morning, waiting } from "../review";

const many = (n: number) => (n === 1 ? "תרגיל אחד" : `${n} תרגילים`);

/** What went wrong once and comes back, a little later every time. */
export function Review() {
  useProgressVersion();
  const now = dueNow();
  const later = waiting().slice(now.length);
  const tomorrow = later.filter((w) => w.due <= morning(1)).length;
  return (
    <div className="page">
      <h1>חזרה</h1>
      <p className="lede">תרגיל שטעיתם בו חוזר לכאן: אחרי יום, שלושה ימים, שבוע ושלושה שבועות. כשהוא מצליח בכולם, הוא יוצא מהרשימה.</p>
      {now.length > 0 ? (
        <>
          <div className="wb-actions">
            <a className="play-btn" href={now[0].href}>{now.length === 1 ? "לתרגיל" : `להתחיל: ${many(now.length)}`} ←</a>
          </div>
          <ul className="review-list">
            {now.map((w) => {
              const { book, unit } = unitOfKey(w.key)!;
              return (
                <li key={w.id}>
                  <a href={w.href}>
                    <b><FigText text={unit.title} /></b>
                    <span>{book.title}, יחידה {unit.num}, פריט {w.item + 1}</span>
                  </a>
                  <button className="icon-btn" aria-label="להוציא מהרשימה" title="להוציא מהרשימה" onClick={() => forget(w.id)}><CloseIcon /></button>
                </li>
              );
            })}
          </ul>
        </>
      ) : (
        <p className="review-none">{later.length ? "אין מה לחזור עליו היום." : "הרשימה ריקה. היא תתמלא לבד מתוך ספרי העבודה."}</p>
      )}
      {later.length > 0 && (
        <p className="page-note">
          {[tomorrow > 0 && `מחר יחזרו ${many(tomorrow)}`, later.length > tomorrow && `בימים הבאים ${tomorrow ? "עוד " : "יחזרו "}${many(later.length - tomorrow)}`].filter(Boolean).join(", ו")}.
        </p>
      )}
    </div>
  );
}
