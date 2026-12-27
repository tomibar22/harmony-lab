import { BOOKS, SHELVES, bookOf, unitOfKey } from "../books";
import { OnIcon } from "../components/icons";
import { FigText } from "../components/text";
import { dueNow } from "../review";
import { PATHS } from "../paths";
import { bookState, getLast, useProgressVersion } from "../progress";
import { TOOLS, ToolMeta } from "../tools/registry";
import { HeroLine } from "./HeroLine";
import { Cover, ToolPicture } from "./pictures";
import { Sources } from "./Sources";

/** Where one stopped, or for a first visit where one may begin. */
function Next() {
  const last = getLast();
  const found = last && unitOfKey(last.key);
  if (last && found) {
    const { book, unit } = found;
    return (
      <a className="next-card" href={last.sec ? `${last.href}?s=${last.sec}` : last.href}>
        <span className="next-word">להמשיך מאיפה שעצרתם</span>
        <span className="next-title"><FigText text={unit.title} /></span>
        <span className="next-of">
          {book.title}, יחידה {unit.num}
          {last.workbook ? ", תרגול" : last.secTitle ? <>, <FigText text={last.secTitle} /></> : ""}
        </span>
        <OnIcon />
      </a>
    );
  }
  return (
    <nav className="next-paths" aria-label="מאיפה להתחיל">
      <span className="next-word">מאיפה להתחיל?</span>
      {PATHS.map((p) => (
        <a key={p.id} href={`#/paths?p=${p.id}`}>
          <b>{p.title}</b>
          <span>{p.line}</span>
        </a>
      ))}
    </nav>
  );
}

function BookLink({ id }: { id: (typeof BOOKS)[number]["id"] }) {
  const b = bookOf(id);
  const s = bookState(b);
  return (
    <a className="book" href={b.href}>
      <Cover id={id} />
      <span className="book-words">
        <span className="book-title">{b.title}</span>
        <span className="book-line"><FigText text={b.line} /></span>
        {s.opened > 0 ? (
          <span className="book-done">
            <span className="book-bar" aria-hidden><i style={{ inlineSize: `${(Math.max(s.read, 0.25) / s.units) * 100}%` }} /></span>
            {s.read} מתוך {s.units} יחידות
          </span>
        ) : (
          <span className="book-done">{s.units} יחידות</span>
        )}
      </span>
    </a>
  );
}

/** Small doors that stay open every day. */
function Doors() {
  const due = dueNow().length;
  return (
    <nav className="doors" aria-label="כל יום">
      <a href="#/daily">עשר דקות להיום</a>
      {due > 0 && <a href="#/review">{due === 1 ? "תרגיל אחד לחזרה" : `${due} תרגילים לחזרה`}</a>}
      {getLast() && <a href="#/paths">שלושה מסלולים</a>}
      <a href="#/words">חיפוש ומילון</a>
    </nav>
  );
}

const DOES: [ToolMeta["does"], string][] = [["write", "לכתוב"], ["play", "לנגן"], ["explore", "לחקור"]];

export function Home() {
  useProgressVersion();
  return (
    <div className="front">
      <header className="hero">
        <div className="hero-words">
          <h1>מעבדת הרמוניה</h1>
          <p>ספרים וכלים שמתנגנים. אפשר לגעת בכל תו.</p>
        </div>
        <HeroLine />
      </header>

      <div className="front-in">
        <Next />
        <Doors />

        <section aria-labelledby="books">
          <h2 id="books">ספרים</h2>
          <div className="shelf">
            {SHELVES.map((g) => (
              <div key={g.title} className="shelf-part" style={{ "--n": g.books.length } as React.CSSProperties}>
                <h3>{g.title}</h3>
                <div className="shelf-books">{g.books.map((id) => <BookLink key={id} id={id} />)}</div>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="tools">
          <h2 id="tools">כלים</h2>
          <div className="benches">
            {DOES.map(([does, name]) => (
              <div key={does}>
                <h3>{name}</h3>
                {TOOLS.filter((t) => t.ready && t.does === does).map((t) => (
                  <a key={t.id} className="bench" href={`#/tool/${t.id}`}>
                    <ToolPicture id={t.id} />
                    <span>
                      <b>{t.title}</b>
                      <span>{t.line}</span>
                    </span>
                  </a>
                ))}
              </div>
            ))}
          </div>
        </section>
        <Sources />
      </div>
    </div>
  );
}
