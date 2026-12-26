import { Component, ReactNode } from "react";

/** When a page breaks, the rest of the app stays, and there is a way out. */
export class Crash extends Component<{ /** a new address gives the page another chance */ at: string; children: ReactNode }, { broken: boolean; at: string }> {
  state = { broken: false, at: this.props.at };
  static getDerivedStateFromError = () => ({ broken: true });
  static getDerivedStateFromProps = (p: { at: string }, s: { broken: boolean; at: string }) => (p.at === s.at ? null : { broken: false, at: p.at });
  render() {
    if (!this.state.broken) return this.props.children;
    return (
      <main className="lost" id="main">
        <h1>משהו השתבש בדף הזה</h1>
        <p>ההתקדמות שלכם שמורה. נסו לטעון שוב, ואם זה חוזר, חזרו לדף הבית והמשיכו ממקום אחר.</p>
        <p className="lost-ways">
          <button className="play-btn" onClick={() => window.location.reload()}>טעינה מחדש</button>
          <a className="play-btn ghost" href="#/">לדף הבית</a>
        </p>
      </main>
    );
  }
}
