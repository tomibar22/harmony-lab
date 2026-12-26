import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { showSymbol } from "../../twentieth/engine/symbols";
import { MusicView } from "../../twentieth/View";
import { Wheel, pcHe } from "../../twentieth/Wheel";
import { Rich } from "../../workbook/Rich";
import { guideMusic } from "../engine/build";
import { twoFiveOne } from "../engine/voicings";

const FORMS = ["הספטימה למעלה", "הטרצה למעלה"];

/** ii–V–I in any key: two inner voices that go down in turns. */
export function GuideLab() {
  const [home, setHome] = useState(0);
  const [form, setForm] = useState(0);
  const player = usePlayer();
  const syms = useMemo(() => twoFiveOne(home), [home]);
  const music = useMemo(() => guideMusic(home, form), [home, form]);
  const roots = [(home + 2) % 12, (home + 7) % 12, home];
  return (
    <Widget title="ii–V–I בכל סולם">
      <Levels name="איזה צליל למעלה" labels={FORMS} at={form} onPick={(i) => { player.stop(); setForm(i); }} />
      <div className="tc-duo">
        <Wheel path={roots} at={player.index === null ? null : roots[player.index]} onPick={(pc) => { player.stop(); setHome(pc); }} label="מעגל הקווינטות. הקשה על צליל בוחרת סולם" />
        <MusicView music={music} player={player} about label={`ii–V–I בסולם ${pcHe(home)}`} />
      </div>
      <p className="cp-note" aria-live="polite">
        <Rich text={`*${syms.map(showSymbol).join("–")}.* בכל מעבר קול אחד נשאר והשני יורד. ${form ? "הפעם הטרצה של הראשון למעלה, ולכן הקול התחתון מתחיל לרדת." : "הקול העליון יורד ראשון, ואחריו התחתון."} הקישו על צליל בגלגל כדי לעבור סולם.`} />
      </p>
    </Widget>
  );
}
