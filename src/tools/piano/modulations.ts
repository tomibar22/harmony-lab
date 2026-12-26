/** Ways from one key to another. Every one opens at home, turns on a chord that
 *  both keys know, and closes with a full cadence in the new one.
 *
 *  The order inside a group is from the plain way to the rich one. */

import type { Drill } from "./drills";

type Group = { name: string; drills: Drill[] };

export const MODULATIONS: Group[] = [
  {
    name: "מודולציות לסולמות קרובים",
    drills: [
      /* to the dominant */
      { id: "tov", name: "חמישה אקורדים", say: "הדרך הקצרה. אקורד אחד שייך לשני הסולמות. נגנו אותו פעמיים בראש: פעם כאן, פעם שם.", major: "I V6 vi=ii V7 I", minor: "i V6 i=iv V7 i", to: { major: { by: 1, mode: "major" }, minor: { by: 1, mode: "minor" } } },
      { id: "m1", name: "הטוניקה נעשית ספטימה", say: "הבס מחזיק את הטוניקה, ומעליו נבנה V42 של הסולם החדש. הצליל שהיה בית נעשה ספטימה, והוא חייב לרדת.", major: "I V6 I=IV V42 I6 ii6 Cad64 V7 I", minor: "i V6 i=iv V42 i6 ii°6 Cad64 V7 i", pos: 1, to: { major: { by: 1, mode: "major" }, minor: { by: 1, mode: "minor" } } },
      { id: "m2", name: "רק אצבע אחת", say: "בין אקורד הציר ל־ii6 הבס לא זז, וגם שתי אצבעות נשארות. צליל אחד עולה בצעד, והסולם כבר אחר.", major: "I V65 I=IV ii6 Cad64 V I", minor: "i V65 i=iv ii°6 Cad64 V i", pos: 2, to: { major: { by: 1, mode: "major" }, minor: { by: 1, mode: "minor" } } },
      { id: "m3", name: "ישר אל הקדנציה", say: "הפתיחה מסתובבת סביב הטוניקה. אחרי הציר אין הכנה נוספת, רק קדנציה.", major: "I ii42 V65 I=IV Cad64 V V7 I", minor: "i iiø42 V65 i=iv Cad64 V V7 i", pos: 0, to: { major: { by: 1, mode: "major" }, minor: { by: 1, mode: "minor" } } },
      /* to the subdominant */
      { id: "m4", name: "הבית נעשה דומיננטה", say: "די להוסיף ספטימה מתחת לטוניקה, והיא כבר דומיננטה. הבס יורד איתה בצעדים.", major: "I V43 I=V V42 I6 ii6 Cad64 V I", pos: 2, to: { major: { by: -1, mode: "major" } } },
      { id: "m5", name: "בסיבוב, דרך vi", say: "הבס עולה בחצי טון והדומיננטה נפתרת קודם אל vi. הבית החדש מגיע רק בסוף.", major: "I V65 I=V vii°7/vi vi IV ii7 V7 I", pos: 2, to: { major: { by: -1, mode: "major" } } },
      { id: "m6", name: "בס שמטפס הביתה", say: "אחרי הציר הבס עולה בצעדים, צליל אחרי צליל, עד הטוניקה החדשה.", major: "I ii42 V65 I=V IV6 V65 I ii65 V V7 I", pos: 0, to: { major: { by: -1, mode: "major" } } },
      { id: "m7", name: "מעל בס מוחזק", say: "שלושה אקורדים מתחלפים מעל הטוניקה, והבס לא זז. בהמשך שימו לב לאצבעות שמאחרות: הן נשארות מהאקורד הקודם ורק אז נפתרות.", minor: "i iv64 vii°7{1} i=v VI{9} iiø65 Cad64{9} Cad64 V7 i", pos: 2, to: { minor: { by: -1, mode: "minor" } } },
      { id: "m8", name: "מ־v ל־V", say: "אקורד הציר הוא v הטבעי של הסולם החדש. הטרצה שלו עולה בחצי טון, והוא נעשה דומיננטה של ממש.", minor: "i V6 i=v V42 i6 iiø65 Cad64 V i", pos: 1, to: { minor: { by: -1, mode: "minor" } } },
      /* a third below */
      { id: "torel", name: "שישה אקורדים", say: "הדרך הקצרה. אותם סימני היתק, בית אחר. הכול תלוי בצליל המוביל החדש.", major: "I V7 I ii=iv V7 i", minor: "i V7 i iv=ii V7 I", to: { major: { by: 0, mode: "minor" }, minor: { by: 0, mode: "major" } } },
      { id: "m9", name: "הבס מטפס אל הקדנציה", say: "הטוניקה הישנה היא האקורד השלישי של הסולם החדש. הבס עולה ממנה בצעדים עד הדומיננטה.", major: "I V65 I=III ii°6 Cad64 V i", minor: "i V65 i=iii ii6 Cad64 V I", pos: 0, to: { major: { by: 0, mode: "minor" }, minor: { by: -1, mode: "major" } } },
      { id: "m11", name: "קווינטה עולה לסקסטה", say: "הבס מוחזק, ואצבע אחת עולה בצעד. זה כל המעבר, והטוניקה החדשה כבר כאן, בהיפוך.", major: "I V65 I=III i6 iiø65 V i", minor: "i V65 i=iii I6 ii65 V I", pos: 2, to: { major: { by: 0, mode: "minor" }, minor: { by: -1, mode: "major" } } },
      { id: "m12", name: "אותו צעד, פעמיים", say: "I, V43 ושוב I. ואז אותו דבר טרצה נמוך יותר, בבית החדש.", major: "I V43 I=III V43 i ii°6 Cad64 V i", minor: "i V43 i=iii V43 I ii6 Cad64 V I", pos: 2, to: { major: { by: 0, mode: "minor" }, minor: { by: -1, mode: "major" } } },
      /* a third above */
      { id: "m14", name: "בס יורד מ־IV", say: "הבס קופץ אל IV ויורד בצעדים אל הבית הישן. כשהוא מגיע, הבית הוא כבר האקורד השישי של הסולם החדש.", major: "I IV I6 V43 I=VI ii°6 Cad64 V i", minor: "i iv i6 V43 i=vi ii6 Cad64 V I", pos: 1, to: { major: { by: 1, mode: "minor" }, minor: { by: 0, mode: "major" } } },
      { id: "m16", name: "קודם מגיעים, אחר כך סוגרים", say: "הטוניקה החדשה נשמעת מיד אחרי הציר, ורק אז באה הקדנציה שמאשרת אותה.", minor: "i V43 i=vi V I ii6 Cad64 V I", pos: 1, to: { minor: { by: 0, mode: "major" } } },
      /* a step above, a step below */
      { id: "m17", name: "דרך vii הטבעי", say: "הטוניקה הישנה היא VII של המינור הטבעי. אחריה iv6, ורק אז הדומיננטה עם הצליל המוביל. הסיום הראשון מטעה, השני אמיתי.", major: "I V43 I=VII iv6 V VI iiø65 V i", pos: 1, to: { major: { by: -1, mode: "minor" } } },
      { id: "m18", name: "הבס עולה בחצי טון", say: "הטוניקה זזה בחצי טון ונעשית הצליל המוביל של הבית החדש. מעליה אקורד מוקטן.", major: "I V6 I=VII vii°7 i ii°6 Cad64 V i", pos: 1, to: { major: { by: -1, mode: "minor" } } },
      { id: "m19", name: "שני צירים ברצף", say: "גם I וגם האקורד שאחריו שייכים לשני הסולמות. קשה לומר באיזה רגע עברנו.", major: "I ii42 V65 I=VII i6 iiø65 Cad64 V i", pos: 1, to: { major: { by: -1, mode: "minor" } } },
      { id: "m20", name: "הבס יורד רגע וחוזר", say: "הבית הישן נעשה ii. הבס שלו מתחלף בספטימה, יורד לצליל המוביל ומגיע הביתה.", minor: "i V6 i=ii ii42 V65 I ii65 V I", pos: 1, to: { minor: { by: 1, mode: "major" } } },
      { id: "m21", name: "אצבע אחת מעל ii", say: "הבס מוחזק וצליל אחד עולה: ii הופך ל־vii°6. משם הבס מטפס עד הדומיננטה.", minor: "i V65 i=ii vii°6 I6 ii6 Cad64 V I", pos: 2, to: { minor: { by: 1, mode: "major" } } },
      { id: "m22", name: "ציר בהיפוך", say: "הפעם אקורד הציר הוא i6. הבס שלו נשאר ונעשה ספטימה של V42.", minor: "i V43 i6=ii6 V42 I6 ii6 Cad64 V I", pos: 1, to: { minor: { by: 1, mode: "major" } } },
    ],
  },
  {
    name: "מודולציות דרך הנפוליטני",
    drills: [
      { id: "n1", name: "הנפוליטני נעשה בית", say: "♭II6 נשמע כאן כמו תמיד, אבל במקום לחזור הוא נעשה טוניקה בעצמו.", minor: "i V6 i ♭II6=I6 ii65 V I", pos: 1, to: { minor: { by: -2, mode: "major" } } },
      { id: "n2", name: "אחרי סיום מטעה", say: "הסיום המטעה כבר מרחיק מהבית, ומ־VI הנפוליטני נמצא במרחק צעד.", minor: "i V7 VI ♭II6=I6 ii65 V I", pos: 1, to: { minor: { by: -2, mode: "major" } } },
      { id: "n16", name: "VI נעשה דומיננטה", say: "הסיום המטעה נוחת על VI, והוא ה־V של הנפוליטני. משם הביתה הדרך רגילה.", minor: "i V6 i V7 VI=V vi42 ii65 V I", pos: 1, to: { minor: { by: -2, mode: "major" } } },
      { id: "n3", name: "הנפוליטני נעשה IV6", say: "הבס עולה בצעדים עד הנפוליטני, וחוזר צעד אחד אל הקוורט־סקסט של הבית החדש.", minor: "i vii°6 i6 ♭II6=IV6 Cad64 V7 I", pos: 1, to: { minor: { by: -1, mode: "major" } } },
      { id: "n4", name: "הנפוליטני נעשה VI6", say: "הפתיחה עומדת על בס אחד. אחרי הציר הבס יורד בצעדים אל הדומיננטה, עם צליל אחד שמאחר בדרך. גם הסיום המטעה בסוף הוא חלק מהמסע.", minor: "i iv64 vii°7{1} i ♭II6=VI6 v6 iiø43{7} iiø43 V VI iv V V7 i", pos: 1, to: { minor: { by: -1, mode: "minor" } } },
      { id: "n5", name: "III6 נעשה נפוליטני", say: "הבס יורד בסולם הטבעי, ואז עולה בחצאי טון: אקורד רגיל בבית הישן הוא הנפוליטני של החדש. לפני הסיום מחכה סקסטה צרפתית.", minor: "i v6 VI III6=♭II6 vii°7/V i64 Fr43 V i", pos: 1, to: { minor: { by: 2, mode: "minor" } } },
      { id: "n6", name: "I6 נעשה נפוליטני", say: "I6 של מז'ור הוא הנפוליטני של הסולם שמתחתיו בחצי טון. משם הבס מטפס בחצאי טון אל הדומיננטה.", major: "I vii°6 I6=♭II6 vii°7/V Cad64 V7 i", pos: 1, to: { major: { by: 2, mode: "minor" } } },
    ],
  },
  {
    name: "מודולציות לסולמות רחוקים",
    drills: [
      { id: "f6", name: "הדומיננטה נעשית IV6", say: "אין כאן אף אקורד כרומטי עד V65, ובכל זאת הגענו רחוק. הבס עולה בצעדים אל הבית החדש.", major: "I V43 I6 V6=IV6 V65 I ii65 V V7 I", pos: 0, to: { major: { by: 2, mode: "major" } } },
      { id: "f7a", name: "הדומיננטה נעשית IV", say: "הבס של V מוחזק ונעשה ספטימה של V42.", major: "I V6 I V=IV V42 I6 ii65 V I", pos: 1, to: { major: { by: 2, mode: "major" } } },
      { id: "f7b", name: "אותו ציר, סיום אחר", say: "אחרי הציר באה הטוניקה החדשה מיד, בהיפוך, והקדנציה רחבה יותר.", major: "I V6 I V=IV I6 IV Cad64 V I", pos: 1, to: { major: { by: 2, mode: "major" } } },
      { id: "f8", name: "הבס יורד עד הקדנציה", say: "IV6 הוא V6 של הבית החדש. אחרי הפתרון הבס יורד בצעדים, צליל לכל אקורד.", major: "I V6 I IV6=V6 V65 I I42 IV6 I64 ii65 V V7 I", pos: 1, to: { major: { by: -2, mode: "major" } } },
      { id: "f9", name: "הבס יורד בחצי טון", say: "כאן אין אקורד משותף רגיל. הבס של I6 יורד בחצי טון, והדומיננטה החדשה כבר נשמעת.", major: "I vii°6 I6 V42/♭VII=V42 I6 ii65 Cad64 V I", pos: 1, to: { major: { by: -2, mode: "major" } } },
      { id: "f10", name: "קווינטות יורדות", say: "ii נעשה iii, ומשם שרשרת של קווינטות מובילה הביתה.", major: "I IV ii=iii vi ii65 V I", pos: 2, to: { major: { by: -2, mode: "major" } } },
      { id: "f11", name: "קווינטה עולה לסקסטה", say: "אותו ציר, ii נעשה iii. הפעם הבס מוחזק ואצבע אחת עולה בחצי טון אל הטוניקה החדשה.", major: "I V65 I vi ii=iii I6 ii65 V I", pos: 2, to: { major: { by: -2, mode: "major" } } },
      { id: "f12", name: "VI נעשה VII", say: "הסיום המטעה פותח את הדלת. הבס ממשיך ממנו בחצאי טון אל הטוניקה החדשה.", minor: "i V6 i V VI=VII V65 i iv7 Cad64 V i", pos: 1, to: { minor: { by: -2, mode: "minor" } } },
      { id: "f13", name: "IV מז'ורי נעשה דומיננטה", say: "מעל הבס של i6 מגיע IV של המינור המלודי, עם ספטימה. הוא הדומיננטה של הבית החדש.", minor: "i V43 i6 IV42=V42 i6 ii°6 Cad64 V V7 i", pos: 1, to: { minor: { by: -2, mode: "minor" } } },
      { id: "f14a", name: "v הטבעי נעשה iv", say: "בלי צליל מוביל, v הוא סתם אקורד מינורי. בבית החדש הוא iv.", minor: "i V6 i v=iv V42 i6 iiø65 V i", pos: 1, to: { minor: { by: 2, mode: "minor" } } },
      { id: "f14b", name: "אותו ציר, סיום אחר", say: "אחרי הציר הבס ממשיך לעלות עד iv6, ורק אז נסגר.", minor: "i V6 i v=iv V iv6 Cad64 V i", pos: 1, to: { minor: { by: 2, mode: "minor" } } },
      { id: "f15", name: "עם דומיננטות משניות", say: "אותו בס כרומטי ואותה השהיה, פעם בכל בית. הדומיננטה הישנה נעשית IV של המינור המלודי.", minor: "i V43 i6 iv vii°7/V V{4} V=IV V42 i6 iiø65 vii°7/V V{4} V i", pos: 1, to: { minor: { by: 2, mode: "minor" } } },
    ],
  },
];
