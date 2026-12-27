import { sentence } from "../lang";
import { ReactNode } from "react";
import { Deg, Fig, FigText } from "../components/ui";
import { displayLabel, parseLabel, pivotOf } from "../engine/chords";

/** A chord label in running text or on a button: numeral, stacked figures,
 *  alteration and applied target, always left to right. */
export function NumeralText({ n }: { n: string }): ReactNode {
  const pivot = pivotOf(n);
  if (pivot)
    return (
      <span className="rn" dir="ltr">
        <NumeralText n={pivot[0]} /> = <NumeralText n={pivot[1]} />
      </span>
    );
  const l = parseLabel(displayLabel(n));
  if (!l) return <span dir="ltr">{n}</span>;
  return (
    <span className="rn" dir="ltr">
      {l.acc}
      {l.roman}
      {l.quality === "⁺" ? "+" : l.quality}
      {l.figs.length === 2 ? <Fig n={l.figs.join("/")} /> : l.figs[0] && <sup className="rn-sup">{l.figs[0]}</sup>}
      {l.alt && <sup className="rn-sup">{l.alt}</sup>}
      {l.target && (
        <>
          /<NumeralText n={l.target} />
        </>
      )}
    </span>
  );
}

/** A progression as a left-to-right chain: "I V65 I". */
export function Chain({ rn }: { rn: string }) {
  return (
    <span className="rn-chain" dir="ltr">
      {rn.split(/\s+/).filter((t) => t !== "|").map((t, i) => (
        <span key={i}>
          {i > 0 && <span className="rn-dash">–</span>}
          <NumeralText n={t} />
        </span>
      ))}
    </span>
  );
}

const ONE =
  "(?:[♭♯]?(?:VII|III|IV|VI|II|I|V|vii|iii|iv|vi|ii|i|v)[°ø⁺]?(?:65|64|43|42|97|[5679])?(?:[♭♯][59]?)?" +
  "(?:/[♭♯]?(?:VII|III|IV|VI|II|I|V|vii|iii|iv|vi|ii|i|v))?|(?:Ger65|Fr43|It6|CT°7))";
/** numerals inside a Hebrew sentence, alone or strung together: "V7–I" */
const NUMERALS = new RegExp(`(?<![A-Za-z])(${ONE}(?:–${ONE})*)(?![A-Za-z0-9])`);

/** Hebrew text with its numerals set as numerals, so they never read backwards. */
function Plain({ text }: { text: string }) {
  return (
    <>
      {text.split(NUMERALS).map((p, i) =>
        i % 2 ? <Chain key={i} rn={p.replace(/–/g, " ")} /> : p ? <FigText key={i} text={p} /> : null
      )}
    </>
  );
}

/** Text of the workbooks. Three marks beside plain Hebrew:
 *  {3} a scale degree with its caret, [I V65 I] a chain of chords, *bold*. */
export function Rich({ text }: { text: string }) {
  const parts = sentence(text).split(/(\{[^}]+\}|\[[^\]]+\]|\*[^*]+\*)/);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("{")) {
          const degrees = p.slice(1, -1).split("-");
          return (
            <span key={i} dir="ltr" className="rn">
              {degrees.map((d, k) => (
                <span key={k}>
                  {k > 0 && "–"}
                  <Deg n={d} />
                </span>
              ))}
            </span>
          );
        }
        if (p.startsWith("[")) return <Chain key={i} rn={p.slice(1, -1)} />;
        if (p.startsWith("*")) return <b key={i}><Plain text={p.slice(1, -1)} /></b>;
        return p ? <Plain key={i} text={p} /> : null;
      })}
    </>
  );
}
