import { Book, Unit, keyOfUnit, unitHref } from "../books";
import { CheckIcon } from "../components/icons";
import { FigText } from "../components/text";
import { bookState, unitState, useProgressVersion } from "../progress";
import { Cover } from "./pictures";
import { Sources } from "./Sources";

/** How far one is with a unit: a ring that fills with the exercises, and a mark when all is done. */
function Mark({ book, unit }: { book: Book; unit: Unit }) {
  const s = unitState(keyOfUnit(book, unit));
  if (!s.opened) return null;
  const part = s.done ? 1 : s.total ? s.solved / s.total : 0;
  const said = s.done ? "הושלם" : s.solved ? (s.total ? `${s.solved} מתוך ${s.total} תרגילים` : `${s.solved} תרגילים`) : s.read ? "נקרא" : "התחלתם";
  return (
    <span className={"unit-mark" + (s.done ? " full" : "")}>
      {said}
      <svg viewBox="0 0 24 24" aria-hidden>
        <circle cx="12" cy="12" r="9.5" className="track" />
        <circle cx="12" cy="12" r="9.5" className="arc" pathLength="100" strokeDasharray={`${Math.max(part * 100, s.read ? 8 : 3)} 100`} />
      </svg>
      {s.done && <CheckIcon />}
    </span>
  );
}

/** The table of contents of one book. */
export function BookPage({ book }: { book: Book }) {
  useProgressVersion();
  const s = bookState(book);
  return (
    <div className="contents">
      <header className="contents-head">
        <Cover id={book.id} />
        <div>
          <h1>{book.title}</h1>
          <p><FigText text={book.line} /></p>
          <p className="contents-sum">
            {s.opened ? `קראתם ${s.read} מתוך ${s.units} יחידות${s.solved ? `, ופתרתם ${s.solved} תרגילים` : ""}.` : `${s.units} יחידות, וספר עבודה לכל אחת.`}
          </p>
        </div>
      </header>
      {book.parts.map((part) => {
        const [which, name] = part.title.split(" · ");
        return (
          <section key={part.num} className="contents-part">
            <div className="contents-side">
              {name && <span>{which}</span>}
              <h2><FigText text={name ?? which} /></h2>
              <p><FigText text={part.desc} /></p>
            </div>
            <ol>
              {book.units.filter((u) => u.part === part.num && u.ready).map((u) => (
                <li key={u.id}>
                  <a href={unitHref(book, u)}>
                    <span className="contents-num">{u.num}</span>
                    <span className="contents-words">
                      <span className="contents-title"><FigText text={u.title} /></span>
                      <span className="contents-line"><FigText text={u.blurb} /></span>
                    </span>
                    <Mark book={book} unit={u} />
                  </a>
                </li>
              ))}
            </ol>
          </section>
        );
      })}
      <Sources book={book} />
    </div>
  );
}
