import { useMemo, useState } from "react";
import { CellTone, Passage } from "../../components/Passage";
import { PlayButton, usePlayer } from "../../components/ui";
import { BB_UNITS } from "../../bartok/registry";
import { JZ_UNITS } from "../../jazz/registry";
import { TC_UNITS } from "../../twentieth/registry";
import { Rich } from "../../workbook/Rich";
import { Cell, Piece, again, nudge, others, put, summit } from "./compose";
import { againHe, barAt, isBlues, levelText, storyOf, textOf, titlesOf } from "./explain";
import { toMidi, toMusicXml } from "./files";
import { FormMap } from "./FormMap";
import { Under, handOf } from "./hands";
import { KIND_HE, languageOf } from "./motif";
import { captions, layPiece, perform } from "./page";

const UNDERS: { id: Under; label: string }[] = [
  { id: "jazz", label: "טריו ג'אז" },
  { id: "echo", label: "קול שעונה" },
  { id: "chords", label: "אקורדים" },
  { id: "broken", label: "אקורדים שבורים" },
  { id: "none", label: "בלי" },
];

export function Bench({ pieces, busy, player, onMore }: { pieces: Piece[]; busy: boolean; player: ReturnType<typeof usePlayer>; onMore: () => void }) {
  const [at, setAt] = useState(0);
  /** every version of every idea: the last one is on the page */
  const [versions, setVersions] = useState<Record<number, Piece[]>>({});
  const [pick, setPick] = useState<number | null>(null);
  const jazzy = isBlues(pieces[0]) || languageOf(pieces[0].ask.home.scale) === "jazz";
  const [under, setUnder] = useState<Under>(jazzy ? "jazz" : "echo");
  /** eighths can swing only when a beat has two of them */
  const canSwing = pieces[0].ask.meter[1] === 4;
  const [swinging, setSwing] = useState(jazzy);
  const swing = canSwing && swinging;
  const [heard, setHeard] = useState({ song: true, hand: true });
  const [bpm, setBpm] = useState(pieces[0].ask.meter[1] === 8 ? 84 : jazzy ? 116 : 92);
  const [said, setSaid] = useState<string | null>(null);

  const titles = useMemo(() => titlesOf(pieces), [pieces]);
  const history = versions[at] ?? [];
  const piece = history[history.length - 1] ?? pieces[at];
  const hand = useMemo(() => handOf(piece, under), [piece, under]);
  const sheet = useMemo(() => layPiece(piece, hand), [piece, hand]);
  const words = useMemo(() => captions(piece, sheet, under), [piece, sheet, under]);
  const events = useMemo(() => perform(piece, hand, sheet, heard, { swing, count: swing }), [piece, hand, sheet, heard, swing]);
  const tones = useMemo(
    (): (CellTone | null)[][] => [sheet.owner.map((o) => (o === pick ? "active" : null)), ...sheet.voices.slice(1).map((v, i) => v.notes.map((_, k): CellTone | null => (!i && sheet.echoes[k] ? "ok" : null)))],
    [sheet, pick]
  );
  const top = summit(piece);
  const playing = player.index === null ? null : sheet.cellOf[player.index] ?? null;

  const change = (next: Piece | null, from: number) => {
    if (!next) {
      setSaid("אין לאן לזוז מכאן.");
      return;
    }
    player.stop();
    setSaid(null);
    setVersions({ ...versions, [at]: [...history, next] });
    // the place that was changed is heard at once, with the end of what comes before it
    const h = handOf(next, under);
    const s = layPiece(next, h);
    const all = perform(next, h, s, { song: true, hand: true }, { swing });
    const cols = [s.spans[Math.max(0, from - 1)][0], s.spans[from][1]];
    const [a, b] = [all.find((e) => e.idx === cols[0])!.time, all.find((e) => e.idx === cols[1] + 1)?.time ?? Infinity];
    void player.play(all.filter((e) => e.time >= a - 1e-6 && e.time < b - 1e-6).map((e) => ({ ...e, time: e.time - a, dur: Math.min(e.dur, b - e.time) })), bpm);
  };
  const choose = (i: number) => {
    player.stop();
    setAt(i);
    setPick(null);
    setSaid(null);
  };
  const save = (data: BlobPart, type: string, ext: string) => {
    const url = URL.createObjectURL(new Blob([data], { type }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `motif-${at + 1}.${ext}`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };

  return (
    <>
      <h2>{pieces.length === 1 ? "קטע אחד" : `${pieces.length} קטעים`}</h2>
      <div className="hz-ideas" role="radiogroup" aria-label="הקטעים">
        {pieces.map((p, i) => (
          <button key={i} role="radio" aria-checked={i === at} className={"hz-idea" + (i === at ? " on" : "")} onClick={() => choose(i)}>
            <b>{titles[i]}</b>
            <span className="hz-idea-text">{textOf(p)}</span>
          </button>
        ))}
        <button className="hz-idea hz-idea-more" onClick={onMore} disabled={busy}>
          {busy ? "מלחין…" : "עוד רעיונות"}
        </button>
      </div>

      <div className="hz-stage mt-stage">
        <FormMap piece={piece} at={playing} picked={pick} onPick={(i) => { setPick(i); setSaid(null); }} />
        <div className="wb-actions mt-actions">
          <PlayButton label="נגנו" events={events} bpm={bpm} player={player} />
          <label className="ct-tempo">
            <span>מהירות</span>
            <input type="range" dir="ltr" min={48} max={176} step={2} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} aria-valuetext={`${bpm} רבעים בדקה`} />
          </label>
          {canSwing && (
            <button className={"wb-chip" + (swing ? " sel" : "")} aria-pressed={swing} onClick={() => { player.stop(); setSwing(!swing); }}>
              סווינג
            </button>
          )}
        </div>
        <div className="hz-row">
          <span className="wb-chips-label">ליווי</span>
          <div className="wb-chips compact" role="group" aria-label="ליווי">
            {UNDERS.map((u) => (
              <button key={u.id} className={"wb-chip" + (under === u.id ? " sel" : "")} aria-pressed={under === u.id} onClick={() => { player.stop(); setUnder(u.id); setHeard({ song: true, hand: true }); }}>
                {u.label}
              </button>
            ))}
          </div>
        </div>

        {under === "jazz" && (
          <p className="hz-note hz-hint">
            הבס הולך ברבעים, ויד שמאל נכנסת ביניהם בלי שורש. <a className="hz-link" href="#/jazz/17">{JZ_UNITS.find((u) => u.id === "17")!.title}</a>
          </p>
        )}

        <Passage
          voices={sheet.voices}
          keySig={piece.ask.home.vex}
          meter={piece.ask.meter}
          bars={sheet.bars}
          roomy
          tight
          levelBeams={sheet.voices.some((v) => v.notes.some((n) => n.dur === 0.25))}
          tones={tones}
          {...words}
          highlight={player.index}
          onTap={({ col }) => {
            setPick(sheet.cellOf[col]);
            setSaid(null);
          }}
          label={`${titles[at]}: ${piece.chords.length} תיבות, ${piece.ask.home.nameHe}`}
        />

        {sheet.echoes.some(Boolean) && <p className="hz-note mt-key">בירוק: הליווי עונה בצורות של המוטיב.</p>}
        {!(top.alone && top.inPlace) && (
          <p className="hz-note" role="status">
            {top.inPlace ? "הצליל הגבוה ביותר מופיע יותר מפעם אחת, והשיא מאבד מכוחו." : `עכשיו הצליל הגבוה ביותר נמצא בתיבה ${barAt(piece, top.at)}${isBlues(piece) ? ", ולא בתחילת השורה השלישית" : ", ולא בחתך הזהב"}.`}
          </p>
        )}

        {pick !== null && piece.cells[pick] ? (
          <Place
            piece={piece}
            i={pick}
            onSwap={(c) => change(put(piece, pick, c), pick)}
            onNudge={(by) => change(nudge(piece, pick, by), pick)}
            onAgain={(f) => {
              const next = again(piece, f, history.length + 1 + at * 7);
              if (!next) {
                setSaid("אין כאן דרך אחרת בלי לשנות את מה שמסביב.");
                return;
              }
              setPick(null);
              change(next, next.cells.findIndex((c) => c.at >= piece.phrases[f].from * (piece.cells[piece.cells.length - 1].len)));
            }}
            onClose={() => setPick(null)}
          />
        ) : (
          <p className="hz-note hz-tip">לחצו על מקום במפה או בתווים כדי לראות מה קרה שם למוטיב, ולהחליף אותו.</p>
        )}
        {said && (
          <p className="hz-note" role="status">
            {said}
          </p>
        )}

        <div className="hz-row ct-work">
          {under !== "none" && (
            <div className="wb-chips compact" role="group" aria-label="מה נשמע">
              {(["song", "hand"] as const).map((k) => (
                <button key={k} className={"wb-chip" + (heard[k] ? " sel" : "")} aria-pressed={heard[k]}
                  onClick={() => { player.stop(); const next = { ...heard, [k]: !heard[k] }; if (next.song || next.hand) setHeard(next); }}>
                  {k === "song" ? "המנגינה" : "הליווי"}
                </button>
              ))}
            </div>
          )}
          {history.length > 0 && (
            <button className="wb-chip" onClick={() => { player.stop(); setSaid(null); setPick(null); setVersions({ ...versions, [at]: history.slice(0, -1) }); }}>
              ביטול
            </button>
          )}
          <span className="ct-files">
            <button className="wb-chip" onClick={() => save(toMusicXml(piece, sheet, "Motif", bpm), "application/vnd.recordare.musicxml+xml", "musicxml")}>
              MusicXML
            </button>
            <button className="wb-chip" onClick={() => save(toMidi(piece, hand, bpm) as Uint8Array<ArrayBuffer>, "audio/midi", "mid")}>
              MIDI
            </button>
          </span>
        </div>
      </div>
    </>
  );
}

function Place({ piece, i, onSwap, onNudge, onAgain, onClose }: { piece: Piece; i: number; onSwap: (c: Cell) => void; onNudge: (by: 1 | -1) => void; onAgain: (phrase: number) => void; onClose: () => void }) {
  const story = storyOf(piece, i);
  const swaps = useMemo(() => others(piece, i), [piece, i]);
  const unit = (story.link.book === "bartok" ? BB_UNITS : story.link.book === "jazz" ? JZ_UNITS : TC_UNITS).find((u) => u.id === story.link.id);
  const bar = barAt(piece, piece.cells[i].at) - 1;
  const phrase = piece.phrases.findIndex((f) => bar < f.from + f.bars);
  const { kind } = piece.cells[i].shape;
  const nameOf = (c: Cell) => (c.shape.kind === "peak" ? `${KIND_HE[c.shape.from ?? "O"]}${c.shape.slow ? ", איטי" : ""}` : KIND_HE[c.shape.kind]);
  return (
    <div className="hz-chord">
      <div className="hz-chord-head">
        <span className="hz-chord-name mt-name">{story.name}</span>
        <b>{story.where}</b>
        {i > 0 && (
          <span className="ct-nudge" dir="ltr">
            <button className="pe-key" onClick={() => onNudge(1)} aria-label={kind === "home" ? "אוקטבה למעלה" : "צעד למעלה"}>
              ▲
            </button>
            <button className="pe-key" onClick={() => onNudge(-1)} aria-label={kind === "home" ? "אוקטבה למטה" : "צעד למטה"}>
              ▼
            </button>
          </span>
        )}
        <button className="wb-chip" onClick={onClose} aria-label="סגירה">
          ✕
        </button>
      </div>
      <p>
        <Rich text={story.lines.join(" ")} />{" "}
        {unit?.ready && (
          <a className="hz-link" href={`#/${story.link.book}/${unit.id}`}>
            {unit.title}
          </a>
        )}
      </p>
      {swaps.length > 0 && (
        <div className="hz-row">
          <span className="wb-chips-label">במקומו</span>
          <div className="wb-chips compact" role="group" aria-label="צורות אחרות במקום הזה">
            {swaps.map((c, k) => (
              <button key={k} className="wb-chip" onClick={() => onSwap(c)} title={levelText({ ...piece, cells: [c] }, 0)}>
                {nameOf(c)}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="hz-row">
        <button className="wb-chip" onClick={() => onAgain(phrase)}>
          {againHe(piece, piece.phrases[phrase].role)}
        </button>
      </div>
    </div>
  );
}
