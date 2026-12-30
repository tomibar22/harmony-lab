import "./orchestra.css";
import { useMemo, useState } from "react";
import { Widget } from "../components/ui";
import { Rich } from "../workbook/Rich";
import { ACC_GLYPH, LETTER_HE } from "../workbook/pitch";
import { Art, Instrument, inst, partName } from "./engine/instruments";
import { tap, useOrchestra } from "./engine/sound";
import type { Hit } from "./engine/score";

const NAMES = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"];
export const midiName = (m: number) => `${NAMES[m % 12]}${Math.floor(m / 12) - 1}`.replace("#", "♯").replace(/([A-G])b/, "$1♭");
const BLACK = new Set([1, 3, 6, 8, 10]);

export const ART_HE: Record<Art, string> = {
  arco: "בקשת", pizz: "פיציקטו", trem: "טרמולו", pont: "סול פונטיצ׳לו", tasto: "סול טסטו", sord: "עם סורדינה",
  legno: "קול לנייו", harm: "צליל עילי", spicc: "ספיקטו", flz: "פלטרצונגה", mute: "עם עמעמת", stopped: "סתום", open: "פתוח",
};

/** A few notes that show a register: up and back, in its middle. */
function phrase(id: string, from: number, to: number, art: Art = "arco", solo = false): Hit[] {
  const mid = Math.round((from + to) / 2);
  const steps = [0, 2, 4, 5, 7, 5, 4, 2, 0].map((s) => Math.min(to, mid - 3 + s));
  return steps.map((m, k): Hit => ({ part: 0, inst: id, midi: [m], time: k * 0.5, dur: k === steps.length - 1 ? 1.5 : 0.5, dyn: 4, art, legato: art === "arco" && k < steps.length - 1, solo, start: k * 0.5 }));
}

/** An instrument on one card: its range on the keys, its registers, and what each sounds like. */
export function InstrumentCard({ id, solo = false, arts }: { id: string; solo?: boolean; /** ways of playing to try, when the unit is about them */ arts?: Art[] }) {
  const i: Instrument = inst(id);
  const player = useOrchestra();
  const [reg, setReg] = useState<number | null>(null);
  const lo = i.edge[0], hi = i.edge[1];
  const keys = useMemo(() => Array.from({ length: hi - lo + 1 }, (_, k) => lo + k).filter((m) => !BLACK.has(m % 12)), [lo, hi]);
  const W = Math.max(keys.length * 11, 220);
  const kw = W / keys.length;
  const regOf = (m: number) => i.registers.findIndex((r) => m >= r.from && m <= r.to);
  const xOf = (m: number) => keys.findIndex((k) => k >= m) * kw;
  const w = i.writes;
  const shown = (m: number) => (w ? `${midiName(m)} (כתוב ${midiName(m + w[1])})` : midiName(m));
  return (
    <Widget title={partName(i)} legend={<span className="or-legend"><i className="safe" />בטוח <i className="edge" />רק לנגנים מקצועיים</span>}>
      <div className="or-card" dir="ltr">
        <svg className="or-keys" viewBox={`0 0 ${W} 74`} role="img" aria-label={`המנעד של ${i.he}: ${midiName(lo)} עד ${midiName(hi)}`}>
          {keys.map((m, k) => {
            const r = regOf(m);
            const safe = m >= i.safe[0] && m <= i.safe[1];
            return (
              <rect key={m} x={k * kw + 0.5} y={14} width={kw - 1} height={58} rx={1.5}
                className={`or-key r${r % 5}${safe ? "" : " edge"}${reg === r ? " on" : ""}`}
                onClick={() => void tap(id, m, { solo, secs: 1 })} />
            );
          })}
          {i.registers.map((r, k) => (
            <rect key={k} x={xOf(r.from)} y={2} width={Math.max(6, xOf(r.to + 1 > hi ? hi : r.to + 1) - xOf(r.from) + (r.to >= hi ? kw : 0))} height={8} rx={3} className={`or-band r${k % 5}${reg === k ? " on" : ""}`} onClick={() => setReg(k)} />
          ))}
          {keys.map((m, k) => m % 12 === 0 && <text key={`t${m}`} x={k * kw + kw / 2} y={66} className="or-key-c">{`C${m / 12 - 1}`}</text>)}
        </svg>
      </div>
      <p className="or-span">
        <b>מנעד:</b> <span dir="ltr">{shown(i.safe[0])} – {shown(i.safe[1])}</span>
        {(i.edge[0] < i.safe[0] || i.edge[1] > i.safe[1]) && <> · <b>עם נגן מעולה עד</b> <span dir="ltr">{midiName(i.edge[1])}</span></>}
        {w && <> · <b>כתוב</b> {w[1] > 0 ? "גבוה" : "נמוך"} ב־{IV_HE[Math.abs(w[1])] ?? `${Math.abs(w[1])} חצאי טונים`} מהנשמע</>}
      </p>
      <div className="or-regs">
        {i.registers.map((r, k) => (
          <button key={k} className={`or-reg r${k % 5}${reg === k ? " on" : ""}`} onClick={() => { setReg(k); void player.play(phrase(id, Math.max(r.from, i.edge[0]), Math.min(r.to, i.edge[1]), "arco", solo), 92); }}>
            <b>{r.name}</b> <span dir="ltr">{midiName(r.from)}–{midiName(r.to)}</span>
            <span className="or-reg-says">{r.says}</span>
          </button>
        ))}
      </div>
      {arts && (
        <div className="or-arts">
          {arts.map((a) => (
            <button key={a} className="play-opt" onClick={() => void player.play(phrase(id, i.safe[0] + 7, i.safe[0] + 16, a, solo), 92)}>{ART_HE[a]}</button>
          ))}
        </div>
      )}
      {i.strings && <p className="or-span"><b>מיתרים פתוחים:</b> <span dir="ltr">{i.strings.map(midiName).join(" · ")}</span></p>}
      <p className="cp-note"><Rich text="הקישו על קליד כדי לשמוע צליל אחד, או על אזור כדי לשמוע משפט קצר בתוכו." /></p>
    </Widget>
  );
}

const IV_HE: Record<number, string> = { 2: "טון", 3: "טרצה קטנה", 5: "קוורטה", 7: "קווינטה", 9: "סקסטה גדולה", 12: "אוקטבה", 14: "נונה", 24: "שתי אוקטבות" };

/** A pitch in Hebrew: "סי♭". */
export const heName = (letter: number, alter: number) => `${LETTER_HE[letter]}${ACC_GLYPH[alter]}`;
