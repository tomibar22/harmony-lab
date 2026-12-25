import { ReactNode, useMemo } from "react";
import { CellTone, PVoice, Passage, gridOf } from "../components/Passage";
import { PlayButton, usePlayer } from "../components/ui";
import { words, note } from "../workbook/notes";
import { passageSeq } from "../workbook/passage";
import { SpelledPitch, findKey } from "../workbook/pitch";
import { Line } from "./workbook/lineLogic";

/** Whole notes at a singing pace: a note a second, or a little less. */
export const LINE_BPM = 240;

/** One voice in whole notes and without barlines: no beat is stronger. */
export const lineVoice = (notes: (SpelledPitch | null)[], low?: boolean): PVoice[] => [
  { staff: low ? 1 : 0, notes: notes.map((p) => ({ p, dur: 4 })) },
];

export const lineSeq = (notes: (SpelledPitch | null)[], low?: boolean) => {
  const v = lineVoice(notes, low);
  return passageSeq(v, gridOf(v).onsets);
};

/** A single line on the page, with its play button. "r" in the text of the
 *  line is an empty place. */
export function LineView({
  line,
  tones,
  caption,
  extra,
  activeCol,
  onTap,
  silent,
  label = "קו בקול אחד",
}: {
  line: Line;
  tones?: (CellTone | null)[];
  caption?: ReactNode;
  extra?: ReactNode;
  activeCol?: number | null;
  onTap?: (col: number) => void;
  /** no play button yet: the exercise asks which line was heard */
  silent?: boolean;
  label?: string;
}) {
  const player = usePlayer();
  const key = findKey(...line.key);
  const notes = useMemo(() => words(line.line).map((t) => (t === "r" ? null : note(t))), [line.line]);
  const voices = useMemo(() => lineVoice(notes, line.low), [notes, line.low]);
  const seq = useMemo(() => lineSeq(notes, line.low), [notes, line.low]);
  return (
    <div className="pv">
      {caption && <div className="wb-solution-label">{caption}</div>}
      <Passage
        voices={voices}
        tight
        keySig={key.vex}
        tones={tones && [tones]}
        highlight={player.index}
        activeCol={activeCol}
        onTap={onTap ? ({ col }) => onTap(col) : undefined}
        label={`${label}, ${key.nameHe}, ${notes.length} צלילים`}
      />
      {!silent && (
        <div className="wb-actions">
          <PlayButton ghost label="השמעה" player={player} events={seq} bpm={LINE_BPM} />
          {extra}
        </div>
      )}
    </div>
  );
}
