import { useMemo, useState } from "react";
import "./orchestrate.css";
import { Widget } from "../../components/ui";
import { Rich } from "../../workbook/Rich";
import { Art, inst } from "../../orchestra/engine/instruments";
import type { Recipe, Take, VoiceId } from "../../orchestra/engine/arrange";
import { DYNAMICS } from "../../orchestra/engine/balance";
import { ScoreView } from "../../orchestra/ScoreView";
import { ART_HE } from "../../orchestra/InstrumentCard";
import { CHALLENGES, ENSEMBLES, PLANS, SOURCES, VOICES, VOICE_HE, melodyMeter, planFor, remarks, scoreOf } from "./workshop";

const ARTS: Record<string, Art[]> = { strings: ["arco", "pizz", "trem", "sord", "pont", "tasto"], brass: ["open", "mute"], winds: ["arco", "flz"] };
const OCT_HE = (o: number) => (o === 0 ? "" : o > 0 ? `+${o}` : `${o}`);

/** A take as a chip: its instrument, octave and way of playing, and what can be changed in it. */
function TakeChip({ take, onChange, onRemove }: { take: Take; onChange: (t: Take) => void; onRemove: () => void }) {
  const i = inst(take.inst);
  const arts = ARTS[i.family];
  return (
    <span className="ow-take">
      <b>{i.he}</b>
      <span className="ow-oct" role="group" aria-label="אוקטבה">
        <button onClick={() => onChange({ ...take, oct: (take.oct ?? 0) - 1 })} aria-label="אוקטבה למטה">−8</button>
        <span dir="ltr">{OCT_HE(take.oct ?? 0) || "0"}</span>
        <button onClick={() => onChange({ ...take, oct: (take.oct ?? 0) + 1 })} aria-label="אוקטבה למעלה">+8</button>
      </span>
      {arts && (
        <select value={take.art ?? "arco"} onChange={(e) => onChange({ ...take, art: e.target.value as Art })} aria-label="אופן נגינה">
          {arts.map((a) => <option key={a} value={a}>{a === "arco" && i.family !== "strings" ? "רגיל" : ART_HE[a]}</option>)}
        </select>
      )}
      <button className="ow-x" onClick={onRemove} aria-label="להסיר">×</button>
    </span>
  );
}

/** The orchestration workshop: a piece in four voices, an ensemble, and every voice handed to instruments. */
export function Orchestrate() {
  const [srcId, setSrc] = useState(SOURCES[0].id);
  const [ensId, setEns] = useState("chamber");
  const [dyn, setDyn] = useState("mf");
  const [recipe, setRecipe] = useState<Recipe>(() => planFor(PLANS[2], ENSEMBLES[3]));
  const [goal, setGoal] = useState<string | null>(null);
  const [verdict, setVerdict] = useState<string | null | undefined>(undefined);
  const src = SOURCES.find((s) => s.id === srcId)!;
  const ens = ENSEMBLES.find((e) => e.id === ensId)!;
  const score = useMemo(() => scoreOf(src, recipe, dyn), [src, recipe, dyn]);
  const notes = useMemo(() => remarks(src, recipe, dyn), [src, recipe, dyn]);
  const meter = useMemo(() => melodyMeter(src, recipe, dyn), [src, recipe, dyn]);
  const challenge = CHALLENGES.find((c) => c.id === goal);

  const change = (r: Recipe) => { setRecipe(r); setVerdict(undefined); };
  const edit = (v: VoiceId, k: number, take: Take | null) =>
    change({ ...recipe, [v]: (recipe[v] ?? []).flatMap((x, j) => (j !== k ? [x] : take ? [take] : [])) });
  const add = (v: VoiceId, id: string) => {
    if (!id) return;
    const i = inst(id);
    // the octave in which this voice sits best for the instrument
    const mid = (i.safe[0] + i.safe[1]) / 2;
    const home: Record<VoiceId, number> = { s: 76, a: 67, t: 60, b: 48 };
    change({ ...recipe, [v]: [...(recipe[v] ?? []), { inst: id, ...(Math.round((mid - home[v]) / 12) && { oct: Math.round((mid - home[v]) / 12) }) }] });
  };
  const pickChallenge = (id: string | null) => {
    setGoal(id);
    setVerdict(undefined);
    const c = CHALLENGES.find((x) => x.id === id);
    if (c) { setSrc(c.source); setEns(c.ensemble); change({}); }
  };

  return (
    <div className="ow">
      <div className="lesson-hero">
        <div className="unit-label">כלי עבודה</div>
        <h1>סדנת התזמור</h1>
        <p className="lede">בוחרים קטע והרכב, ונותנים כל קול לכלים. הסדנה כותבת פרטיטורה, מנגנת אותה, ואומרת מה נשמע ומה נבלע.</p>
      </div>

      <Widget title="הקטע וההרכב">
        <div className="ow-row"><span className="ow-label">קטע</span>
          <div className="or-chips">{SOURCES.map((s) => <button key={s.id} className={"or-chip" + (s.id === srcId ? " on" : "")} onClick={() => { setSrc(s.id); setVerdict(undefined); }}>{s.he}</button>)}</div>
        </div>
        <div className="ow-row"><span className="ow-label">הרכב</span>
          <div className="or-chips">{ENSEMBLES.map((e) => <button key={e.id} className={"or-chip" + (e.id === ensId ? " on" : "")} onClick={() => setEns(e.id)}>{e.he}</button>)}</div>
        </div>
        <div className="ow-row"><span className="ow-label">דינמיקה</span>
          <div className="or-chips" dir="ltr">{DYNAMICS.slice(1, 7).map((d) => <button key={d} className={"or-chip ow-dyn" + (d === dyn ? " on" : "")} onClick={() => { setDyn(d); setVerdict(undefined); }}>{d}</button>)}</div>
        </div>
      </Widget>

      <Widget title="מתכונים מהספר">
        <div className="or-chips">
          {PLANS.map((p) => <button key={p.id} className="or-chip" title={p.says} onClick={() => { change(planFor(p, ens)); if (p.dyn) setDyn(p.dyn); }}>{p.he}</button>)}
          <button className="or-chip" onClick={() => change({})}>דף ריק</button>
        </div>
        <p className="cp-note">מתכון ממלא את הקולות בכלים של ההרכב שבחרתם. אחר כך אפשר לשנות הכול.</p>
      </Widget>

      <Widget title="מי מנגן מה">
        {VOICES.map((v) => (
          <div key={v} className="ow-voice">
            <span className="ow-label">{VOICE_HE[v]}</span>
            <div className="ow-takes">
              {(recipe[v] ?? []).map((take, k) => <TakeChip key={`${take.inst}-${k}`} take={take} onChange={(t) => edit(v, k, t)} onRemove={() => edit(v, k, null)} />)}
              <select className="ow-add" value="" onChange={(e) => add(v, e.target.value)} aria-label={`להוסיף כלי: ${VOICE_HE[v]}`}>
                <option value="">+ כלי</option>
                {[...new Set(ens.insts)].map((id) => <option key={id} value={id}>{inst(id).he}</option>)}
              </select>
            </div>
          </div>
        ))}
      </Widget>

      <Widget title="מה נשמע" legend={meter !== null && <span className={`ow-meter ${meter > 5 ? "ok" : meter > 0 ? "warn" : "bad"}`}>המנגינה: {meter > 5 ? "ברורה" : meter > 0 ? "בקושי" : "נבלעת"}</span>}>
        <ul className="ow-notes">
          {notes.map((n, k) => <li key={k} className={n.level}>{n.says}</li>)}
        </ul>
        <ScoreView key={`${srcId}-${JSON.stringify(recipe)}-${dyn}`} score={score} caption={src.credit} />
      </Widget>

      <Widget title="אתגרים">
        <div className="or-chips">
          {CHALLENGES.map((c, k) => <button key={c.id} className={"or-chip" + (goal === c.id ? " on" : "")} onClick={() => pickChallenge(goal === c.id ? null : c.id)}>אתגר {k + 1}</button>)}
        </div>
        {challenge ? (
          <>
            <p className="wb-task"><Rich text={challenge.he} /></p>
            <div className="wb-actions">
              <button className="play-btn" onClick={() => setVerdict(challenge.check(recipe, dyn, src))}>בדיקה</button>
            </div>
            <div className="wb-feedback" aria-live="polite">
              {verdict === null ? <span className="wb-ok">הצלחתם! זה בדיוק מה שהתבקש.</span> : verdict && <span className="wb-bad">{verdict}</span>}
            </div>
          </>
        ) : <p className="cp-note">בחרו אתגר: הוא בוחר קטע והרכב, ומנקה את הדף. אתם מתזמרים, והסדנה בודקת.</p>}
      </Widget>
    </div>
  );
}
