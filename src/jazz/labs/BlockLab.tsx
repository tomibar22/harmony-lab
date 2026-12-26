import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { MusicView } from "../../twentieth/View";
import { Rich } from "../../workbook/Rich";
import { Block, PHRASES, blockMusic } from "../engine/build";

const HOW: { id: Block; he: string; say: string }[] = [
  { id: "melody", he: "מנגינה", say: "רק הקו והבס. שימו לב אילו צלילים שייכים לאקורד ואילו רק עוברים." },
  { id: "close", he: "צפוף", say: "ארבעה קולות בתוך אוקטבה. צלילי האקורד מקבלים סקסטה, כל השאר מקבלים מוקטן." },
  { id: "octave", he: "עם הכפלה", say: "יד שמאל מכפילה את המנגינה אוקטבה מתחת. זה הצליל של ג'ורג' שירינג." },
  { id: "drop2", he: "drop 2", say: "הקול השני מלמעלה ירד אוקטבה ליד שמאל. אותם צלילים, והרבה יותר אוויר." },
];

/** One melody, and four ways for the hands to follow it. */
export function BlockLab() {
  const [p, setP] = useState(0);
  const [k, setK] = useState(0);
  const player = usePlayer();
  const music = useMemo(() => blockMusic(p, HOW[k].id), [p, k]);
  return (
    <Widget title="מנגינה שגוררת אקורדים">
      <Levels name="המשפט" labels={PHRASES.map((x) => x.he)} at={p} onPick={(i) => { player.stop(); setP(i); }} />
      <Levels name="הידיים" labels={HOW.map((x) => x.he)} at={k} onPick={(i) => { player.stop(); setK(i); }} />
      <MusicView music={music} player={player} label={`המנגינה, ${HOW[k].he}`} />
      <p className="cp-note" aria-live="polite"><Rich text={`*${HOW[k].he}.* ${HOW[k].say}`} /></p>
    </Widget>
  );
}
