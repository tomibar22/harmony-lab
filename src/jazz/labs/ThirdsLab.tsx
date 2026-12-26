import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { spell } from "../../twentieth/engine/scales";
import { showSymbol } from "../../twentieth/engine/symbols";
import { MusicView } from "../../twentieth/View";
import { Wheel } from "../../twentieth/Wheel";
import { Rich } from "../../workbook/Rich";
import { midiOf, nameHeOf } from "../../workbook/pitch";
import { FOUR_ROOTS, thirdsMusic } from "../engine/build";

/** One shape goes up in minor thirds, over any of the four dominants that share its scale. */
export function ThirdsLab() {
  const [k, setK] = useState(0);
  const player = usePlayer();
  const music = useMemo(() => thirdsMusic(k), [k]);
  const scale = spell(`${FOUR_ROOTS[k]}4`, "octatonic");
  const pcs = scale.map((p) => midiOf(p) % 12);
  return (
    <Widget title="פריסה שעולה ונשארת אותו אקורד">
      <Levels name="הדומיננטה" labels={FOUR_ROOTS.map((x) => showSymbol(`${x}7b9`))} at={k} onPick={(i) => { player.stop(); setK(i); }} />
      <div className="tc-duo">
        <Wheel order="chromatic" marks={pcs} at={pcs[0]} label="שמונת הצלילים של הסולם המוקטן" />
        <MusicView music={music} player={player} about label="ארבע פריסות במרחק טרצה קטנה" />
      </div>
      <p className="cp-note" aria-live="polite"><Rich text={`*הסולם:* ${scale.map(nameHeOf).join(", ")}. החליפו דומיננטה, ותראו שהצלילים בגלגל לא משתנים. רק נקודת ההתחלה זזה.`} /></p>
    </Widget>
  );
}
