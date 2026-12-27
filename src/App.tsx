import { ReactNode, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { keyOfUnit, unitHref } from "./books";
import { Crash } from "./components/Crash";
import { BackIcon, MoonIcon, SearchIcon, SunIcon } from "./components/icons";
import { FigText } from "./components/text";
import { BookPage } from "./home/BookPage";
import { After } from "./home/After";
import { Home } from "./home/Home";
import { EN, turnLang } from "./lang";
import { logUnit, setLast } from "./progress";
import { APP, Place, placeOf, titleOf } from "./route";
import { WhereContext } from "./where";

function useHash(): string {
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
  return { theme, turn: () => setTheme((t) => (t === "dark" ? "light" : "dark")) };
}

/* ---------------- arriving at a page ---------------- */

/** where every page of this visit was scrolled to, for the way back */
const scrolls = new Map<string, number>();
let back = false;
window.history.scrollRestoration = "manual";
window.addEventListener("popstate", () => { back = scrolls.has(window.location.hash); });
document.addEventListener("click", () => { back = false; }, true);

/** Stands beside the page inside Suspense, so it wakes when the page is really there:
 *  the reader comes to the top, to the section that was asked for, or back to where they were. */
function Arrived({ hash, first, sec }: { hash: string; first: boolean; sec: string | null }) {
  useEffect(() => {
    const old = back ? scrolls.get(hash) : undefined;
    back = false;
    const go = () => {
      const target = old === undefined && sec ? document.getElementById(sec) : null;
      if (target) target.scrollIntoView({ block: "start", behavior: "instant" });
      else window.scrollTo({ top: old ?? 0, behavior: "instant" });
    };
    go();
    // the music is drawn a moment after the words and moves them: hold the place until it stands, or until the reader moves
    const grows = new ResizeObserver(go);
    const free = () => grows.disconnect();
    if (old !== undefined || sec) grows.observe(document.body);
    const hands = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    hands.forEach((h) => window.addEventListener(h, free, { passive: true, once: true }));
    const settled = setTimeout(free, 2500);
    // a screen reader and the Tab key go on from the head of the new page
    if (!first) {
      const h1 = document.querySelector<HTMLElement>("h1");
      h1?.setAttribute("tabindex", "-1");
      h1?.focus({ preventScroll: true });
    }
    const keep = () => scrolls.set(hash, window.scrollY);
    window.addEventListener("scroll", keep, { passive: true });
    return () => {
      free();
      clearTimeout(settled);
      hands.forEach((h) => window.removeEventListener(h, free));
      window.removeEventListener("scroll", keep);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash]);
  return null;
}

/* ---------------- the sections of a lesson ---------------- */

type Sec = { id: string; title: string };
/** The sections on the page, and the one being read. */
function useSections(): { items: Sec[]; active: string } {
  const [items, setItems] = useState<Sec[]>([]);
  const [active, setActive] = useState("");
  useEffect(() => {
    let io: IntersectionObserver | null = null;
    let sig = "";
    const scan = () => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>("section.lesson-section"));
      const next = sections.map((s) => s.id).join(",");
      if (next === sig) return;
      sig = next;
      setItems(sections.map((s) => ({ id: s.id, title: s.dataset.toc ?? s.id })));
      io?.disconnect();
      io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-20% 0px -70% 0px" });
      sections.forEach((s) => io!.observe(s));
    };
    scan();
    // a lesson arrives late: look again whenever the page changes
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io?.disconnect();
    };
  }, []);
  return { items, active };
}

function Toc({ items, active }: { items: Sec[]; active: string }) {
  return (
    <nav className="toc" aria-label="תוכן היחידה">
      <div className="toc-title">בתוך היחידה</div>
      {items.map((it) => (
        <a
          key={it.id}
          href={`${window.location.hash.split("?")[0]}?s=${it.id}`}
          onClick={(e) => {
            e.preventDefault();
            document.getElementById(it.id)?.scrollIntoView({ behavior: "smooth" });
          }}
          className={active === it.id ? "active" : ""}
          aria-current={active === it.id ? "true" : undefined}
        >
          <FigText text={it.title} />
        </a>
      ))}
    </nav>
  );
}

function LessonPage({ place, children }: { place: Extract<Place, { at: "unit" }>; children: ReactNode }) {
  const { items, active } = useSections();
  const key = keyOfUnit(place.book, place.unit);
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    const sec = items.findIndex((s) => s.id === active);
    setLast({ href: unitHref(place.book, place.unit), key, workbook: false, ...(sec > 0 && { sec: active, secTitle: items[sec].title }) });
  }, [key, active, items, place]);
  // the lesson was read when its last lines come into view
  useEffect(() => {
    const end = main.current?.querySelector(".next-unit");
    if (!end) return;
    const io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && logUnit(key, { read: 1 }));
    io.observe(end);
    return () => io.disconnect();
  }, [key, items]);
  return (
    <div className="lesson-wrap">
      <Toc items={items} active={active} />
      <main id="main" ref={main}>{children}{items.length > 0 && <After of={key} lesson />}</main>
    </div>
  );
}

/* ---------------- the page itself ---------------- */

const Wait = ({ text }: { text: string }) => <p className="wait" role="status">{text}</p>;

function Page({ place, arrived }: { place: Place; arrived: ReactNode }) {
  switch (place.at) {
    case "home":
      return <main id="main"><Home />{arrived}</main>;
    case "book":
      return <main id="main"><BookPage book={place.book} />{arrived}</main>;
    case "tool": {
      const Tool = place.tool.component!;
      return <main id="main" className="workbook-wrap"><Suspense fallback={<Wait text="טוען את הכלי…" />}><Tool /><After of={`tool:${place.tool.id}`} />{arrived}</Suspense></main>;
    }
    case "page": {
      const Its = place.page.component;
      return <main id="main" className="workbook-wrap"><Suspense fallback={<Wait text="טוען…" />}><Its />{arrived}</Suspense></main>;
    }
    case "unit": {
      if (place.workbook) {
        const Book = place.unit.workbook!;
        return <main id="main" className="workbook-wrap"><Suspense fallback={<Wait text="טוען את ספר העבודה…" />}><Book />{arrived}</Suspense></main>;
      }
      const Lesson = place.unit.component!;
      return <LessonPage place={place}><Suspense fallback={<Wait text="טוען את היחידה…" />}><Lesson />{arrived}</Suspense></LessonPage>;
    }
    case "nowhere":
      return (
        <main id="main" className="lost">
          <h1>אין כאן דף</h1>
          <p>הכתובת לא מובילה לשום יחידה או כלי. אולי נפלה בה טעות.</p>
          <p className="lost-ways">
            {place.book && <a className="play-btn" href={place.book.href}>{place.book.link}</a>}
            <a className={"play-btn" + (place.book ? " ghost" : "")} href="#/">לדף הבית</a>
          </p>
          {arrived}
        </main>
      );
  }
}

export default function App() {
  const hash = useHash();
  const { theme, turn } = useTheme();
  const place = useMemo(() => placeOf(hash), [hash]);
  const path = hash.split("?")[0];
  const first = useRef(true);
  const isFirst = first.current;
  const unitKey = place.at === "unit" ? keyOfUnit(place.book, place.unit) : null;

  useLayoutEffect(() => { document.title = titleOf(place); }, [place]);
  useEffect(() => { first.current = false; }, []);
  useEffect(() => {
    if (place.at !== "unit") return;
    logUnit(unitKey!);
    if (place.workbook) setLast({ href: `${unitHref(place.book, place.unit)}/workbook`, key: unitKey!, workbook: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);

  const where = useMemo(() => (place.at === "unit" ? { key: unitKey!, href: unitHref(place.book, place.unit), q: place.q } : null), [place, unitKey]);
  const up = place.at === "unit" ? place.book : null;
  return (
    <div className="shell">
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); const m = document.getElementById("main"); m?.setAttribute("tabindex", "-1"); m?.focus(); }}>
        דילוג לתוכן
      </a>
      <header className={"topbar" + (place.at === "home" ? " bare" : "")}>
        {place.at !== "home" && <a className="brand" href="#/">{APP}</a>}
        {up && <a className="book-link" href={up.href}><BackIcon /><span>{up.link}</span></a>}
        <span className="spacer" />
        <a className="icon-btn" href="#/words" aria-label="חיפוש ומילון" title="חיפוש ומילון"><SearchIcon /></a>
        <button className="icon-btn lang" onClick={turnLang} lang={EN ? "he" : "en"} title={EN ? "\u05e2\u05d1\u05e8\u05d9\u05ea" : "English"} aria-label={EN ? "\u05e2\u05d1\u05e8\u05d9\u05ea" : "English"}>{EN ? "\u05e2\u05d1" : "EN"}</button>
        <button className="icon-btn" onClick={turn} title={theme === "dark" ? "מצב בהיר" : "מצב כהה"} aria-label={theme === "dark" ? "מעבר למצב בהיר" : "מעבר למצב כהה"}>
          {theme === "dark" ? <SunIcon /> : <MoonIcon />}
        </button>
      </header>
      <Crash at={hash}>
        <WhereContext.Provider value={where}>
          <Page key={path} place={place} arrived={<Arrived key={hash} hash={hash} first={isFirst} sec={place.q.get("s")} />} />
        </WhereContext.Provider>
      </Crash>
    </div>
  );
}
