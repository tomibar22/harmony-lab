import { useMemo, useState } from "react";
import { Passage } from "../../components/Passage";
import { PlayButton, usePlayer } from "../../components/ui";
import { Roll } from "../../counterpoint/PieceView";
import { playNote } from "../../engine/audio";
import { Rich } from "../../workbook/Rich";
import { passageSeq } from "../../workbook/passage";
import { SpelledPitch, degreePitch, diaOf, midiOf, nameHeOf } from "../../workbook/pitch";
import { Idea, Wish, turned } from "./compose";
import { Again, alternatives, readAll, withNote } from "./edit";
import { VOICES_HE, captions, storyOf } from "./explain";
import { toMidi, toMusicXml } from "./files";
import { ask } from "./jobs";
import { Reading, barNumber } from "./judge";
import { rowText, stepIn } from "./modern";
import { Show, layOut, paint, rows } from "./page";
import { Q, Score, barOf, degreeOf, soundingAt } from "./score";

export type Round = { wish: Wish; ideas: Idea[]; dry: boolean; id: number };
type Pick = { voice: number; note: number };

const SHOWS: { id: Show; label: string }[] = [
  { id: "roles", label: "דיסוננסים" },
  { id: "intervals", label: "מרווחים" },
  { id: "none", label: "נקי" },
];

export function Workbench({ round, busy, player, onMore }: { round: Round; busy: boolean; player: ReturnType<typeof usePlayer>; onMore: () => void }) {
  const { ideas, wish } = round;
  const [at, setAt] = useState(0);
  /** every version of every idea: the last one is on the page */
  const [versions, setVersions] = useState<Record<number, Score[]>>({});
  const [pick, setPick] = useState<Pick | null>(null);
  const [show, setShow] = useState<Show>("roles");
  const [roll, setRoll] = useState(false);
  const [mute, setMute] = useState<number[]>([]);
  const [bpm, setBpm] = useState(wish.cantus ? 150 : wish.meter[1] === 8 ? 100 : 88);
  const [working, setWorking] = useState(false);
  const [said, setSaid] = useState<string | null>(null);

  const texts = useMemo(() => captions(ideas, ideas.map(readAll)), [ideas]);
  const history = versions[at] ?? [];
  const score: Score = history[history.length - 1] ?? ideas[at];
  const n = score.lines.length;
  const names = VOICES_HE[n];
  const page = useMemo(() => layOut(score), [score]);
  const reading = useMemo(() => readAll(score), [score]);
  const under = useMemo(() => rows(score, page, reading, show), [score, page, reading, show]);
  const other = useMemo(() => (n === 2 ? turned(score) : null), [score, n]);
  const row = rowText(score);
  const added = score.lines.map((_, v) => v).filter((v) => v !== score.given);

  const tones = useMemo(() => {
    const out = paint(page, reading, show === "roles");
    if (pick) page.owner[pick.voice].forEach((o, k) => o === pick.note && (out[pick.voice][k] = "active"));
    return out;
  }, [page, reading, show, pick]);

  const events = useMemo(() => {
    const on = page.voices.filter((_, v) => !mute.includes(v));
    return passageSeq(on, page.onsets);
  }, [page, mute]);

  const put = (s: Score) => {
    player.stop();
    setSaid(null);
    setVersions({ ...versions, [at]: [...history, s] });
  };
  const choose = (i: number) => {
    player.stop();
    setAt(i);
    setPick(null);
    setSaid(null);
  };
  const chordAt = (s: Score, t: number) => s.lines.flatMap((l) => { const i = soundingAt(l, t); return i >= 0 && l[i].p ? [midiOf(l[i].p!)] : []; });
  const change = (p: SpelledPitch) => {
    if (!pick) return;
    const next = withNote(score, pick.voice, pick.note, p);
    put(next);
    void playNote(chordAt(next, next.lines[pick.voice][pick.note].at));
  };
  const again = async (a: Omit<Again, "seed">) => {
    player.stop();
    setWorking(true);
    setSaid(null);
    const { score: next } = await ask({ kind: "again", wish, score, again: { ...a, seed: history.length + 1 + at * 50 } });
    setWorking(false);
    if (!next) {
      setSaid("אין כאן דרך אחרת בלי לשנות את מה שמסביב.");
      return;
    }
    setPick(null);
    put(next);
  };

  const save = (data: BlobPart, type: string, ext: string) => {
    const url = URL.createObjectURL(new Blob([data], { type }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `counterpoint-${at + 1}.${ext}`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };

  const errors = reading.remarks.filter((r) => r.severity === "error");
  const advice = reading.remarks.filter((r) => r.severity === "warning");
  const go = (r: (typeof reading.remarks)[number]) => {
    const spot = r.at.find((x) => x.voice !== score.given) ?? r.at[0];
    if (spot) setPick(spot);
  };

  return (
    <>
      <h2>{ideas.length === 1 ? "הצעה אחת" : `${ideas.length} הצעות`}</h2>
      <div className="hz-ideas" role="radiogroup" aria-label="ההצעות">
        {ideas.map((_, i) => (
          <button key={i} role="radio" aria-checked={i === at} className={"hz-idea" + (i === at ? " on" : "")} onClick={() => choose(i)}>
            <b>{texts[i].title}</b>
            <span className="hz-idea-text">{texts[i].text}</span>
          </button>
        ))}
        {!round.dry && (
          <button className="hz-idea hz-idea-more" onClick={onMore} disabled={busy}>
            {busy ? "מלחין…" : "עוד רעיונות"}
          </button>
        )}
      </div>

      <div className="hz-stage">
        <div className="hz-row ct-views">
          <div className="cp-levels" role="group" aria-label="תצוגה">
            <button className={"wb-chip" + (!roll ? " sel" : "")} aria-pressed={!roll} onClick={() => setRoll(false)}>
              תווים
            </button>
            <button className={"wb-chip" + (roll ? " sel" : "")} aria-pressed={roll} onClick={() => setRoll(true)}>
              קווים
            </button>
          </div>
          {!roll && (
            <div className="wb-chips compact" role="group" aria-label="מה כתוב ליד התווים">
              {SHOWS.map((x) => (
                <button key={x.id} className={"wb-chip" + (show === x.id ? " sel" : "")} aria-pressed={show === x.id} onClick={() => setShow(x.id)}>
                  {x.id === "roles" && row ? "מספרי הסדרה" : x.label}
                </button>
              ))}
            </div>
          )}
        </div>
        {row && (
          <p className="hz-note">
            הסדרה: {row}
          </p>
        )}
        {roll ? (
          <Roll piece={page.piece} player={player} />
        ) : (
          <Passage
            voices={page.voices}
            keySig={score.key.vex}
            meter={score.meter}
            clefs={page.clefs}
            bars={page.bars}
            roomy
            tight
            levelBeams={page.voices.some((v) => v.notes.some((x) => x.dur === 0.25))}
            tones={tones}
            {...under}
            highlight={player.index}
            activeCol={pick ? page.cols[pick.voice][page.first[pick.voice][pick.note]] : null}
            onTap={({ col, staff, dia }) => {
              const t = page.onsets[col] * Q;
              const here = score.lines.flatMap((l, v) => {
                const i = soundingAt(l, t);
                return i >= 0 && l[i].p && (staff === null || page.voices[v].staff === staff) ? [{ voice: v, note: i, far: staff === null ? 0 : Math.abs(diaOf(l[i].p!) - dia) }] : [];
              });
              const near = here.sort((a, b) => a.far - b.far)[0];
              if (!near) return;
              setPick({ voice: near.voice, note: near.note });
              setSaid(null);
              if (!player.playing) void playNote(chordAt(score, t));
            }}
            label={`${texts[at].title}: ${n} קולות, ${score.key.nameHe}`}
          />
        )}

        <div className="wb-actions">
          <PlayButton label="נגנו" events={events} bpm={bpm} player={player} />
          <div className="wb-chips compact" role="group" aria-label="הקולות שנשמעים">
            {names.map((name, v) => {
              const on = !mute.includes(v);
              return (
                <button key={v} className={"wb-chip" + (on ? " sel" : "")} aria-pressed={on} onClick={() => (on && mute.length === n - 1 ? undefined : setMute(on ? [...mute, v] : mute.filter((x) => x !== v)))}>
                  {name}
                </button>
              );
            })}
          </div>
          <label className="ct-tempo">
            <span>מהירות</span>
            <input type="range" dir="ltr" min={50} max={220} step={2} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} aria-valuetext={`${bpm} רבעים בדקה`} />
          </label>
        </div>

        {errors.length > 0 && (
          <div className="wb-violations" role="status">
            {errors.slice(0, 4).map((r, i) => (
              <span key={i}>
                <button className="hz-link" onClick={() => go(r)}>
                  {whereOf(score, r)}
                </button>
                : <Rich text={r.text} />
              </span>
            ))}
          </div>
        )}

        {pick && score.lines[pick.voice][pick.note]?.p ? (
          <NotePanel
            key={`${pick.voice}-${pick.note}`}
            score={score}
            reading={reading}
            pick={pick}
            working={working}
            onChange={change}
            onBar={() => {
              const t = score.lines[pick.voice][pick.note].at;
              const bar = barOf(score.meter);
              const from = score.upbeat + Math.floor((t - score.upbeat) / bar) * bar;
              void again({ voices: added, from, to: from + bar });
            }}
            onClose={() => setPick(null)}
          />
        ) : (
          <p className="hz-note hz-tip">לחצו על צליל כדי לראות מה הוא עושה ולהחליף אותו.</p>
        )}
        {said && (
          <p className="hz-note" role="status">
            {said}
          </p>
        )}

        <div className="hz-row ct-work">
          {n === 2 ? (
            <button className="wb-chip" disabled={working} onClick={() => void again({ voices: added, from: 0, to: score.total })}>
              להלחין שוב
            </button>
          ) : (
            <>
              <span className="wb-chips-label">להלחין שוב</span>
              <div className="wb-chips compact">
                {added.map((v) => (
                  <button key={v} className="wb-chip" disabled={working} onClick={() => void again({ voices: [v], from: 0, to: score.total })}>
                    {names[v]}
                  </button>
                ))}
              </div>
            </>
          )}
          {other && (
            <button className="wb-chip" disabled={working} onClick={() => { setPick(null); put(other); }}>
              להחליף בין הקולות
            </button>
          )}
          {history.length > 0 && (
            <button className="wb-chip" disabled={working} onClick={() => { player.stop(); setSaid(null);
              const back = history[history.length - 2] ?? ideas[at];
              // the note stays in hand if it is still there
              if (pick && back.lines[pick.voice][pick.note]?.at !== score.lines[pick.voice][pick.note].at) setPick(null);
              setVersions({ ...versions, [at]: history.slice(0, -1) }); }}>
              ביטול
            </button>
          )}
          <span className="ct-files">
            <button className="wb-chip" onClick={() => save(toMusicXml(score, names, "Counterpoint", bpm), "application/vnd.recordare.musicxml+xml", "musicxml")}>
              MusicXML
            </button>
            <button className="wb-chip" onClick={() => save(toMidi(score, bpm) as Uint8Array<ArrayBuffer>, "audio/midi", "mid")}>
              MIDI
            </button>
          </span>
        </div>

        {advice.length > 0 && (
          <details className="hz-remarks">
            <summary>{advice.length === 1 ? "הערה קטנה אחת" : `${advice.length} הערות קטנות`}</summary>
            <ul>
              {advice.map((r, i) => (
                <li key={i}>
                  {r.at.length > 0 && (
                    <>
                      <button className="hz-link" onClick={() => go(r)}>
                        {whereOf(score, r)}
                      </button>
                      :{" "}
                    </>
                  )}
                  <Rich text={r.text} />
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </>
  );
}

const whereOf = (s: Score, r: Reading["remarks"][number]): string => {
  const t = Math.max(...r.at.map((x) => s.lines[x.voice][x.note].at));
  const bar = barNumber(s, t);
  return bar < 1 ? "קדמה" : `תיבה ${bar}`;
};

function NotePanel({ score, reading, pick, working, onChange, onBar, onClose }: {
  score: Score;
  reading: Reading;
  pick: Pick;
  working: boolean;
  onChange: (p: SpelledPitch) => void;
  onBar: () => void;
  onClose: () => void;
}) {
  const { voice, note } = pick;
  const story = storyOf(score, reading, voice, note);
  const mine = voice !== score.given;
  const options = useMemo(() => (mine ? alternatives(score, voice, note) : []), [score, voice, note, mine]);
  const now = score.lines[voice][note].p!;
  return (
    <div className="hz-chord">
      <div className="hz-chord-head">
        <span className="hz-chord-name">{story.name}</span>
        <b>
          <Rich text={story.role} />
        </b>
        {mine && (
          <span className="ct-nudge" dir="ltr">
            <button className="pe-key" onClick={() => onChange(stepFrom(score, voice, now, 1))} aria-label="צעד למעלה">
              ▲
            </button>
            <button className="pe-key" onClick={() => onChange(stepFrom(score, voice, now, -1))} aria-label="צעד למטה">
              ▼
            </button>
          </span>
        )}
        <button className="wb-chip" onClick={onClose} aria-label="סגירה">
          ✕
        </button>
      </div>
      <p>
        {story.lines.join(" ")}{" "}
        {story.unit && (
          <a className="hz-link" href={`#/${story.book ?? "counterpoint"}/${story.unit}`}>
            יחידה {Number(story.unit)}
          </a>
        )}
      </p>
      {mine && (
        <div className="hz-row">
          <span className="wb-chips-label">במקומו</span>
          {options.length > 0 ? (
            <div className="wb-chips compact" role="group" aria-label="צלילים אחרים שמתאימים כאן">
              {options.map((p) => {
                const step = diaOf(p) - diaOf(now);
                return (
                  <button key={noteKey(p)} className="wb-chip" onClick={() => onChange(p)} aria-label={`${nameHeOf(p)}, ${step >= 0 ? "למעלה" : "למטה"}`}>
                    {nameHeOf(p)} <span aria-hidden>{step >= 0 ? "↑" : "↓"}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <span className="hz-note">{score.bond?.mirror?.voice === voice ? "המראה נקבעת לפי המנגינה. אפשר להזיז צליל בחיצים, או להלחין שוב סביב ציר אחר." : "אין צליל אחר שמתאים בלי לשנות את הסביבה."}</span>
          )}
          {score.bond?.mirror?.voice !== voice && (
            <button className="wb-chip" disabled={working} onClick={onBar}>
              {working ? "מלחין…" : "להלחין שוב את התיבה"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
/** The next note of the scale, by hand: here everything is allowed, and the remarks tell the rest. */
const stepFrom = (s: Score, voice: number, p: SpelledPitch, dir: 1 | -1): SpelledPitch => {
  if (s.bond) return stepIn(s, voice, p, dir);
  const d = diaOf(p) + dir;
  const letter = ((d % 7) + 7) % 7;
  return { letter, alter: degreePitch(s.key, degreeOf(s.key, { letter }), 4, "natural").alter, octave: Math.floor(d / 7) };
};
const noteKey = (p: SpelledPitch) => `${p.letter}${p.alter}${p.octave}`;
