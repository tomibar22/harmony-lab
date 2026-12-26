import { PhonesIcon, PrintIcon } from "../components/icons";
import { FigText } from "../components/text";
import { near, searchFor, toHear } from "../more";

/** Paper is white: a dark page is drawn in ink for as long as it prints. */
function print() {
  const root = document.documentElement;
  const theme = root.getAttribute("data-theme");
  if (theme !== "dark") return window.print();
  root.setAttribute("data-theme", "light");
  setTimeout(() => { window.print(); root.setAttribute("data-theme", theme); }, 600);
}

/** The end of a lesson or of a tool: the same subject elsewhere in the lab, and music to hear it in. */
export function After({ of, lesson }: { of: string; lesson?: boolean }) {
  const links = near(of);
  const music = toHear(of);
  if (!lesson && !links.length) return null;
  return (
    <aside className="after" aria-label="עוד על הנושא">
      {music.length > 0 && (
        <section>
          <h2>להאזנה</h2>
          <ul>
            {music.map((x) => (
              <li key={x.find + x.hear}>
                <a href={searchFor(x)} target="_blank" rel="noreferrer" title="חיפוש ב־YouTube">
                  <PhonesIcon />
                  <span>
                    <b><bdi>{x.what}</bdi></b>
                    <span><FigText text={x.hear} /></span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
      {links.length > 0 && (
        <section>
          <h2>{lesson ? "קשור לזה" : "היחידות שמאחורי הכלי"}</h2>
          <ul>
            {links.map((s) => (
              <li key={s.key}>
                <a href={s.href}>
                  <span>
                    <b><FigText text={s.title} /></b>
                    <span>{s.of}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
      {lesson && <button className="wb-quiet after-print" onClick={print}><PrintIcon /> להדפסת היחידה</button>}
    </aside>
  );
}
