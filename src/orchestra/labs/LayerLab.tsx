import "../../tools/orchestrate/orchestrate.css";
import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Rich } from "../../workbook/Rich";
import { moveOctave } from "../engine/arrange";
import { standsOut } from "../engine/balance";
import { OrchScore, Part, hitsOf } from "../engine/score";
import { ScoreView } from "../ScoreView";
import { ODE, ODE_HE } from "../tunes";

const cut = (l: string) => l.split("|").slice(0, 4).join("|");
const S = cut(ODE.s), A = cut(ODE.a), T = cut(ODE.t), B = cut(ODE.b);
/** inner voices as repeated eighths */
const pulse = (line: string) => `e ${line.split("|").map((b) => { let d = 1; return b.trim().split(/\s+/).flatMap((t) => (t === "q" ? ((d = 1), []) : t === "h" ? ((d = 2), []) : t === "q." ? ((d = 1.5), []) : t === "e" ? ((d = 0.5), []) : Array.from({ length: d * 2 }, () => t))).join(" "); }).join(" | ")}`;

type Choice = { he: string; parts: Part[]; from: "s" | "m" | "b" };
const FRONT: Choice[] = [
  { he: "כינורות", from: "s", parts: [{ inst: "vn", name: "כינורות I", s: `f ${S}` }] },
  { he: "חליל ואבוב", from: "s", parts: [{ inst: "fl", s: `f ${S}` }, { inst: "ob", s: `f ${S}` }] },
  { he: "קרנות", from: "s", parts: [{ inst: "hn", name: "קרנות", players: 4, s: `f ${moveOctave(S, -1)}` }] },
  { he: "צ׳לו", from: "s", parts: [{ inst: "vc", name: "צ׳לו", s: `f ${moveOctave(S, -1)}` }] },
];
const MIDDLE: Choice[] = [
  { he: "קלרינטים ובסונים", from: "m", parts: [{ inst: "cl", s: `mp ${A}` }, { inst: "bn", s: `mp ${T}` }] },
  { he: "קרנות מוחזקות", from: "m", parts: [{ inst: "hn", name: "קרן II", s: `mp ${moveOctave(A, -1)}` }, { inst: "hn", name: "קרן III", s: `mp ${T}` }] },
  { he: "כלי קשת בשמיניות", from: "m", parts: [{ inst: "vn", name: "כינורות II", s: `p ${pulse(A)}` }, { inst: "va", s: `p ${pulse(T)}` }] },
];
const BACK: Choice[] = [
  { he: "בס בפיציקטו", from: "b", parts: [{ inst: "vc", name: "צ׳לו (בס)", s: `[pizz] mf ${B}` }, { inst: "cb", s: `[pizz] mf ${moveOctave(B, -1)}` }] },
  { he: "בס מוחזק", from: "b", parts: [{ inst: "cb", s: `mf ${moveOctave(B, -1)}` }, { inst: "tba", s: `p ${moveOctave(B, -1)}` }] },
  { he: "נבל ובס", from: "b", parts: [{ inst: "hp", s: `mf ${B}` }, { inst: "cb", s: `[pizz] mf ${moveOctave(B, -1)}` }] },
];

/** Three layers, and a colour chosen for each. The lab says whether the melody comes through. */
export function LayerLab() {
  const [f, setF] = useState(0);
  const [m, setM] = useState(0);
  const [b, setB] = useState(0);
  const score = useMemo((): OrchScore => {
    const parts = [...FRONT[f].parts, ...MIDDLE[m].parts, ...BACK[b].parts].map((p, k) => ({ ...p, from: k < FRONT[f].parts.length ? "s" : "x" }));
    return { meter: [4, 4], bpm: 88, sig: 2, parts };
  }, [f, m, b]);
  const heard = useMemo(() => {
    const hits = hitsOf(score);
    const times = [...new Set(hits.map((h) => h.time))];
    const all = times.map((t) => {
      const now = hits.filter((h) => h.time <= t + 1e-6 && h.time + h.dur > t + 1e-6);
      const mel = now.filter((h) => score.parts[h.part].from === "s").flatMap((h) => h.midi.map((x) => ({ inst: h.inst, midi: x, dyn: h.dyn, players: h.players })));
      const rest = now.filter((h) => score.parts[h.part].from !== "s").flatMap((h) => h.midi.map((x) => ({ inst: h.inst, midi: x, dyn: h.dyn })));
      return mel.length ? standsOut(mel, rest) : 0;
    });
    return all.reduce((a, x) => a + x, 0) / Math.max(1, all.length);
  }, [score]);
  const row = (label: string, list: Choice[], at: number, set: (k: number) => void) => (
    <div className="ow-row"><span className="ow-label">{label}</span>
      <div className="or-chips">{list.map((c, k) => <button key={k} className={"or-chip" + (k === at ? " on" : "")} onClick={() => set(k)}>{c.he}</button>)}</div>
    </div>
  );
  return (
    <Widget title="שלוש שכבות, שלושה צבעים" legend={<span className={`ow-meter ${heard > 3 ? "ok" : heard > -2 ? "warn" : "bad"}`}>המנגינה: {heard > 3 ? "ברורה" : heard > -2 ? "בקושי" : "נבלעת"}</span>}>
      {row("קדמה", FRONT, f, setF)}
      {row("אמצע", MIDDLE, m, setM)}
      {row("רקע", BACK, b, setB)}
      <ScoreView key={`${f}-${m}-${b}`} score={score} caption={ODE_HE} />
      <p className="cp-note"><Rich text="בחרו צבע לכל שכבה, והקשיבו. *המד* למעלה אומר אם המנגינה עוברת. נסו למשל את הצ׳לו בקדמה עם קרנות באמצע: שניהם באותו אזור, ובאותה עוצמה בערך." /></p>
    </Widget>
  );
}
