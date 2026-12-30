import type { Version } from "../lesson";
import { arrange, bars } from "../engine/arrange";
import { ODE, ODE_HE } from "../tunes";

const FOUR = bars(ODE, 0, 4);

/** The same four bars, by each family alone, and then all of them. */
export const FAMILIES: Version[] = [
  { label: "כלי קשת", credit: ODE_HE, ...arrange(FOUR, { s: [{ inst: "vn", dyn: "mf" }], a: [{ inst: "vn", dyn: "mf" }], t: [{ inst: "va", dyn: "mf" }], b: [{ inst: "vc", dyn: "mf" }, { inst: "cb", oct: -1, dyn: "mf" }] }),
    note: "כינורות I ו־II, ויולות, צ׳לו, וקונטרבסים שמכפילים את הצ׳לו אוקטבה נמוך. *צבע אחד, חלק ורציף,* כי כולם מנגנים באותה דרך: קשת על מיתר." },
  { label: "כלי עץ", credit: ODE_HE, ...arrange(FOUR, { s: [{ inst: "fl", dyn: "mf" }], a: [{ inst: "ob", dyn: "mf" }], t: [{ inst: "cl", dyn: "mf" }], b: [{ inst: "bn", dyn: "mf" }] }),
    note: "חליל, אבוב, קלרינט ובסון. ארבעה כלים, *ארבעה צבעים שונים*: כל קול נשמע לחוד. הקישו על שם של כלי כדי לשמוע אותו לבד." },
  { label: "כלי מתכת", credit: ODE_HE, ...arrange(FOUR, { s: [{ inst: "tpt", dyn: "mf" }], a: [{ inst: "hn", dyn: "mf" }], t: [{ inst: "tbn", dyn: "mf" }], b: [{ inst: "tba", dyn: "mf" }] }),
    note: "חצוצרה, קרן, טרומבון וטובה. אותם צלילים, ופתאום *טקס*: כלי המתכת נשמעים חגיגיים גם כשהם מנגנים בשקט." },
  { label: "כולם יחד", credit: ODE_HE, ...arrange(FOUR, {
      s: [{ inst: "fl", dyn: "f" }, { inst: "ob", dyn: "f" }, { inst: "tpt", dyn: "f" }, { inst: "vn", dyn: "f" }],
      a: [{ inst: "cl", dyn: "f" }, { inst: "hn", dyn: "f" }, { inst: "vn", dyn: "f" }],
      t: [{ inst: "bn", dyn: "f" }, { inst: "tbn", dyn: "f" }, { inst: "va", dyn: "f" }],
      b: [{ inst: "bn", dyn: "f" }, { inst: "tba", dyn: "f" }, { inst: "vc", dyn: "f" }, { inst: "cb", oct: -1, dyn: "f" }],
    }),
    note: "כל משפחה מכפילה את האחרות, בפורטה. כך נראית *פרטיטורה*: כלי העץ למעלה, אחריהם כלי המתכת, וכלי הקשת למטה. כל צליל של המנגינה מנוגן עכשיו בארבעה צבעים בבת אחת." },
];

/** Four orchestras of four ages play the same bars. */
export const AGES: Version[] = [
  { label: "בארוק", credit: ODE_HE, ...arrange(FOUR, {
      s: [{ inst: "ob", dyn: "mf" }, { inst: "vn", dyn: "mf" }], a: [{ inst: "ob", dyn: "mf" }, { inst: "vn", dyn: "mf" }],
      t: [{ inst: "va", dyn: "mf" }], b: [{ inst: "bn", dyn: "mf" }, { inst: "vc", dyn: "mf" }, { inst: "cb", oct: -1, dyn: "mf" }],
    }),
    note: "תזמורת של המאה ה־18 המוקדמת: *כלי קשת*, ואבובים ובסון שמכפילים אותם. בתזמורת של באך או הנדל ישב גם צ׳מבלו, וחצוצרות וטימפני הצטרפו רק לימי חג." },
  { label: "קלאסי", credit: ODE_HE, ...arrange(FOUR, {
      s: [{ inst: "fl", dyn: "mf" }, { inst: "vn", dyn: "mf" }], a: [{ inst: "ob", dyn: "mf" }, { inst: "vn", dyn: "mf" }],
      t: [{ inst: "hn", dyn: "p" }, { inst: "va", dyn: "mf" }], b: [{ inst: "bn", dyn: "mf" }, { inst: "hn", oct: 1, dyn: "p" }, { inst: "vc", dyn: "mf" }, { inst: "cb", oct: -1, dyn: "mf" }],
    }),
    note: "התזמורת של היידן ומוצרט: *זוגות* של חלילים, אבובים, בסונים וקרנות, וכלי הקשת במרכז. הקרנות לא שרות כאן: הן מחזיקות את ההרמוניה ונותנות לה גוף." },
  { label: "רומנטי", credit: ODE_HE, ...arrange(FOUR, {
      s: [{ inst: "fl", dyn: "f" }, { inst: "ob", dyn: "f" }, { inst: "cl", dyn: "f" }, { inst: "tpt", dyn: "f" }, { inst: "vn", dyn: "f" }],
      a: [{ inst: "cl", dyn: "f" }, { inst: "hn", dyn: "f" }, { inst: "vn", dyn: "f" }],
      t: [{ inst: "hn", dyn: "f" }, { inst: "tbn", dyn: "f" }, { inst: "va", dyn: "f" }],
      b: [{ inst: "bn", dyn: "f" }, { inst: "tbn", dyn: "f" }, { inst: "tba", dyn: "f" }, { inst: "vc", dyn: "f" }, { inst: "cb", oct: -1, dyn: "f" }],
    }),
    note: "מבטהובן והלאה: *טרומבונים וטובה* מצטרפים, והקרנות כבר שרות מנגינות. כל קול מוכפל בכמה צבעים." },
  { label: "סוף המאה ה־19", credit: ODE_HE, ...arrange(FOUR, {
      s: [{ inst: "picc", oct: 1, dyn: "ff" }, { inst: "fl", dyn: "ff" }, { inst: "ob", dyn: "ff" }, { inst: "cl", dyn: "ff" }, { inst: "tpt", dyn: "ff" }, { inst: "vn", dyn: "ff" }, { inst: "vn", oct: -1, dyn: "ff", name: "כינור II" }],
      a: [{ inst: "ob", dyn: "ff" }, { inst: "cl", dyn: "ff" }, { inst: "hn", dyn: "ff" }, { inst: "tpt", dyn: "ff" }],
      t: [{ inst: "hn", dyn: "ff" }, { inst: "tbn", dyn: "ff" }, { inst: "va", dyn: "ff" }],
      b: [{ inst: "bn", dyn: "ff" }, { inst: "cbn", oct: -1, dyn: "ff" }, { inst: "tbn", dyn: "ff" }, { inst: "tba", dyn: "ff" }, { inst: "vc", dyn: "ff" }, { inst: "cb", oct: -1, dyn: "ff" }],
    }),
    note: "התזמורת של מאהלר ושטראוס: פיקולו וקונטרבסון בקצוות, ארבע קרנות ויותר, והרבה כלים על כל קו. *המנגינה עולה לאוקטבה של הפיקולו, והבס יורד לאוקטבה של הקונטרבסון*: התזמורת מתרחבת גם לגובה." },
];

/** One tune, two scores: as it sounds, and as the players read it. */
export const READING: Version[] = [
  { label: "קלרינט, קרן וחצוצרה", credit: ODE_HE, ...arrange(bars(ODE, 0, 2), { s: [{ inst: "tpt", dyn: "mf" }], a: [{ inst: "cl", dyn: "mf" }], t: [{ inst: "hn", dyn: "mf" }], b: [{ inst: "vc", dyn: "mf" }] }),
    note: "החליפו בין *צליל נשמע* ל*צליל כתוב*. החצוצרה והקלרינט (ב־B♭) כתובים טון אחד גבוה, והקרן (ב־F) קווינטה גבוה. גם סימן ההיתק שלהם משתנה. הצ׳לו לא זז: הוא כותב מה שנשמע." },
];
