import { useMemo, useState } from "react";
import { PlayIcon, StopIcon } from "../../components/icons";
import { Rich } from "../../workbook/Rich";
import { ItemProps, Options, useChoice } from "../../workbook/writing";
import { midiOf } from "../../workbook/pitch";
import { note } from "../../workbook/notes";
import { inst } from "../engine/instruments";
import { hitsOf } from "../engine/score";
import type { Hit } from "../engine/score";
import { tap, useOrchestra } from "../engine/sound";
import { ScoreView } from "../ScoreView";
import { AssignItem, HearItem, ReachItem, TransposeItem, checkAssign, reachAnswer, transposeAnswer, transposeOk } from "./tasks";

const Well = ({ why }: { why?: string }) => (
  <>
    <span className="wb-ok">נכון, כל הכבוד!</span> {why && <Rich text={why} />}
  </>
);
const Prompt = ({ text, solved }: { text: string; solved: boolean }) => (
  <p className="wb-task">
    <Rich text={text} />
    {solved && <span className="wb-solvedmark"> ✓ נפתר</span>}
  </p>
);
const pretty = (t: string) => t.replace("##", "𝄪").replace("#", "♯").replace(/^([A-G])bb/, "$1𝄫").replace(/^([A-G])b/, "$1♭");

/* ---------------- heard ---------------- */
export function HearTask({ item, solved, markSolved }: ItemProps & { item: HearItem }) {
  const choice = useChoice(item.answer, markSolved);
  const player = useOrchestra();
  const hits = useMemo(() => hitsOf(item.score), [item]);
  return (
    <div>
      <Prompt text={item.prompt} solved={solved} />
      {item.shown || choice.state === "ok" ? (
        <ScoreView score={item.score} />
      ) : (
        <button className={`play-btn${player.playing ? " playing" : ""}`} onClick={() => (player.playing ? player.stop() : void player.play(hits, item.score.bpm ?? 80))}>
          {player.playing ? <StopIcon /> : <PlayIcon />}
          {player.playing ? "עצרו" : "השמיעו"}
        </button>
      )}
      <Options options={item.options} picked={choice.picked} state={choice.state} onPick={choice.onPick} />
      <div className="wb-feedback" aria-live="polite">{choice.state === "ok" ? <Well why={item.why} /> : choice.state === "bad" && <span className="wb-bad">עוד לא. השמיעו שוב, והקשיבו לצבע ולא רק לגובה.</span>}</div>
    </div>
  );
}

/* ---------------- range ---------------- */
export function ReachTask({ item, solved, markSolved }: ItemProps & { item: ReachItem }) {
  const notes = item.notes.split(/\s+/);
  const answer = useMemo(() => reachAnswer(item), [item]);
  const [picked, setPicked] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const extra = picked.filter((k) => !answer.includes(k)).length;
  const short = answer.filter((k) => !picked.includes(k)).length;
  const ok = checked && !extra && !short;
  return (
    <div>
      <Prompt text={item.prompt} solved={solved} />
      <div className="or-chips" dir="ltr">
        {notes.map((t, k) => (
          <button key={k} className={"or-chip" + (picked.includes(k) ? (checked ? (answer.includes(k) ? " ok" : " bad") : " on") : checked && answer.includes(k) && !ok ? " miss" : "")}
            onClick={() => { void tap(item.inst, midiOf(note(t)), { secs: 0.8 }); setPicked((l) => (l.includes(k) ? l.filter((x) => x !== k) : [...l, k])); setChecked(false); }}>
            {pretty(t)}
          </button>
        ))}
      </div>
      <div className="wb-actions">
        <button className="play-btn" onClick={() => { setChecked(true); if (!picked.filter((k) => !answer.includes(k)).length && !answer.filter((k) => !picked.includes(k)).length) markSolved(); }}>בדיקה</button>
      </div>
      <div className="wb-feedback" aria-live="polite">
        {ok ? <Well why={item.why} /> : checked && <span className="wb-bad">{extra ? `${extra} מהצלילים שסימנתם ה${inst(item.inst).he} כן מנגן. ` : ""}{short ? `חסרים עוד ${short}.` : ""}</span>}
      </div>
    </div>
  );
}

/* ---------------- written and sounding ---------------- */
export function TransposeTask({ item, solved, markSolved }: ItemProps & { item: TransposeItem }) {
  const answer = item.options.findIndex((o) => transposeOk(item, o));
  const choice = useChoice(answer, markSolved);
  return (
    <div>
      <Prompt text={item.prompt} solved={solved} />
      <Options options={item.options.map(pretty)} picked={choice.picked} state={choice.state} onPick={(k) => { choice.onPick(k); void tap(item.inst, midiOf(note(item.ask === "sounding" ? item.options[k] : item.given)), { secs: 0.8 }); }} />
      <div className="wb-feedback" aria-live="polite">{choice.state === "ok" ? <Well why={item.why || `כתוב ${pretty(item.ask === "written" ? transposeAnswer(item) : item.given)}, נשמע ${pretty(item.ask === "written" ? item.given : transposeAnswer(item))}.`} /> : choice.state === "bad" && <span className="wb-bad">עוד לא. בדקו לאיזה כיוון: כלי ב־B♭ נשמע נמוך ממה שכתוב, ולכן כותבים לו גבוה.</span>}</div>
    </div>
  );
}

/* ---------------- placing a chord ---------------- */
export function AssignTask({ item, solved, markSolved }: ItemProps & { item: AssignItem }) {
  const tones = item.chord.split(/\s+/);
  const [picks, setPicks] = useState<(string | null)[]>(() => item.insts.map(() => null));
  const [checked, setChecked] = useState(false);
  const [shown, setShown] = useState(false);
  const player = useOrchestra();
  const remarks = useMemo(() => checkAssign(item, picks), [item, picks]);
  const ok = remarks.every((r) => r.ok);
  const now = shown ? item.model : picks;
  const hits: Hit[] = item.insts.flatMap((id, k) => (now[k] ? [{ part: k, inst: id, midi: [midiOf(note(now[k]!))], time: 0, dur: 3, dyn: 4, art: "arco" as const, start: 0 }] : []));
  return (
    <div>
      <Prompt text={item.prompt} solved={solved} />
      <div className="or-assign">
        {item.insts.map((id, k) => (
          <div key={k} className="or-assign-row">
            <b>{inst(id).he}</b>
            <div className="or-chips" dir="ltr">
              {tones.map((t) => (
                <button key={t} className={"or-chip" + (now[k] === t ? " on" : "")} disabled={shown}
                  onClick={() => { setPicks((p) => p.map((x, j) => (j === k ? (x === t ? null : t) : x))); setChecked(false); void tap(id, midiOf(note(t)), { secs: 0.7 }); }}>
                  {pretty(t)}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="wb-actions">
        <button className="play-btn" disabled={picks.some((p) => !p)} onClick={() => { setChecked(true); if (ok) markSolved(); }}>בדיקה</button>
        <button className={`play-btn ghost${player.playing ? " playing" : ""}`} disabled={!hits.length} onClick={() => (player.playing ? player.stop() : void player.play(hits, 60))}>{player.playing ? "עצרו" : "השמיעו"}</button>
        {checked && !ok && <button className="play-btn ghost" onClick={() => setShown((x) => !x)}>{shown ? "חזרה לשלי" : "פתרון אפשרי"}</button>}
      </div>
      <div className="wb-feedback" aria-live="polite">
        {checked && (ok ? <Well why={item.why} /> : <ul className="or-remarks">{remarks.map((r, k) => <li key={k} className={r.ok ? "ok" : "bad"}>{r.says}</li>)}</ul>)}
      </div>
    </div>
  );
}
