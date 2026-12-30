import type { Version } from "../lesson";
import { moveOctave } from "../engine/arrange";
import { GRACE, GRACE_HE, ODE, ODE_HE } from "../tunes";

const cut = (l: string) => l.split("|").slice(0, 4).join("|");
const S = cut(ODE.s), A = cut(ODE.a), T = cut(ODE.t), B = cut(ODE.b);
const v = (label: string, parts: Version["parts"], note: string): Version => ({ label, meter: [4, 4], bpm: 88, sig: 2, credit: ODE_HE, parts, note });

export const SOLO: Version[] = [
  v("סולן מכוסה", [
      { inst: "vn", name: "כינור סולו", solo: true, s: `mf ${moveOctave(S, -1)}` },
      { inst: "cl", s: `mf ${moveOctave(A, -1)}` }, { inst: "bn", s: `mf ${moveOctave(A, -1)}` }, { inst: "hn", s: `mf ${T}` },
      { inst: "va", s: `mf ${T}` }, { inst: "vc", s: `mf ${B}` }],
    "כינור סולו נמוך, *F#4–A4*, והליווי בדיוק באותו אזור, במצו־פורטה, בקלרינט, בסון, קרן וויולה. *הסולן נעלם*: הוא כלי אחד מול קבוצה שלמה, באותו מקום."),
  v("סולן ברור", [
      { inst: "vn", name: "כינור סולו", solo: true, s: `mf ${S}` },
      { inst: "va", s: `p ${T}` }, { inst: "vc", s: `[pizz] p ${B}` }, { inst: "cb", s: `[pizz] p ${moveOctave(B, -1)}` }],
    "הסולן *אוקטבה למעלה*, באזור השר שלו, והליווי *מתחתיו ובשקט*: ויולות מחזיקות, ובס בפיציקטו. עכשיו כינור אחד נשמע בבירור מעל כלי קשת."),
  v("צ׳לו סולו", [
      { inst: "vc", name: "צ׳לו סולו", solo: true, s: `mf ${moveOctave(S, -1)}` },
      { inst: "fl", s: `p ${A}` }, { inst: "cl", s: `p ${moveOctave(T, 1)}` }, { inst: "cb", s: `[pizz] p ${moveOctave(B, -1)}` }],
    "צ׳לו סולו באזור הטנור. הליווי *עוקף אותו*: חליל וקלרינט מעליו, ובס בפיציקטו מתחתיו. האזור של הסולן נשאר ריק בשבילו."),
];

const G = GRACE.s;
export const VOICE: Version[] = [
  { label: "קול ותזמורת", meter: [3, 4], bpm: 72, sig: 1, credit: GRACE_HE, parts: [
      { inst: "choir", name: "קול", s: `mf ${moveOctave(G, -1)}` },
      { inst: "vn", name: "כינורות", s: `[sord] pp ${GRACE.a}` }, { inst: "va", s: `[sord] pp ${GRACE.t}` }, { inst: "vc", s: `[sord] pp ${GRACE.b}` }],
    note: "קול מעל כלי קשת עם סורדינה. הליווי *מעל ומתחת* לקול, ולא באותו גובה, ושקט מאוד. מילים צריכות מקום, אחרת לא שומעים אותן." },
];
