import { Component, ReactNode } from "react";

type Broken = false | "net" | "page";
type State = { broken: Broken; at: string };

/** The page itself did not arrive: every browser says it in its own words. */
const notHere = (e: unknown) => !navigator.onLine || /dynamically imported module|importing a module script|unable to preload/i.test(String((e as Error)?.message ?? e));

/** When a page breaks, the rest of the app stays, and there is a way out. */
export class Crash extends Component<{ /** a new address gives the page another chance */ at: string; children: ReactNode }, State> {
  state: State = { broken: false, at: this.props.at };
  static getDerivedStateFromError = (e: unknown): Partial<State> => ({ broken: notHere(e) ? "net" : "page" });
  static getDerivedStateFromProps = (p: { at: string }, s: State): State | null => (p.at === s.at ? null : { broken: false, at: p.at });
  /** a page that only waited for the network opens when it is back */
  back = () => { if (this.state.broken === "net") window.location.reload(); };
  componentDidMount() { window.addEventListener("online", this.back); }
  componentWillUnmount() { window.removeEventListener("online", this.back); }
  render() {
    const { broken } = this.state;
    if (!broken) return this.props.children;
    return (
      <main className="lost" id="main">
        <h1>{broken === "net" ? "הדף הזה עוד לא במכשיר" : "משהו השתבש בדף הזה"}</h1>
        <p>
          {broken === "net"
            ? "אין כרגע רשת, והדף לא נפתח כאן קודם. דפים שכבר פתחתם ממשיכים לעבוד, והדף הזה ייפתח כשהרשת תחזור."
            : "ההתקדמות שלכם שמורה. נסו לטעון שוב, ואם זה חוזר, חזרו לדף הבית והמשיכו ממקום אחר."}
        </p>
        <p className="lost-ways">
          <button className="play-btn" onClick={() => window.location.reload()}>טעינה מחדש</button>
          <a className="play-btn ghost" href="#/">לדף הבית</a>
        </p>
      </main>
    );
  }
}
