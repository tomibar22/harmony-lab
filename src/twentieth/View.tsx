import { ReactNode, createContext, useContext, useMemo, useState } from "react";
import { CellTone, Passage } from "../components/Passage";
import { tokens } from "../components/examples";
import { PlayButton, PlayRow, Player, usePlayer } from "../components/ui";
import { playNote } from "../engine/audio";
import { Rich } from "../workbook/Rich";
import { SpelledPitch, midiOf, nameHeOf } from "../workbook/pitch";
import { TapKeys } from "../counterpoint/Choice";
import { shownSymbols, symbolAt } from "./engine/changes";
import { CLAVE, Clave, Music, readMusic, seqOf, vexSig } from "./engine/music";
import { describe } from "./engine/describe";
import { Pair, TENSION_HE, Tension, pairsOf, semiHe, tensionLevel } from "./engine/sonority";

/** What is said of a chord that was tapped, and of its symbol. A book may have names of its own. */
export const Tell = createContext<(notes: SpelledPitch[], symbol?: string | null) => string | null>(describe);

export const bpmOf = (m: Music) => m.bpm ?? 72;

/** Names of the notes in a column, for the ear of a screen reader. */
export const sayColumn = (m: Music) => (c: number) => readMusic(m).chords[c].map(nameHeOf).join(" ") || "הפוגה";

/** A passage with its playback. Tapping a column plays it, and in a lesson also says what it is. */
export function MusicView({
  music,
  tones,
  marks,
  markTones,
  activeCol,
  onTap,
  caption,
  player: given,
  silent,
  about,
  curve,
  extra,
  strip,
  paced,
  label = "קטע מוזיקלי",
  play = "השמעה",
}: {
  music: Music;
  tones?: (CellTone | null)[][];
  /** words above the columns, in place of the passage's own */
  marks?: (string | null)[];
  markTones?: (CellTone | null)[];
  activeCol?: number | null;
  onTap?: (col: number) => void;
  caption?: string;
  player?: Player;
  silent?: boolean;
  about?: boolean;
  curve?: boolean;
  extra?: ReactNode;
  /** what stands between the music and its buttons, in place of the clave alone */
  strip?: ReactNode;
  /** the speed and the loop beside the play button */
  paced?: boolean;
  label?: string;
  play?: string;
}) {
  const r = readMusic(music);
  const own = usePlayer();
  const player = given ?? own;
  const [touched, setTouched] = useState<number | null>(null);
  const seq = useMemo(() => seqOf(music), [music]);
  const tell = useContext(Tell);
  const said = about && touched !== null ? tell(r.chords[touched], symbolAt(music, touched)) : null;
  const view = (cursor: number | null) => (
    <Passage
      voices={r.voices}
      keySig={vexSig(music)}
      meter={music.meters?.[0] ?? music.meter}
      meters={music.meters}
      bars={r.bars}
      numerals={tokens(music.rn) ?? tokens(music.dyn)}
      marks={marks ?? music.words}
      markTones={markTones}
      symbols={shownSymbols(music)}
      brackets={music.brackets}
      tones={tones ?? r.tones}
      fermatas={music.fermatas && r.onsets.map((_, c) => music.fermatas!.includes(c))}
      accents={music.accents && r.onsets.map((_, c) => music.accents!.includes(c))}
      groups={music.groups}
      highlight={player.index}
      activeCol={cursor ?? activeCol}
      onTap={
        onTap || about
          ? ({ col }) => {
              if (about) {
                setTouched(col);
                if (r.chords[col].length) void playNote(r.chords[col].map(midiOf));
              }
              onTap?.(col);
            }
          : undefined
      }
      roomy
      tight={music.tight ?? !!music.meter}
      clefs={music.clefs}
      excerpt={music.excerpt}
      spaced
      label={label}
    />
  );
  return (
    <div className="tc-music">
      {caption && <p className="wb-solution-label">{caption}</p>}
      {onTap ? (
        <TapKeys count={r.onsets.length} onTap={onTap} say={sayColumn(music)}>
          {view}
        </TapKeys>
      ) : (
        view(null)
      )}
      {strip ?? (music.clave && <ClaveStrip way={music.clave} />)}
      {curve && <Curve music={music} at={player.index} />}
      {about && (
        <p className="tc-about" aria-live="polite">
          {said && <Rich text={said} />}
        </p>
      )}
      {(!silent || extra) && (
        <div className="wb-actions">
          {!silent && paced && <PlayRow ghost={!!onTap} label={play} events={seq} bpm={bpmOf(music)} player={player} />}
          {!silent && !paced && <PlayButton ghost={!!onTap} label={play} events={seq} bpm={bpmOf(music)} player={player} />}
          {extra}
        </div>
      )}
    </div>
  );
}

/** Two bars of eighths, and what falls where: the clave, and any other line beside it. */
export function ClaveStrip({ way, more = [] }: { way: Clave; more?: { name: string; at: number[] }[] }) {
  const rows = [{ name: "קלאבה", at: CLAVE[way] }, ...more];
  const place = (i: number) => `${i % 2 ? "אחרי " : ""}${Math.floor((i % 8) / 2) + 1}`;
  return (
    <div className="clave">
      {rows.map((r) => (
        <div key={r.name} role="img" aria-label={`${r.name}${r === rows[0] ? ` ${way}` : ""}. ${[0, 1].map((b) => `תיבה ${b + 1}: ${r.at.filter((x) => x >> 3 === b).map(place).join(", ")}`).join(". ")}`}>
          <span aria-hidden>{r.name}{r === rows[0] && <> <bdi dir="ltr">{way}</bdi></>}</span>
          <ol dir="ltr" aria-hidden>{Array.from({ length: 16 }, (_, i) => <li key={i} className={r.at.includes(i) ? "on" : ""} />)}</ol>
        </div>
      ))}
    </div>
  );
}

/** The tension of every chord as one line, left to right like the music above it. */
export function Curve({ music, at }: { music: Music; at: number | null }) {
  const r = readMusic(music);
  const level = r.chords.map((c) => tensionLevel(c.map(midiOf)));
  const top = Math.max(6, ...level);
  const [W, H] = [100 * level.length, 96];
  const x = (i: number) => 50 + i * 100;
  const y = (v: number) => H - 14 - (v / top) * (H - 28);
  return (
    <figure className="tc-curve" aria-label="קו המתח">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ maxWidth: `${level.length * 6.5}rem` }}>
        <path d={level.map((v, i) => `${i ? "L" : "M"} ${x(i)} ${y(v)}`).join(" ")} />
      </svg>
      <div className="tc-dots" style={{ maxWidth: `${level.length * 6.5}rem` }}>
        {level.map((v, i) => (
          <button key={i} className={at === i ? "on" : ""} style={{ left: `${(x(i) / W) * 100}%`, top: `${(y(v) / H) * 100}%` }} onClick={() => void playNote(r.chords[i].map(midiOf))} aria-label={`אקורד ${i + 1}`} />
        ))}
      </div>
    </figure>
  );
}

const ORDER: Tension[] = ["open", "soft", "fourth", "mild", "tritone", "sharp"];

/** Every interval inside one chord, drawn as an arc between its two notes. */
export function Xray({ notes }: { notes: SpelledPitch[] }) {
  const sorted = [...notes].sort((a, b) => midiOf(a) - midiOf(b));
  const pairs = pairsOf(sorted.map(midiOf)).sort((a, b) => b.semis - a.semis);
  const [on, setOn] = useState<Pair | null>(null);
  const n = sorted.length;
  const gap = Math.min(92, 520 / n);
  const x = (m: number) => 40 + sorted.findIndex((p) => midiOf(p) === m) * gap;
  const lift = (p: Pair) => 16 + (Math.abs(x(p.high) - x(p.low)) / gap) * 26;
  const H = 30 + (n - 1) * 26 + 34;
  const W = 80 + (n - 1) * gap;
  const found = ORDER.map((t) => ({ t, k: pairs.filter((p) => p.tension === t).length })).filter(({ k }) => k);
  return (
    <div className="tc-xray">
      <svg viewBox={`0 0 ${W} ${H}`} style={{ maxWidth: W * 1.1 }} role="group" aria-label="המרווחים שבתוך האקורד">
        {pairs.map((p) => {
          const [a, b, base] = [x(p.low), x(p.high), H - 34];
          const d = `M ${a} ${base} C ${a} ${base - lift(p) * 1.25}, ${b} ${base - lift(p) * 1.25}, ${b} ${base}`;
          const same = on?.low === p.low && on?.high === p.high;
          return (
            <g key={`${p.low}-${p.high}`} className={`tc-arc ${p.tension}${on && !same ? " off" : ""}`} role="button" tabIndex={0} aria-label={`${semiHe(p.semis)}, ${TENSION_HE[p.tension]}`}
              onClick={() => { setOn(p); void playNote([p.low, p.high]); }}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOn(p); void playNote([p.low, p.high]); } }}>
              <path className="hit" d={d} />
              <path d={d} />
            </g>
          );
        })}
        {sorted.map((p) => (
          <g key={midiOf(p)} className="tc-node" onClick={() => void playNote(midiOf(p))}>
            <circle cx={x(midiOf(p))} cy={H - 30} r="6" />
            <text x={x(midiOf(p))} y={H - 6} textAnchor="middle">{nameHeOf(p)}</text>
          </g>
        ))}
      </svg>
      <p className="tc-key" dir="rtl">
        {found.map(({ t, k }) => (
          <span key={t} className={`tc-chip ${t}`}>{TENSION_HE[t]}{k > 1 && <b> ×{k}</b>}</span>
        ))}
      </p>
      <p className="tc-about" aria-live="polite">{on ? `${semiHe(on.semis)}: ${TENSION_HE[on.tension]}` : "הקישו על קשת כדי לשמוע את המרווח שלה."}</p>
    </div>
  );
}
