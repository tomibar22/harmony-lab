import { ReactNode, Suspense, useEffect, useState } from "react";
import { PARTS, UNITS } from "./units/registry";
import { CP_PARTS, CP_UNITS } from "./counterpoint/registry";
import { TOOLS } from "./tools/registry";
import { FigText } from "./components/ui";

function useHashRoute(): string {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const on = () => setHash(window.location.hash);
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return hash;
}

function useTheme() {
  const [theme, setTheme] = useState<string>(() => {
    const stored = localStorage.getItem("hl-theme");
    if (stored === "dark" || stored === "light") return stored;
    // first visit (or legacy "auto"): start from the system preference
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("hl-theme", theme);
  }, [theme]);
  const cycle = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  return { theme, cycle };
}

function Toc() {
  const [items, setItems] = useState<{ id: string; title: string }[]>([]);
  const [active, setActive] = useState("");
  useEffect(() => {
    let io: IntersectionObserver | null = null;
    let sig = "";
    const scan = () => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>("section.lesson-section"));
      const nextSig = sections.map((s) => s.id).join(",");
      if (nextSig === sig) return;
      sig = nextSig;
      setItems(sections.map((s) => ({ id: s.id, title: s.dataset.toc ?? s.id })));
      io?.disconnect();
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
        },
        { rootMargin: "-20% 0px -70% 0px" }
      );
      sections.forEach((s) => io!.observe(s));
    };
    scan();
    // the unit is lazy-loaded, and hash navigation can swap units under us -
    // rescan whenever the lesson DOM actually changes (signature-guarded)
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io?.disconnect();
    };
  }, []);
  return (
    <nav className="toc" aria-label="תוכן היחידה">
      <div className="toc-title">בתוך היחידה</div>
      {items.map((it) => (
        <a
          key={it.id}
          href={window.location.hash || "#/"}
          onClick={(e) => {
            e.preventDefault();
            document.getElementById(it.id)?.scrollIntoView({ behavior: "smooth" });
          }}
          className={active === it.id ? "active" : ""}
        >
          <FigText text={it.title} />
        </a>
      ))}
    </nav>
  );
}

/** The two books of the hub. Each keeps its own list of units and addresses. */
const BOOKS = {
  harmony: {
    href: "#/harmony",
    unitHref: "#/unit/",
    title: "הרמוניה והולכת קולות",
    blurb: "אקורדים ומה שמחבר ביניהם: מסולמות ומרווחים ועד כרומטיקה מתקדמת.",
    lede: "מסע אינטראקטיבי בהרמוניה טונאלית ובהובלת קולות, יחידה אחר יחידה, בעקבות המהלך הפדגוגי של אלדוול ושכטר - בעיבוד עברי מקורי שבו כל דוגמה נשמעת וכל מושג נבדק.",
    parts: PARTS,
    units: UNITS,
    source: "Harmony & Voice Leading",
    edition: " (מהד' 5)",
    subject: "בהרמוניה",
  },
  counterpoint: {
    href: "#/counterpoint",
    unitHref: "#/counterpoint/",
    title: "קונטרפונקט",
    blurb: "קווים עצמאיים שנשמעים יחד: מקו אחד, דרך חמשת המינים, ועד המוזיקה עצמה.",
    lede: "מתחילים מקו יחיד ומוסיפים קול אחר קול. בכל שלב נפתח חופש אחד נוסף, והמנוע בודק כל קו שאתם כותבים. סדר ההוראה בעקבות זלצר ושכטר.",
    parts: CP_PARTS,
    units: CP_UNITS,
    source: "Counterpoint in Composition",
    edition: "",
    subject: "בקונטרפונקט",
  },
};
type Book = (typeof BOOKS)[keyof typeof BOOKS];

const readyLine = (units: { ready: boolean }[]) => {
  const ready = units.filter((u) => u.ready).length;
  if (ready === units.length) return `${ready} יחידות`;
  return ready === 1 ? `יחידה אחת מוכנה מתוך ${units.length}` : `${ready} יחידות מוכנות מתוך ${units.length}`;
};

function Card({ href, mark, title, blurb, badge, className = "" }: { href?: string; mark: ReactNode; title: string; blurb: string; badge: string; className?: string }) {
  const body = (
    <>
      <div className="u-num">{mark}</div>
      <h3><FigText text={title} /></h3>
      <p><FigText text={blurb} /></p>
      <span className="badge">{badge}</span>
    </>
  );
  return href ? (
    <a className={`unit-card ready ${className}`} href={href}>{body}</a>
  ) : (
    <div className={`unit-card soon ${className}`} aria-disabled>{body}</div>
  );
}

function Home() {
  return (
    <div className="home">
      <div className="kicker">מעבדת הרמוניה · לימוד בעברית, עם האוזן ועם העט</div>
      <h1>שני ספרים, שולחן עבודה אחד</h1>
      <p className="lede">כל דוגמה נשמעת, וכל תרגיל נבדק ומוסבר. בחרו ספר והמשיכו יחידה אחר יחידה.</p>
      <section className="home-part">
        <h2 className="part-title">הספרים</h2>
        <p className="part-desc">שני מסלולי לימוד שמשלימים זה את זה.</p>
        <div className="units-grid home-books">
          {Object.values(BOOKS).map((b, i) => (
            <Card key={b.href} href={b.href} mark={["א", "ב"][i]} title={b.title} blurb={b.blurb} badge={readyLine(b.units)} />
          ))}
        </div>
      </section>
      <section className="home-part home-tools">
        <h2 className="part-title">כלים · שולחן העבודה</h2>
        <p className="part-desc">
          מעבדות עצמאיות שמפעילות את חוקי הספר על חומר שאתם מביאים - לצד מסלול הלימוד.
        </p>
        <div className="units-grid">
          {TOOLS.map((t) => (
            <Card
              key={t.id}
              className="tool-card"
              href={t.ready ? `#/tool/${t.id}` : undefined}
              mark={<span aria-hidden>⚒</span>}
              title={t.title}
              blurb={t.blurb}
              badge={t.ready ? "מוכן לעבודה" : "בקרוב"}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

/** The learning map of one book. */
function BookPage({ book }: { book: Book }) {
  return (
    <div className="home">
      <div className="kicker">מעבדת הרמוניה · ספר לימוד</div>
      <h1>{book.title}</h1>
      <p className="lede">{book.lede}</p>
      {book.parts.map((part) => (
        <section key={part.num} className="home-part">
          <h2 className="part-title"><FigText text={part.title} /></h2>
          <p className="part-desc"><FigText text={part.desc} /></p>
          <div className="units-grid">
            {book.units.filter((u) => u.part === part.num).map((u) => (
              <Card
                key={u.id}
                href={u.ready ? `${book.unitHref}${u.id}` : undefined}
                mark={u.num}
                title={u.title}
                blurb={u.blurb}
                badge={u.ready ? "מוכן ללמידה" : "בקרוב"}
              />
            ))}
          </div>
        </section>
      ))}
      <div className="disclaimer">
        התוכן כאן הוא עיבוד פדגוגי מקורי בעברית של מושגי היסוד {book.subject}, בהשראת סדר ההוראה בספר
        <span dir="ltr"> {book.source} </span>
        {book.edition}. לשון הספר אינה מתורגמת ואינה משוכפלת; הדוגמאות המוזיקליות הן יצירות בנחלת הכלל,
        משורטטות ומנוגנות מחדש, או קטעים מקוריים שנכתבו לשיעור.
      </div>
    </div>
  );
}

export default function App() {
  const route = useHashRoute();
  const { theme, cycle } = useTheme();
  const unitMatch = route.match(/^#\/(unit|counterpoint)\/(\d+)(\/workbook)?/);
  const book: Book | undefined = /^#\/(unit|harmony)\b/.test(route)
    ? BOOKS.harmony
    : /^#\/counterpoint\b/.test(route)
      ? BOOKS.counterpoint
      : undefined;
  // compare numerically so a typed "#/unit/8" matches the zero-padded id "08"
  const unit = unitMatch
    ? book?.units.find((u) => Number(u.id) === Number(unitMatch[2]) && u.ready)
    : undefined;
  const wantsWorkbook = !!unitMatch?.[3];
  const UnitComp = wantsWorkbook ? unit?.workbook : unit?.component;
  const toolMatch = route.match(/^#\/tool\/([\w-]+)/);
  const tool = toolMatch ? TOOLS.find((t) => t.id === toolMatch[1] && t.ready) : undefined;
  const ToolComp = tool?.component;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route]);

  return (
    <div className="shell">
      <header className="topbar">
        <a className="brand" href="#/">
          מעבדת הרמוניה<small>Harmony Lab</small>
        </a>
        {unit && book && (
          <a className="book-link" href={book.href}>
            {book === BOOKS.harmony ? "ספר ההרמוניה" : "ספר הקונטרפונקט"}
          </a>
        )}
        <span className="spacer" />
        <button
          className="icon-btn"
          onClick={cycle}
          title={theme === "dark" ? "מעבר למצב בהיר" : "מעבר למצב כהה"}
          aria-label="החלפת ערכת נושא"
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
      </header>
      {ToolComp ? (
        <main className="workbook-wrap">
          <Suspense fallback={<p style={{ padding: "3rem", color: "var(--ink-soft)" }}>טוען את הכלי…</p>}>
            <ToolComp />
          </Suspense>
        </main>
      ) : UnitComp && wantsWorkbook ? (
        <main className="workbook-wrap">
          <Suspense fallback={<p style={{ padding: "3rem", color: "var(--ink-soft)" }}>טוען את ספר העבודה…</p>}>
            <UnitComp />
          </Suspense>
        </main>
      ) : UnitComp ? (
        <div className="lesson-wrap">
          <Toc key={route} />
          <main>
            <Suspense fallback={<p style={{ padding: "3rem", color: "var(--ink-soft)" }}>טוען את היחידה…</p>}>
              <UnitComp />
            </Suspense>
          </main>
        </div>
      ) : (
        <main>{book ? <BookPage book={book} /> : <Home />}</main>
      )}
      <footer className="site">
        נבנה ב־React, VexFlow ו־Tone.js · הדוגמאות המוזיקליות בנחלת הכלל · עיבוד עברי מקורי, לא תרגום
      </footer>
    </div>
  );
}
