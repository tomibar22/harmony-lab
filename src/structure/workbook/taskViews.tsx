import { useMemo, useState } from "react";
import { CellTone } from "../../components/Passage";
import { playNote } from "../../engine/audio";
import { EarTask, LabelTask, QuizTask } from "../../twentieth/workbook/taskViews";
import { MusicView, bpmOf } from "../../twentieth/View";
import { usePlayer, PlayButton } from "../../components/ui";
import { ItemProps, Options, useChoice } from "../../workbook/writing";
import { midiOf } from "../../workbook/pitch";
import { Rich } from "../../workbook/Rich";
import { Grower } from "../GrowLab";
import { Graph } from "../Graph";
import { LayersView, tonesFor } from "../LayersView";
import { grown, missing, planted, Tune, wayTo } from "../engine/grow";
import { depthOf, layerSeq, notesOf, surfaceOf, tell } from "../engine/layers";
import { GrowItem, NameItem, PeelItem, ReadItem, SkelItem, asChoice, asLabel, noteAtCol, peelAnswer } from "./tasks";

const Well = ({ why }: { why?: string }) => (
  <>
    <span className="wb-ok">נכון, כל הכבוד!</span> {why && <Rich text={why} />}
  </>
);
const Prompt = ({ text, name, solved }: { text: string; name?: string; solved: boolean }) => (
  <p className="wb-task">
    {name && <span className="wb-key">{name}</span>} <Rich text={text} />
    {solved && <span className="wb-solvedmark"> ✓ נפתר</span>}
  </p>
);

/** Touch the notes that belong. A wrong one is told what it does. */
export function PeelTask({ item, solved, markSolved }: ItemProps & { item: PeelItem }) {
  const answer = useMemo(() => peelAnswer(item), [item]);
  const surface = useMemo(() => surfaceOf(item), [item]);
  const [picked, setPicked] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [fails, setFails] = useState(0);
  const [reveal, setReveal] = useState(false);
  const voice = item.voice ?? "s";
  const free = item.free ?? [];
  const notes = notesOf(item).filter((n) => n.voice === voice);
  const extra = picked.filter((n) => !answer.includes(n) && !free.includes(n));
  const short = answer.filter((n) => !picked.includes(n));
  const ok = checked && !extra.length && !short.length;
  const tones = tonesFor(item, (n): CellTone | null => {
    if (n.voice !== voice) return null;
    if (reveal) return answer.includes(n.n) ? "ok" : null;
    if (!picked.includes(n.n)) return null;
    return checked ? (extra.includes(n.n) ? "bad" : "ok") : "active";
  });
  const toggle = (col: number) => {
    const n = noteAtCol(item, col);
    if (n === null) return;
    void playNote(midiOf(notes[n].p));
    setPicked((l) => (l.includes(n) ? l.filter((x) => x !== n) : [...l, n]));
    setChecked(false);
    setReveal(false);
  };
  const deep = "deep" in item.find ? item.find.deep : depthOf(item);
  return (
    <div>
      <Prompt text={item.prompt} name={item.key} solved={solved} />
      <MusicView music={surface} tones={tones} onTap={toggle} />
      <div className="wb-actions">
        <button className="play-btn" disabled={!picked.length} onClick={() => { setChecked(true); if (!extra.length && !short.length) markSolved(); else setFails((f) => f + 1); }}>בדיקה</button>
        {fails >= 2 && !ok && <button className="play-btn ghost" onClick={() => setReveal((x) => !x)}>{reveal ? "הסתרת הפתרון" : "הצגת הפתרון"}</button>}
      </div>
      <div className="wb-feedback" aria-live="polite">
        {ok ? <Well why={item.why} /> : checked && (
          <span className="wb-bad">{extra.length ? <Rich text={`${tell(notes[extra[0]])}${extra.length > 1 ? " ויש עוד סימון שלא שייך." : ""}`} /> : short.length === 1 ? "חסר סימון אחד." : `חסרים ${short.length} סימונים.`}</span>
        )}
      </div>
      {ok && <LayersView music={item} start={Math.min(deep, depthOf(item) - 1)} score={false} />}
    </div>
  );
}

export function NameTask({ item, saveKey, ...on }: ItemProps & { item: NameItem; saveKey: string }) {
  const label = useMemo(() => asLabel(item), [item]);
  return <LabelTask item={label} saveKey={saveKey} {...on} />;
}

export function SkelTask({ item, solved, markSolved }: ItemProps & { item: SkelItem }) {
  const it = useMemo(() => asChoice(item), [item]);
  return (
    <>
      {it.kind === "ear" ? <EarTask item={it} solved={solved} markSolved={markSolved} /> : <QuizTask item={it} solved={solved} markSolved={markSolved} />}
      {solved && <div className="wb-solution"><p className="wb-solution-label">וכך השלד יושב במוזיקה</p><LayersView music={item} start={item.depth ?? 0} /></div>}
    </>
  );
}

export function GrowTask({ item, saveKey, solved, markSolved }: ItemProps & { item: GrowItem; saveKey: string }) {
  const [tune, setTune] = useState<Tune>(() => {
    try {
      const old = JSON.parse(localStorage.getItem(saveKey) ?? "null") as Tune | null;
      if (old && Array.isArray(old) && old.length >= planted(item.seed).length) return old;
    } catch {
      /* start clean */
    }
    return planted(item.seed);
  });
  const [reveal, setReveal] = useState(false);
  const [moves, setMoves] = useState(0);
  const model = useMemo(() => (reveal ? wayTo(item.seed, item.need) : null), [reveal, item]);
  const left = useMemo(() => missing(item.seed, tune, item.need), [item, tune]);
  const put = (t: Tune) => {
    setTune(t);
    setMoves((n) => n + 1);
    if (!missing(item.seed, t, item.need).length) markSolved();
    try {
      localStorage.setItem(saveKey, JSON.stringify(t));
    } catch {
      /* storage full or blocked */
    }
  };
  return (
    <div>
      <Prompt text={item.prompt} name={item.key} solved={solved} />
      <Grower seed={item.seed} tune={tune} onChange={put} picture={!left.length} />
      <div className="wb-feedback" aria-live="polite">{left.length ? <span className="wb-hint">חסר: {left.join(", ")}.</span> : <Well why={item.why} />}</div>
      {moves >= 4 && left.length > 0 && <div className="wb-actions"><button className="play-btn ghost" onClick={() => setReveal((x) => !x)}>{reveal ? "הסתרת הפתרון" : "הצגת הפתרון"}</button></div>}
      {model && left.length > 0 && <div className="wb-solution"><p className="wb-solution-label">פתרון אפשרי</p><LayersView music={grown(item.seed, model.tune)} /></div>}
    </div>
  );
}

export function ReadTask({ item, solved, markSolved }: ItemProps & { item: ReadItem }) {
  const { picked, state, onPick } = useChoice(item.answer, markSolved);
  const player = usePlayer();
  const depth = item.depth ?? depthOf(item);
  return (
    <div>
      <Prompt text={item.prompt} name={item.key} solved={solved} />
      {item.bare ? (
        <>
          <Graph music={item} depth={depth} highlight={player.index} onNote={(n) => void playNote(midiOf(n.p))} />
          <div className="wb-actions"><PlayButton label="השמעה" events={layerSeq(item, depth)} bpm={bpmOf(item)} player={player} ghost /></div>
        </>
      ) : <LayersView music={item} start={depth} />}
      <Options options={item.options} picked={picked} state={state} onPick={onPick} />
      <div className="wb-feedback" aria-live="polite">{state === "ok" ? <Well why={item.why} /> : state === "bad" && <span className="wb-bad">לא מדויק. נסו שוב.</span>}</div>
    </div>
  );
}
