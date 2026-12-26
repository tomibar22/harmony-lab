import { ReactNode, Suspense, useEffect, useState } from "react";
import { PARTS, UNITS } from "./units/registry";
import { CP_PARTS, CP_UNITS } from "./counterpoint/registry";
import { TC_PARTS, TC_UNITS } from "./twentieth/registry";
import { BB_PARTS, BB_UNITS } from "./bartok/registry";
import { JZ_PARTS, JZ_UNITS } from "./jazz/registry";
import { RH_PARTS, RH_UNITS } from "./rhythm/registry";
import { ST_PARTS, ST_UNITS } from "./structure/registry";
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

/** The books of the hub. Each keeps its own list of units and addresses. */
const BOOKS = {
  harmony: {
    href: "#/harmony",
    unitHref: "#/unit/",
    title: "הרמוניה והולכת קולות",
    link: "ספר ההרמוניה",
    cover: [[34, 1], [34, 3], [34, 5], [84, 2], [84, 4], [84, 7], [134, 0], [134, 4], [134, 6], [184, 1], [184, 3], [184, 8]] as [number, number][],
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
    link: "ספר הקונטרפונקט",
    cover: [[30, 7], [62, 6], [94, 8], [126, 7], [158, 5], [190, 7], [30, 0], [62, 1], [94, -1], [126, 2], [158, 3], [190, 0]] as [number, number][],
    parts: CP_PARTS,
    units: CP_UNITS,
    source: "Counterpoint in Composition",
    edition: "",
    subject: "בקונטרפונקט",
  },
  twentieth: {
    href: "#/twentieth",
    unitHref: "#/twentieth/",
    title: "הרמוניה של המאה העשרים",
    link: "ספר המאה העשרים",
    cover: [[34, -1], [34, 2], [34, 5], [34, 8], [84, 0], [84, 1], [97, 2], [97, 7], [140, 3], [186, -1], [186, 1], [186, 3], [186, 5], [186, 7]] as [number, number][],
    parts: TC_PARTS,
    units: TC_UNITS,
    source: "Twentieth-Century Harmony",
    edition: "",
    subject: "בהרמוניה של המאה העשרים",
  },
  bartok: {
    href: "#/bartok",
    unitHref: "#/bartok/",
    title: "השפה של ברטוק",
    link: "ספר ברטוק",
    cover: [[32, 4], [70, 3], [70, 5], [110, 1], [110, 7], [150, 3], [150, 5], [188, 4]] as [number, number][],
    parts: BB_PARTS,
    units: BB_UNITS,
    source: "Béla Bartók: An Analysis of His Music",
    edition: " (Ernő Lendvai)",
    subject: "בשפה ההרמונית של ברטוק",
  },
  jazz: {
    href: "#/jazz",
    unitHref: "#/jazz/",
    title: "ג'אז בפסנתר",
    link: "ספר הג'אז",
    cover: [[34, -1], [34, 5], [34, 8], [92, 2], [92, 5], [92, 7], [150, -2], [150, 4], [150, 7], [192, 3]] as [number, number][],
    parts: JZ_PARTS,
    units: JZ_UNITS,
    source: "The Jazz Piano Book",
    edition: " (Mark Levine) ובשיטה של בארי האריס",
    subject: "בהרמוניה של הג'אז",
  },
  rhythm: {
    href: "#/rhythm",
    unitHref: "#/rhythm/",
    title: "מקצב ומשקל",
    link: "ספר הקצב",
    cover: [[24, 4], [58, 4], [93, 4], [138, 4], [161, 4]] as [number, number][],
    parts: RH_PARTS,
    units: RH_UNITS,
    source: "A Rhythmic Vocabulary",
    edition: " (Dworsky, Sansby), וגם ב־Hearing Rhythm and Meter (Matthew Santa) וב־Polyrhythms (Peter Magadini)",
    subject: "של מקצב ומשקל",
  },
  structure: {
    href: "#/structure",
    unitHref: "#/structure/",
    title: "שמיעה מבנית",
    link: "ספר השמיעה המבנית",
    cover: [[36, 6], [110, 5], [184, 4]] as [number, number][],
    parts: ST_PARTS,
    units: ST_UNITS,
    source: "Structural Hearing",
    edition: " (Felix Salzer)",
    subject: "של שמיעה מבנית",
  },
};
type Book = (typeof BOOKS)[keyof typeof BOOKS];

function Card({ href, mark, title, blurb, badge }: { href?: string; mark: ReactNode; title: string; blurb: string; badge?: string }) {
  const body = (
    <>
      <div className="u-num">{mark}</div>
      <h3><FigText text={title} /></h3>
      <p><FigText text={blurb} /></p>
      {badge && <span className="badge">{badge}</span>}
    </>
  );
  return href ? (
    <a className={"unit-card ready"} href={href}>{body}</a>
  ) : (
    <div className={"unit-card soon"} aria-disabled>{body}</div>
  );
}

/** Note heads on a staff: the only picture on a cover. [x, y] in staff steps. */
function CoverNotes({ notes }: { notes: [number, number][] }) {
  return (
    <svg className="cover-notes" viewBox="0 0 220 84" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1="0" x2="220" y1={18 + i * 12} y2={18 + i * 12} />
      ))}
      {notes.map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={66 - y * 6} rx="7.6" ry="5.4" transform={`rotate(-18 ${x} ${66 - y * 6})`} />
      ))}
    </svg>
  );
}

function Home() {
  return (
    <div className="home hub">
      <h1>מעבדת הרמוניה</h1>
      <h2>ספרים</h2>
      <div className="covers">
        {Object.entries(BOOKS).map(([id, b]) => (
          <a key={id} className={`cover cover-${id}`} href={b.href}>
            <CoverNotes notes={b.cover} />
            <span className="cover-title">{b.title}</span>
          </a>
        ))}
      </div>
      <h2>כלים</h2>
      <div className="covers">
        {TOOLS.filter((t) => t.ready).map((t) => (
          <a key={t.id} className="hub-tool" href={`#/tool/${t.id}`}>
            <span>{t.title}</span>
            <span aria-hidden>←</span>
          </a>
        ))}
      </div>
    </div>
  );
}

/** The learning map of one book. */
function BookPage({ book }: { book: Book }) {
  return (
    <div className="home">
      <h1>{book.title}</h1>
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
                badge={u.ready ? undefined : "בקרוב"}
              />
            ))}
          </div>
        </section>
      ))}
      <div className="disclaimer">
        התוכן כאן הוא עיבוד פדגוגי מקורי בעברית של מושגי היסוד {book.subject}, בהשראת סדר ההוראה בספר{" "}
        <span dir="ltr">{book.source}</span>
        {book.edition}. לשון הספר אינה מתורגמת ואינה משוכפלת; הדוגמאות המוזיקליות הן יצירות בנחלת הכלל,
        משורטטות ומנוגנות מחדש, או קטעים מקוריים שנכתבו לשיעור. צליל הפסנתר הוא עיבוד של{" "}
        <span dir="ltr"><a href="https://freepats.zenvoid.org/Piano/acoustic-grand-piano.html">Salamander Grand Piano</a>, Alexander Holm, <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a></span>.
      </div>
    </div>
  );
}

export default function App() {
  const route = useHashRoute();
  const { theme, cycle } = useTheme();
  const unitMatch = route.match(/^#\/(unit|counterpoint|twentieth|bartok|jazz|rhythm|structure)\/(\d+)(\/workbook)?/);
  const book: Book | undefined = /^#\/(unit|harmony)\b/.test(route)
    ? BOOKS.harmony
    : /^#\/counterpoint\b/.test(route)
      ? BOOKS.counterpoint
      : /^#\/twentieth\b/.test(route)
        ? BOOKS.twentieth
        : /^#\/bartok\b/.test(route)
          ? BOOKS.bartok
          : /^#\/jazz\b/.test(route)
            ? BOOKS.jazz
            : /^#\/rhythm\b/.test(route)
              ? BOOKS.rhythm
              : /^#\/structure\b/.test(route)
                ? BOOKS.structure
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
        {(book || tool) && (
          <a className="brand" href="#/">
            מעבדת הרמוניה<small>Harmony Lab</small>
          </a>
        )}
        {unit && book && (
          <a className="book-link" href={book.href}>
            {book.link}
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
    </div>
  );
}
