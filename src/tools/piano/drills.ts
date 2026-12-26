/** The progressions to play, from three plain chords to chromatic ones, and
 *  the outlines of a few well-known pieces and basses. All in degrees, so that
 *  every key is as near as any other. */

import { Key, Mode, keyOf } from "../../workbook/pitch";
import { MODULATIONS } from "./modulations";

export type Drill = {
  id: string;
  name: string;
  /** what to listen to or to feel in the hand */
  say: string;
  major?: string;
  minor?: string;
  /** after the pivot: how many fifths away, and in which mode */
  to?: Partial<Record<Mode, { by: number; mode: Mode }>>;
  sequence?: boolean;
  /** stops in the middle: no ending */
  open?: boolean;
  /** the chord tone it opens with on top, when it was thought out from there: 0 the root, 1 the third, 2 the fifth */
  pos?: 0 | 1 | 2;
  /** the key it is known in */
  home?: { sharps: number; mode: Mode };
};
export type Topic = { name: string; drills: Drill[] };

export const TOPICS: Topic[] = [
  {
    name: "משולשים",
    drills: [
      { id: "three", name: "שלושה אקורדים", say: "בין I ל־IV ובין V ל־I יש צליל משותף, והוא נשאר במקום. בין IV ל־V אין, והיד יורדת כשהבס עולה.", major: "I IV V I", minor: "i iv V i" },
      { id: "thirds", name: "הבס יורד בטרצות", say: "כשהבס זז בטרצה נשארים שני צלילים. רק אצבע אחת זזה.", major: "I vi IV ii V I", minor: "i VI iv V i" },
      { id: "deceptive", name: "סיום מטעה", say: "הצליל המוביל עולה לטוניקה גם כשהבס הולך למקום אחר, ואז הטרצה של האקורד החדש מוכפלת.", major: "I IV V vi ii V I", minor: "i iv V VI iv V i" },
      { id: "plagal", name: "סיום פלגלי", say: "IV נפתר ל־I בלי צליל מוביל. הטוניקה מוחזקת לאורך כל הסיום.", major: "I vi iii IV I", minor: "i VI iv i" },
    ],
  },
  {
    name: "היפוך ראשון",
    drills: [
      { id: "song", name: "הבס נעשה מנגינה", say: "ההיפוכים מחליפים קפיצות בצעדים. נגנו קודם את הבס לבד.", major: "I V6 I ii6 V I", minor: "i V6 i ii°6 V i" },
      { id: "exchange", name: "חילוף קולות", say: "בין I ל־I6 הבס עולה בצעדים. נסו לענות לו למעלה באותם צלילים, בכיוון ההפוך.", major: "I vii°6 I6 IV V I", minor: "i vii°6 i6 iv V i" },
      { id: "sixths", name: "שרשרת סקסטות", say: "הבס יורד בצעדים. היד מחליפה צורה מאקורד לאקורד, כדי לא לרדת איתו באוקטבות.", major: "I V6 IV6 iii6 ii6 V I", minor: "i v6 iv6 V i" },
    ],
  },
  {
    name: "סקוונצות",
    drills: [
      { id: "fifths", name: "קווינטות יורדות", say: "כל זוג אקורדים חוזר סקונדה נמוך יותר. אחרי שני זוגות היד כבר יודעת.", sequence: true, major: "I IV vii° iii vi ii V I", minor: "i iv VII III VI ii° V i" },
      { id: "fifths6", name: "קווינטות יורדות, אחד בהיפוך", say: "אותה סקוונצה, ובס רך יותר: כל אקורד שני בהיפוך ראשון.", sequence: true, major: "I IV6 vii° iii6 vi ii6 V I", minor: "i iv6 VII III6 VI ii°6 V i" },
      { id: "rising", name: "עולה בסקונדות", say: "הדגם I-IV עולה בכל פעם בצעד. הקפידו שהיד לא תטפס איתו.", sequence: true, major: "I IV ii V iii vi ii V I" },
      { id: "falling3", name: "יורד בטרצות", say: "הדגם I-V יורד בכל פעם בטרצה. עם ההיפוכים הבס יורד סולם שלם.", sequence: true, major: "I V6 vi iii6 IV I6 ii V I" },
    ],
  },
  {
    name: "השהיות",
    drills: [
      { id: "sus4", name: "4-3", say: "האצבע שמחזיקה את הטוניקה מאחרת, ויורדת לצליל המוביל רק כשהבס כבר חיכה לה.", major: "I IV V{4} V I", minor: "i iv V{4} V i" },
      { id: "sus9", name: "9-8", say: "הטוניקה כבר בבס, וצליל אחד עוד שייך ל־V. החזיקו אותו, ואז רדו.", major: "I IV V I{9} I", minor: "i iv V i{9} i" },
      { id: "sus7", name: "שרשרת 7-6", say: "הבס יורד, אצבע אחת תמיד מאחרת אחריו. כל פתרון מכין כבר את ההשהיה הבאה.", sequence: true, major: "I IV6{7} IV6 iii6{7} iii6 ii6{7} ii6 V I" },
    ],
  },
  {
    name: "היפוך שני",
    drills: [
      { id: "cad", name: "קוורט־סקסט קדנציאלי", say: "הבס כבר על הדומיננטה, ושתי אצבעות עוד מאחרות. הן יורדות יחד בצעד.", major: "I ii6 Cad64 V I", minor: "i ii°6 Cad64 V i" },
      { id: "pass64", name: "קוורט־סקסט עובר", say: "הבס עולה בשלושה צעדים, ובאמצע אקורד שרק עובר.", major: "I V64 I6 IV Cad64 V7 I", minor: "i V64 i6 iv Cad64 V7 i" },
      { id: "pedal", name: "על בס מוחזק", say: "הבס לא זז. שתי אצבעות עולות לשכנות שלהן וחוזרות.", major: "I IV64 I V7 I", minor: "i iv64 i V7 i" },
    ],
  },
  {
    name: "הדומיננט־ספטאקורד",
    drills: [
      { id: "v7", name: "V7 ופתרונו", say: "שני צלילים מושכים: המוביל עולה, הספטימה יורדת.", major: "I IV V7 I", minor: "i iv V7 i" },
      { id: "v7vi", name: "V7 שלא מגיע הביתה", say: "אותם שני צלילים נפתרים כרגיל, ורק הבס מפתיע.", major: "I V7 vi IV V7 I", minor: "i V7 VI iv V7 i" },
      { id: "v7inv", name: "כל ההיפוכים", say: "בכל היפוך הבס הוא צליל אחר של אותו אקורד, ולכל אחד פתרון משלו. ב־V42 הספטימה בבס, והיא יורדת.", major: "I V65 I V43 I6 V42 I6 V7 I", minor: "i V65 i V43 i6 V42 i6 V7 i" },
    ],
  },
  {
    name: "עוד ספטאקורדים",
    drills: [
      { id: "ii7", name: "ii7 לפני V", say: "הספטימה של ii7 כבר ביד מהאקורד הקודם. היא נשארת, ואז יורדת.", major: "I ii7 V7 I", minor: "i iiø7 V7 i" },
      { id: "ii65", name: "ii65", say: "אותו אקורד עם 4 בבס: הדרך הרגילה אל קדנציה.", major: "I vi ii65 V7 I", minor: "i VI iiø65 V7 i" },
      { id: "ii42", name: "הבס יורד רגע וחוזר", say: "הבס מוחזק ונעשה ספטימה, יורד לצליל המוביל וחוזר הביתה.", major: "I ii42 V65 I", minor: "i iiø42 V65 i" },
      { id: "sevenths", name: "סקוונצה בספטאקורדים", say: "בכל מעבר שתי אצבעות נשארות ושתיים יורדות. הספטימה של אקורד אחד הייתה הטרצה של הקודם.", sequence: true, major: "I IV7 viiø7 iii7 vi7 ii7 V7 I", minor: "i iv7 VII7 III7 VI7 iiø7 V7 i" },
    ],
  },
  {
    name: "vii°7",
    drills: [
      { id: "dim", name: "האקורד המוקטן ופתרונו", say: "ארבעה צלילים, וכולם רוצים לזוז בצעד. שימו לב לטרצה המוכפלת באקורד שאחריו.", major: "I vii°7 I IV V I", minor: "i vii°7 i iv V i" },
      { id: "dim2", name: "ובהיפוכים", say: "אותם ארבעה קלידים, בס אחר, ואותם פתרונות.", minor: "i vii°65 i6 iv Cad64 V7 i", major: "I vii°65 I6 IV Cad64 V7 I" },
    ],
  },
  {
    name: "דומיננטות משניות",
    drills: [
      { id: "vofv", name: "הדומיננטה של הדומיננטה", say: "צליל אחד מוגבה הופך את ii לאקורד שמוביל אל V.", major: "I vi V7/V V7 I", minor: "i VI V7/V V7 i" },
      { id: "vofii", name: "שרשרת", say: "כל אקורד הוא הדומיננטה של הבא. הצליל המוביל של האחד יורד ונעשה הספטימה של הבא.", major: "I V7/vi V7/ii V7/V V7 I" },
      { id: "chrombass", name: "בס כרומטי עולה", say: "הצליל המוביל בבס, ולכן הבס עולה בחצאי טון.", major: "I V65/ii ii V65/iii iii IV V7 I", minor: "i i6 V65/iv iv V65/V V i" },
      { id: "dimsec", name: "vii°7 משניים", say: "אותו בס, ובמקום V65 אקורד מוקטן: מתוח יותר, ורק אצבע אחת משתנה.", major: "I vii°7/ii ii ii6 vii°7/V V I", minor: "i i6 vii°7/iv iv vii°7/V V i" },
    ],
  },
  {
    name: "צבעים כרומטיים",
    drills: [
      { id: "neap", name: "האקורד הנפוליטני", say: "הבס כמו ב־iv, ובמקום הקווינטה צליל אחד גבוה ומפתיע. הוא יורד אל הצליל המוביל.", minor: "i ♭II6 V7 i", major: "I ♭II6 V7 I" },
      { id: "neap64", name: "נפוליטני וקוורט־סקסט", say: "ה־6/4 ממלא את הדרך: הצליל המונמך יורד בשני צעדים.", minor: "i iv ♭II6 Cad64 V7 i" },
      { id: "aug", name: "סקסטה מוגדלת", say: "שני צלילים בחצי טון מהדומיננטה, מלמטה ומלמעלה, ושניהם נפתחים אליה.", minor: "i iv6 It6 V i", major: "I vi It6 V I" },
      { id: "ger", name: "גרמנית וצרפתית", say: "הגרמנית נשמעת כמו דומיננט־ספטאקורד, ונפתרת דרך 6/4.", minor: "i VI Ger65 Cad64 V7 i", major: "I IV6 Ger65 Cad64 V7 I" },
      { id: "mix", name: "צל של מינור", say: "אצבע אחת יורדת בחצי טון, והאור משתנה.", major: "I V7/IV IV iv I" },
    ],
  },
  ...MODULATIONS,
  {
    name: "בסים ויצירות",
    drills: [
      { id: "folia", name: "לה פוליה", say: "בס ספרדי שמאות מלחינים כתבו עליו וריאציות, מהבארוק ועד רחמנינוב.", minor: "i V i VII III VII i V i", home: { sharps: -1, mode: "minor" } },
      { id: "lament", name: "בס הקינה", say: "הבס יורד מהטוניקה אל הדומיננטה. בגרסה הזאת חצי טון אחרי חצי טון.", minor: "i V6 v6 IV6 iv6 V", open: true, home: { sharps: -2, mode: "minor" } },
      { id: "canon", name: "פכלבל, קנון", say: "שמונה אקורדים שחוזרים 28 פעמים.", major: "I V vi iii IV I IV V", open: true, home: { sharps: 2, mode: "major" } },
      { id: "bach", name: "באך, הפרלוד בדו מז'ור", say: "11 התיבות הראשונות, אקורד לתיבה. נגנו אותן ביד אחת, ואחר כך בפירוק.", major: "I ii42 V65 I vi6 V42/V V6 I42 vi7 V7/V V", open: true, home: { sharps: 0, mode: "major" } },
      { id: "moon", name: "בטהובן, אור ירח", say: "ארבע התיבות הראשונות: קינה בבס, נפוליטני, ושני צלילים שמאחרים.", minor: "i i42 VI ♭II6 V7 Cad64 V{4} V7 i", home: { sharps: 4, mode: "minor" } },
      { id: "chopin", name: "שופן, הפרלוד בדו מינור", say: "שתי התיבות הראשונות: אותה קדנציה פעמיים, פעם במינור, ופעם במז'ור שסקסטה מעליו.", minor: "i iv7 V7 i VI ♭II V7/VI VI", open: true, home: { sharps: -3, mode: "minor" } },
    ],
  },
];

export const DRILLS = TOPICS.flatMap((t) => t.drills);

/** A number of sharps that is on the page: seven at most, or the same keys by their other name. */
const wrap = (sharps: number) => (sharps > 7 ? sharps - 12 : sharps < -7 ? sharps + 12 : sharps);
/** The keys a drill lives in, first the home, then where a pivot leads. A home whose way
 *  would lead past seven sharps is written by its other name, so that the way stays legible. */
export function keysOf(d: Drill, key: Key): Key[] {
  const to = d.to?.[key.mode];
  if (!to) return [key];
  const far = Math.abs(key.sharps + to.by) > 7 && Math.abs(key.sharps) >= 5;
  const home = far ? keyOf(key.sharps - 12 * Math.sign(key.sharps), key.mode) : key;
  return [home, keyOf(wrap(home.sharps + to.by), to.mode)];
}
export const textOf = (d: Drill, mode: Mode) => d[mode];

/* ================= the way through the keys ================= */

/** Counter-clockwise by fifths, every major key followed by its relative minor. */
export const TOUR: { sharps: number; mode: Mode }[] = [0, -1, -2, -3, -4, -5, 6, 5, 4, 3, 2, 1].flatMap((sharps) => [
  { sharps, mode: "major" as Mode },
  { sharps, mode: "minor" as Mode },
]);
/** The next key in which the drill can be played, and the next position of the hand. */
export function nextKey(d: Drill, at: { sharps: number; mode: Mode }): { sharps: number; mode: Mode } {
  const i = TOUR.findIndex((k) => k.sharps === at.sharps && k.mode === at.mode);
  for (let n = 1; n <= TOUR.length; n++) {
    const k = TOUR[(i + n) % TOUR.length];
    if (d[k.mode]) return k;
  }
  return at;
}
