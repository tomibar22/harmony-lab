import { ReactNode, useMemo, useState } from "react";
import { Passage, gridOf } from "./Passage";
import { FigText, PlayButton, Widget, usePlayer } from "./ui";
import { LessonExample, readExample, tokens } from "./examples";
import { passageSeq } from "../workbook/passage";
import { findKey } from "../workbook/pitch";

type Tab = { he?: string; example: LessonExample; note?: string };

/** A widget with one notated example, or a few to choose from. */
export function ExampleWidget({
  title,
  tabs,
  play = "נגנו את הדוגמה",
  legend,
  width,
}: {
  title: string;
  tabs: Tab[];
  play?: string;
  legend?: ReactNode;
  width?: number;
}) {
  const player = usePlayer();
  const [at, setAt] = useState(0);
  const { example: x, note } = tabs[at];
  const read = useMemo(() => readExample(x), [x]);
  const seq = useMemo(() => passageSeq(read.voices, gridOf(read.voices).onsets), [read]);

  return (
    <Widget
      title={title}
      legend={legend}
      foot={
        <>
          {tabs.length > 1 && (
            <div className="tabs" role="tablist" style={{ direction: "rtl" }}>
              {tabs.map((t, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === at}
                  onClick={() => {
                    player.stop();
                    setAt(i);
                  }}
                >
                  <FigText text={t.he ?? ""} />
                </button>
              ))}
            </div>
          )}
          <PlayButton label={play} events={seq} bpm={x.bpm ?? 92} player={player} />
        </>
      }
    >
      <div style={{ maxWidth: width, marginInline: "auto" }}>
        <Passage
          key={at}
          voices={read.voices}
          keySig={findKey(...x.key).vex}
          keyChange={x.turn && { at: x.turn.at, keySig: findKey(...x.turn.key).vex }}
          meter={x.meter}
          bars={read.bars}
          numerals={tokens(x.rn)}
          numeralKeys={x.to && [x.key, ...x.to].map((k) => findKey(...k).nameHe)}
          figures={tokens(x.figs)?.map((f) => (f ? f.split("/") : null))}
          marks={x.words}
          brackets={x.brackets}
          tones={read.tones}
          fermatas={x.fermatas && gridOf(read.voices).onsets.map((_, c) => x.fermatas!.includes(c))}
          highlight={player.index}
          roomy
          tight={x.tight}
          clefs={x.clefs}
          excerpt={x.excerpt}
          label={x.label}
        />
      </div>
      {note && (
        <p className="w-note">
          <FigText text={note} />
        </p>
      )}
    </Widget>
  );
}
