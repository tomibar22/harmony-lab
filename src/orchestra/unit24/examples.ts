import type { Version } from "../lesson";
import { arrange, bars } from "../engine/arrange";
import { ODE, ODE_HE } from "../tunes";

const FOUR = bars(ODE, 0, 4);
export const BAND: Version[] = [
  { label: "תזמורת", credit: ODE_HE, ...arrange(FOUR, {
      s: [{ inst: "fl", dyn: "mf" }, { inst: "vn", dyn: "mf" }], a: [{ inst: "cl", dyn: "mp" }, { inst: "vn", dyn: "mf" }],
      t: [{ inst: "hn", dyn: "mp" }, { inst: "va", dyn: "mf" }], b: [{ inst: "bn", dyn: "mp" }, { inst: "vc", dyn: "mf" }, { inst: "cb", oct: -1, dyn: "mf" }] }),
    note: "תזמורת סימפונית קטנה: כלי הקשת הם הבסיס, וכלי הנשיפה מוסיפים צבע." },
  { label: "תזמורת נשיפה", credit: ODE_HE, ...arrange(FOUR, {
      s: [{ inst: "fl", dyn: "mf" }, { inst: "cl", dyn: "mf", name: "קלרינט I" }, { inst: "tpt", dyn: "mp" }],
      a: [{ inst: "cl", dyn: "mf", name: "קלרינט II" }, { inst: "asax", dyn: "mp" }],
      t: [{ inst: "tsax", dyn: "mp" }, { inst: "hn", dyn: "mp" }, { inst: "tbn", dyn: "mp" }],
      b: [{ inst: "bcl", dyn: "mf" }, { inst: "bn", dyn: "mp" }, { inst: "tba", oct: -1, dyn: "mf" }] }),
    note: "אותם ארבעה קולות, *בלי כלי קשת*. הקלרינטים, שבתזמורת נשיפה יש מהם הרבה, לוקחים את מקום הכינורות. הסקסופונים ממלאים את האמצע, ובס קלרינט, בסון וטובה מחזיקים את הבס." },
];
