import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { SearchIcon } from "../components/icons";
import { FigText } from "../components/text";
import { EN } from "../lang";
import { GLOSSARY, Hit, Word, letterForm, search } from "../search";

const Entry = ({ w }: { w: Word }) => (
  <li className="word">
    <b><FigText text={w.he} /></b>{!EN && <> <span className="word-en" dir="ltr">{w.en}</span></>}
    <p><FigText text={w.def} /></p>
    <span className="word-at">
      {w.at.map((p) => <a key={p.key} href={p.href}>{p.of}</a>)}
    </span>
  </li>
);
const Hits = ({ title, hits }: { title: string; hits: Hit[] }) =>
  hits.length ? (
    <section>
      <h2>{title}</h2>
      <ul className="review-list">
        {hits.map((h) => (
          <li key={h.href}><a href={h.href}><b><FigText text={h.title} /></b><span>{h.of}</span></a></li>
        ))}
      </ul>
    </section>
  ) : null;

/** Everything that can be looked for, and all the words in the order of the letters. */
export function Words() {
  const [q, setQ] = useState(() => new URLSearchParams(window.location.hash.split("?")[1]).get("q") ?? "");
  const box = useRef<HTMLInputElement>(null);
  const asked = useDeferredValue(q);
  const found = useMemo(() => search(asked), [asked]);
  const letters = useMemo(() => {
    const by = new Map<string, Word[]>();
    GLOSSARY.forEach((w) => {
      const c = letterForm(w.he)[0].toUpperCase();
      const l = (EN ? /[A-Z]/ : /[א-ת]/).test(c) ? c : EN ? "#" : "A–Z";
      by.set(l, [...(by.get(l) ?? []), w]);
    });
    return [...by];
  }, []);
  // a keyboard is at hand on a wide screen; on a phone it would cover the page
  useEffect(() => { if (window.matchMedia("(pointer: fine)").matches) box.current?.focus({ preventScroll: true }); }, []);
  // the way back from a unit leads to what was looked for
  useEffect(() => { window.history.replaceState(null, "", `#/words${asked.trim() ? `?q=${encodeURIComponent(asked.trim())}` : ""}`); }, [asked]);
  const none = found && !found.words.length && !found.units.length && !found.sections.length && !found.tools.length;
  return (
    <div className="page words">
      <h1>חיפוש ומילון</h1>
      <label className="find">
        <SearchIcon />
        <input ref={box} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="מושג, נושא או כלי" aria-label="חיפוש" autoComplete="off" enterKeyHint="search" />
      </label>
      {found ? (
        <div aria-live="polite">
          {none && <p className="review-none">לא נמצא כלום. נסו מילה אחת, בעברית או באנגלית.</p>}
          {found.words.length > 0 && <section><h2>מושגים</h2><ul className="word-list">{found.words.map((w) => <Entry key={w.en + w.he} w={w} />)}</ul></section>}
          <Hits title="כלים" hits={found.tools} />
          <Hits title="יחידות" hits={found.units} />
          <Hits title="בתוך היחידות" hits={found.sections} />
        </div>
      ) : (
        <>
          <nav className="letters" aria-label="אותיות">
            {letters.map(([l]) => <button key={l} onClick={() => document.getElementById(`l-${l}`)?.scrollIntoView({ behavior: "smooth", block: "start" })}>{l}</button>)}
          </nav>
          {letters.map(([l, ws]) => (
            <section key={l} id={`l-${l}`} className="letter">
              <h2>{l}</h2>
              <ul className="word-list">{ws.map((w) => <Entry key={w.en + w.he} w={w} />)}</ul>
            </section>
          ))}
        </>
      )}
    </div>
  );
}
