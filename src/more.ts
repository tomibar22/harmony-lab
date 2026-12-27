import { Stop, stopOf } from "./paths";
import { TOOLS } from "./tools/registry";
import { unitOfKey } from "./books";

/** What stands beside a unit or a tool: the same subject in another book, and music to hear it in.
 *  A key is that of a unit ("jz07") or of a tool ("tool:solo"). */

const NEAR: Record<string, string> = {
  "01": "tc02 jz06", "02": "tc01 tool:ear", "03": "rh01 rh02", "04": "jz01 tc06", "05": "cp01 cp02 tool:counterpoint", "06": "cp16 tool:harmonizer",
  "07": "st03 tool:piano", "08": "st05", "09": "st04", "10": "st01 jz01 tool:harmonizer", "11": "st07", "12": "tool:piano", "13": "jz01", "14": "tc05",
  "15": "st08 jz18", "16": "st04 tc14", "17": "st04", "18": "st02 tool:motif", "19": "cp08 cp09", "20": "st08 jz05 tool:regions", "21": "st09 tool:regions tool:piano",
  "22": "st09 bb03", "23": "tc06 jz02", "24": "jz05 tool:regions", "25": "jz05", "26": "bb04", "27": "bb04 jz08", "28": "tool:regions bb01",

  cp01: "st02 tool:motif", cp02: "05 tool:counterpoint", cp03: "tool:counterpoint", cp04: "18 st04", cp05: "tool:counterpoint", cp06: "18", cp07: "tool:counterpoint",
  cp08: "19", cp09: "19", cp10: "tool:counterpoint", cp11: "tool:counterpoint", cp12: "st02 st06", cp13: "st06", cp14: "st05", cp15: "27", cp16: "06 tool:harmonizer",
  cp17: "06 tool:harmonizer", cp18: "tool:counterpoint", cp19: "tool:counterpoint tool:motif", cp20: "st12",

  st01: "10", st02: "18 cp13", st03: "07 cp02", st04: "17 cp04", st05: "08 cp14", st06: "cp13", st07: "11", st08: "15 20", st09: "21 22 tool:regions", st10: "rh05", st11: "tool:motif", st12: "cp20",

  tc01: "02 bb11", tc02: "01 jz06", tc03: "bb10 jz08", tc04: "bb09 jz08 jz10", tc05: "14 bb04 jz19", tc06: "23 jz02", tc07: "jz02", tc08: "jz10 bb11", tc09: "jz02", tc10: "bb16",
  tc11: "jz09 bb08", tc12: "bb13", tc13: "bb15", tc14: "16 jz15", tc15: "rh13 rh15", tc16: "18 tool:motif", tc17: "bb01 tool:regions", tc18: "bb02", tc19: "bb04", tc20: "bb18 tool:counterpoint",

  bb01: "28 tc17", bb02: "jz05", bb03: "22", bb04: "27 tc05", bb05: "tool:motif", bb06: "tool:motif", bb07: "tc12", bb08: "tc11", bb09: "tc04 jz10", bb10: "tc03 jz08", bb11: "tc08",
  bb12: "jz07 02", bb13: "tc12", bb14: "cp01", bb15: "tc18", bb16: "tc10", bb17: "rh15", bb18: "tc20",

  jz01: "10 tool:solo tool:band", jz02: "tc07 23", jz03: "tc08", jz04: "tool:solo tool:band", jz05: "bb02 25", jz06: "tc02 01", jz07: "bb12 tool:line", jz08: "tc04 bb10", jz09: "tc11", jz10: "tc08 bb09",
  jz11: "tool:line", jz12: "tool:line rh08 tool:band", jz13: "jz15", jz14: "27", jz15: "tc14 tool:harmonizer", jz16: "tool:solo", jz17: "rh07 rh08 tool:band", jz18: "tool:solo 15 tool:band", jz19: "tc05 tool:regions", jz20: "tool:solo tool:harmonizer tool:band", jz21: "jz04 jz15 tool:solo", jz22: "rh07 jz17 tool:band",

  rh01: "03", rh02: "tc15", rh03: "tc15", rh04: "st10", rh05: "st10", rh07: "jz17 jz22", rh08: "jz17 jz12 tool:band", rh11: "tc15", rh13: "tc15", rh15: "tc15 bb17", rh16: "rh07", rh18: "jz12", rh20: "tc20",

  "tool:band": "jz17 jz18 rh08", "tool:ear": "02 tc02 st03", "tool:harmonizer": "06 10 jz15", "tool:counterpoint": "cp02 cp10 cp19", "tool:motif": "18 bb05 st11", "tool:line": "jz07 jz11 jz12", "tool:piano": "07 20 21", "tool:regions": "21 28 jz19", "tool:solo": "jz04 jz16 jz18",
};

const exists = (key: string) => (key.startsWith("tool:") ? TOOLS.some((t) => t.ready && `tool:${t.id}` === key) : !!unitOfKey(key)?.unit.ready);
export const nearKeys = () => Object.entries(NEAR).map(([k, v]) => [k, v.split(" ")] as const);
/** What is not there yet is not offered. */
export const near = (key: string): Stop[] => (NEAR[key] ?? "").split(" ").filter((k) => k && exists(k)).map(stopOf);

/* ---------------- to listen to ---------------- */

export type Recording = { /** in Latin letters, as it is looked for */ find: string; what: string; hear: string };
const r = (find: string, what: string, hear: string): Recording => ({ find, what, hear });

const HEAR: Record<string, Recording[]> = {
  "01": [r("Simon Garfunkel Scarborough Fair", "סיימון וגרפונקל, Scarborough Fair", "מנגינה דורית. מינור, עם מדרגה 6 גבוהה.")],
  "02": [r("Strauss Also sprach Zarathustra opening", "ר׳ שטראוס, ״כה אמר זרתוסטרא״, הפתיחה", "שלושה צלילים בחצוצרה: קווינטה, ומעליה קוורטה.")],
  "03": [r("Beethoven Symphony 3 Eroica first movement", "בטהובן, סימפוניה מס׳ 3, פרק ראשון", "באמצע הפרק יש אקורדים חזקים שמחלקים את השלוש לשתיים.")],
  "04": [r("Bach Prelude C major BWV 846", "באך, פרלוד בדו מז׳ור BWV 846", "אקורד אחד בכל תיבה. נסו לומר מתי הוא משולש ומתי ספטאקורד.")],
  "05": [r("Palestrina Sicut cervus", "פלסטרינה, Sicut cervus", "ארבעה קולות שקטים, ואף אחד מהם הוא לא ליווי.")],
  "06": [r("Bach Wachet auf BWV 140 final chorale", "באך, קנטטה BWV 140, הכורל האחרון", "ארבעה קולות פשוטים. שמעו פעם אחת רק את הבס.")],
  "07": [r("Beethoven Symphony 5 finale ending", "בטהובן, סימפוניה מס׳ 5, סוף הפרק האחרון", "V ו־I, שוב ושוב, עד שאין ספק איפה הבית.")],
  "08": [r("Bach Air Orchestral Suite 3 BWV 1068", "באך, Air מתוך סוויטה מס׳ 3", "הבס יורד צעד אחרי צעד, עם קפיצות אוקטבה. עקבו רק אחריו.")],
  "10": [r("Ritchie Valens La Bamba", "ריצ׳י ואלנס, La Bamba", "שיר שלם על I, IV ו־V.")],
  "11": [r("Mozart Piano Concerto 21 K 467 first movement cadenza", "מוצרט, קונצ׳רטו לפסנתר מס׳ 21, פרק ראשון", "לקראת הסוף התזמורת נעצרת על קוורט־סקסט, והפסנתר נשאר לבד.")],
  "12": [r("Bach Brandenburg Concerto 3 Adagio", "באך, קונצ׳רטו ברנדנבורגי מס׳ 3, האדג׳יו", "פרק של שני אקורדים: חצי־קדנצה פריגית.")],
  "13": [r("Bach Prelude C major BWV 846 Schiff", "באך, פרלוד בדו מז׳ור BWV 846", "כבר בתיבה 2 יש ii עם ספטימה, והספטימה בבס.")],
  "14": [r("Pachelbel Canon in D", "פכלבל, קנון ברה מז׳ור", "הבס קופץ בין יסודות, ו־iii הוא האקורד הרביעי.")],
  "15": [r("Handel Passacaglia Suite 7 G minor harpsichord", "הנדל, פסקליה מסוויטה מס׳ 7 בסול מינור", "מעגל קווינטות אחד, וכל הווריאציות עליו.")],
  "16": [r("Dufay Ave maris stella", "דופאי, Ave maris stella", "פובורדון: הקולות נעים יחד במשולשים הפוכים.")],
  "18": [r("Chopin Nocturne op 9 no 2", "שופן, נוקטורן אופ. 9 מס׳ 2", "הנושא חוזר כמה פעמים, ובכל פעם עם יותר קישוטים.")],
  "19": [r("Pergolesi Stabat Mater opening", "פרגולזי, Stabat Mater, הפתיחה", "שני קולות נשענים זה על זה בשרשרת של השהיות.")],
  "20": [r("Beethoven Symphony 1 first movement", "בטהובן, סימפוניה מס׳ 1, פתיחה", "האקורד הראשון ביצירה הוא כבר V7 של IV.")],
  "21": [r("Petzold Minuet in G BWV Anh 114", "פצולד, מנואט בסול מז׳ור", "בחלק השני המוזיקה סוגרת ברה מז׳ור, ואז חוזרת.")],
  "22": [r("Beatles In My Life", "הביטלס, In My Life", "IV הופך למינורי רגע לפני הטוניקה.")],
  "23": [r("Franck Violin Sonata A major first movement", "פרנק, סונטה לכינור ולפסנתר, פרק ראשון", "הפסנתר פותח בנונה של הדומיננטה, ולא ממהר לפתור.")],
  "24": [r("Beethoven Moonlight Sonata first movement", "בטהובן, סונטת ״אור ירח״, פרק ראשון", "בתיבה 3 מגיע הנפוליטני, בשקט.")],
  "25": [r("Wagner Tristan und Isolde Prelude", "ואגנר, הפתיחה ל״טריסטן ואיזולדה״", "האקורד המפורסם נפתר אל דומיננטה. רבים שומעים בו סקסטה צרפתית.")],
  "26": [r("Beatles Oh Darling", "הביטלס, Oh! Darling", "האקורד הראשון הוא דומיננטה מוגדלת.")],
  "27": [r("Chopin Prelude E minor op 28 no 4", "שופן, פרלוד במי מינור, אופ. 28 מס׳ 4", "האקורדים ביד שמאל גולשים בחצאי טונים, קול אחרי קול.")],
  "28": [r("Schubert Sonata B flat D 960 first movement", "שוברט, סונטה בסי♭ מז׳ור D. 960, פרק ראשון", "מסי♭ מז׳ור לסול♭ מז׳ור, ובהמשך לפה♯ מינור. חפשו את הצליל שנשאר בכל מעבר.")],

  cp01: [r("Veni Creator Spiritus gregorian chant", "Veni Creator Spiritus, מזמור גרגוריאני", "קול אחד, בלי ליווי. חפשו את השיא של כל משפט.")],
  cp02: [r("Tallis If ye love me", "תומס טאליס, If ye love me", "הפתיחה היא תו מול תו, ואחריה הקולות נפרדים.")],
  cp08: [r("Corelli Christmas Concerto op 6 no 8 Grave", "קורלי, קונצ׳רטו חג המולד, ה־Grave", "שני הכינורות מתחלפים בהשהיות מעל בס שהולך.")],
  cp10: [r("Palestrina Missa Papae Marcelli Kyrie", "פלסטרינה, מיסת האפיפיור מרצ׳לוס, Kyrie", "כל קול הוא סוג חמישי משלו.")],
  cp15: [r("Bach Chromatic Fantasia BWV 903", "באך, הפנטזיה הכרומטית BWV 903", "אקורדים מוקטנים וכרומטיקה, והקולות עדיין הולכים בצעדים.")],
  cp17: [r("Bach O Haupt voll Blut und Wunden St Matthew Passion", "באך, O Haupt voll Blut und Wunden, מתוך מתאוס פסיון", "אותו כורל חוזר כמה פעמים ביצירה, ובכל פעם בהרמוניה אחרת.")],
  cp19: [r("Bach Invention 1 C major BWV 772", "באך, אינוונציה מס׳ 1 בדו מז׳ור", "יד שמאל עונה ליד ימין אחרי חצי תיבה.")],
  cp20: [r("Josquin Ave Maria virgo serena", "ז׳וסקן, Ave Maria… virgo serena", "ארבעה קולות נכנסים אחד אחרי השני באותה מנגינה.")],

  st05: [r("Wagner Das Rheingold Prelude", "ואגנר, הפתיחה ל״זהב הריין״", "יותר מארבע דקות על אקורד אחד.")],
  st06: [r("Bach Cello Suite 1 Prelude", "באך, סוויטה לצ׳לו מס׳ 1, הפרלוד", "כלי אחד, ובתוכו בס ומנגינה.")],
  st08: [r("Ella Fitzgerald All the Things You Are", "ג׳רום קרן, All the Things You Are", "שרשרת קווינטות ארוכה בתחילת השיר.")],
  st10: [r("Beethoven Symphony 9 finale Ode to Joy", "בטהובן, האודה לשמחה", "המשפט הראשון נעצר על 2, והשני מגיע ל־1.")],
  st12: [r("Glenn Gould Bach Prelude C major BWV 846", "באך, פרלוד BWV 846, בנגינת גלן גולד", "שמעו אחר כך גם את אנדרש שיף. איזה מהם מראה לכם את השלד?")],

  tc01: [r("Ligeti Musica ricercata 1", "ליגטי, Musica ricercata מס׳ 1", "כמעט כל הפרק הוא צליל אחד באוקטבות שונות.")],
  tc02: [r("Vaughan Williams Fantasia on a Theme by Thomas Tallis", "ווהן ויליאמס, פנטזיה על נושא של טאליס", "נושא פריגי, ותזמורת כלי קשת שמחולקת לקבוצות.")],
  tc03: [r("Dick Dale Misirlou", "דיק דייל, Misirlou", "סולם הרמוני כפול, בגיטרת גלישה.")],
  tc04: [r("Debussy Voiles", "דביסי, Voiles", "כמעט הכול בטונים שלמים, ובאמצע נפתח חלון פנטטוני.")],
  tc05: [r("John Williams Imperial March", "ג׳ון ויליאמס, המארש האימפריאלי", "שני משולשים מינוריים במרחק טרצה, בלי סולם משותף.")],
  tc07: [r("Ravel Jeux d'eau", "ראוול, Jeux d’eau", "הפתיחה עומדת על ספטימה גדולה ונונה, כאילו הן יציבות.")],
  tc08: [r("Schoenberg Chamber Symphony 1 op 9", "שנברג, סימפוניה קאמרית מס׳ 1", "בהתחלה הקרן מטפסת בקוורטות.")],
  tc09: [r("Mahler Der Abschied ending Das Lied von der Erde", "מאהלר, סוף ״שיר הארץ״", "האקורד האחרון הוא דו מז׳ור עם סקסטה, והיא לא נפתרת.")],
  tc10: [r("Henry Cowell The Tides of Manaunaun", "הנרי קאוול, The Tides of Manaunaun", "קלאסטרים ביד שמאל, עם כל האמה.")],
  tc11: [r("Stravinsky Rite of Spring Augurs of Spring", "סטרווינסקי, פולחן האביב, ״מבשרי האביב״", "אקורד אחד שחוזר, ובתוכו שני אקורדים במרחק חצי טון.")],
  tc12: [r("Webern Variations op 27 second movement", "וברן, וריאציות לפסנתר אופ. 27, פרק שני", "שתי הידיים הן מראה זו של זו סביב לה.")],
  tc14: [r("Debussy La cathédrale engloutie", "דביסי, הקתדרלה השקועה", "אקורדים שלמים זזים במקביל, כמו פעמונים.")],
  tc15: [r("Stravinsky Rite of Spring Sacrificial Dance", "סטרווינסקי, פולחן האביב, הריקוד האחרון", "המשקל משתנה כמעט בכל תיבה.")],
  tc16: [r("Ravel Bolero", "ראוול, בולרו", "תוף אחד לא מפסיק, ורק התזמור גדל.")],
  tc17: [r("Hindemith Ludus Tonalis", "הינדמית, Ludus Tonalis", "לכל פוגה מרכז אחר, בלי מז׳ור ובלי מינור.")],
  tc18: [r("Milhaud Saudades do Brasil Botafogo", "מיו, Saudades do Brasil, ״בוטפוגו״", "כל יד בסולם אחר, והריקוד ממשיך.")],
  tc19: [r("Berg Violin Concerto", "אלבן ברג, קונצ׳רטו לכינור", "השורה בנויה ממשולשים, ולקראת הסוף נכנס כורל של באך.")],

  bb02: [r("Bartok Music for Strings Percussion and Celesta first movement", "ברטוק, מוזיקה לכלי קשת, הקשה וצ׳לסטה, פרק ראשון", "מתחילים על לה, מגיעים לשיא על מי♭, וחוזרים.")],
  bb06: [r("Bartok Music for Strings Percussion and Celesta first movement", "אותו פרק, הפעם עם שעון", "לפי לנדוואי השיא נמצא בתיבה 55 מתוך 89.")],
  bb09: [r("Bartok Evening in Transylvania", "ברטוק, ערב בטרנסילבניה", "מנגינה פנטטונית איטית, וריקוד מהיר ביניהן.")],
  bb10: [r("Bartok Mikrokosmos 101 Diminished Fifth", "ברטוק, מיקרוקוסמוס מס׳ 101", "כל יד על ארבעה צלילים, במרחק טריטון.")],
  bb11: [r("Bartok Mikrokosmos 136 Whole-tone scales", "ברטוק, מיקרוקוסמוס מס׳ 136", "שני סולמות של טונים שלמים, אחד בכל יד.")],
  bb12: [r("Bartok Sonata for Two Pianos and Percussion third movement", "ברטוק, סונטה לשני פסנתרים ולהקשה, פרק שלישי", "הנושא של הקסילופון הוא הסולם האקוסטי.")],
  bb17: [r("Bartok Mikrokosmos Six Dances in Bulgarian Rhythm", "ברטוק, שישה ריקודים בקצב בולגרי", "אותה חלוקה מהירה, בקבוצות של שתיים ושל שלוש.")],
  bb18: [r("Bartok Concerto for Orchestra finale", "ברטוק, קונצ׳רטו לתזמורת, הפינלה", "ריקוד עממי, פוגה ומרוץ, הכול באותו פרק.")],

  jz01: [r("Cannonball Adderley Autumn Leaves Somethin Else", "קנונבול אדרלי, Autumn Leaves", "ii–V–I במז׳ור ואז במינור, לאורך כל השיר.")],
  jz02: [r("Bill Evans Waltz for Debby", "ביל אוונס, Waltz for Debby", "מנגינה פשוטה, ומתחתיה אקורדים מלאים בצבעים.")],
  jz03: [r("Herbie Hancock Maiden Voyage", "הרבי הנקוק, Maiden Voyage", "שיר שלם שבנוי מאקורדי sus.")],
  jz04: [r("Bill Evans Trio Autumn Leaves Portrait in Jazz", "ביל אוונס, Autumn Leaves", "יד שמאל בלי שורש, כי הבס של סקוט לפארו מנגן אותו.")],
  jz05: [r("Getz Gilberto The Girl from Ipanema", "גץ וז׳ילברטו, The Girl from Ipanema", "לפני כל חזרה הביתה הבס יורד חצי טון.")],
  jz06: [r("Miles Davis So What", "מיילס דייוויס, So What", "רה דורי, ובאמצע הכול עולה חצי טון.")],
  jz07: [r("Duke Ellington Chelsea Bridge", "בילי סטרייהורן, Chelsea Bridge", "האקורדים הראשונים יוצאים ממינור מלודי.")],
  jz08: [r("Wayne Shorter JuJu", "ויין שורטר, JuJu", "הפתיחה כולה בטונים שלמים.")],
  jz10: [r("McCoy Tyner Passion Dance", "מקוי טיינר, Passion Dance", "קוורטות ביד שמאל, פנטטוניות ביד ימין.")],
  jz11: [r("Charlie Parker Confirmation", "צ׳ארלי פארקר, Confirmation", "הקו רץ מעל זוגות של ii–V בלי לעצור בכל אקורד.")],
  jz12: [r("Charlie Parker Donna Lee", "צ׳ארלי פארקר, Donna Lee", "חצאי הטונים נמצאים בין הפעמות, וצלילי האקורד עליהן.")],
  jz13: [r("Barry Harris Trio", "בארי האריס, בטריו", "שמעו איך האקורדים זזים גם כשההרמוניה עומדת.")],
  jz14: [r("Chet Baker My Funny Valentine", "צ׳ט בייקר, My Funny Valentine", "האקורד נשאר, וקול אחד יורד בו בחצאי טונים.")],
  jz15: [r("George Shearing Lullaby of Birdland", "ג׳ורג׳ שירינג, Lullaby of Birdland", "המנגינה באקורדי בלוק, עם הוויברפון והגיטרה.")],
  jz16: [r("Fats Waller Handful of Keys", "פאטס וולר, Handful of Keys", "סטרייד: בס, אקורד, בס, אקורד.")],
  jz17: [r("Miles Davis Freddie Freeloader", "מיילס דייוויס, Freddie Freeloader", "וינטון קלי מלווה. ספרו כמה פעמים הוא שותק.")],
  jz18: [r("Sonny Rollins Tenor Madness", "סוני רולינס, Tenor Madness", "בלוז בסי♭."), r("Miles Davis Oleo", "סוני רולינס, Oleo", "״ריתם״ בסי♭.")],
  jz19: [r("John Coltrane Giant Steps", "ג׳ון קולטריין, Giant Steps", "שלושה מרכזים: סי, סול ומי♭.")],
  jz20: [r("Thelonious Monk Round Midnight solo Thelonious Himself", "ת׳לוניוס מונק, ’Round Midnight, לבד", "פסנתר אחד. מתי יד שמאל היא בס, ומתי היא ליווי?")],
  jz21: [r("Bill Evans Danny Boy solo piano", "ביל אוונס, Danny Boy, פסנתר לבד", "המנגינה למעלה ולא זזה. כל השאר נפתח ונסגר מתחתיה.")],
  jz22: [r("Ruben Gonzalez Introducing", "רובן גונסאלס, Introducing", "חפשו קודם את הקלאבה, ואז שאלו מה עושות הידיים."), r("Eddie Palmieri Azucar pa ti", "אדי פלמיירי, Azúcar pa’ ti", "קטע ארוך, ומונטונו שלא נגמר.")],

  rh01: [r("Queen We Will Rock You", "קווין, We Will Rock You", "שתי שמיניות ורבע. מצאו את הפעמה ואת התיבה.")],
  rh02: [r("Stravinsky Rite of Spring Augurs of Spring", "סטרווינסקי, פולחן האביב, ״מבשרי האביב״", "שמיניות שוות, והדגשים במקומות שאי אפשר לנחש.")],
  rh03: [r("Schumann Des Abends op 12 no 1", "שומאן, Des Abends", "כתוב בשתיים, ונשמע בשלוש.")],
  rh04: [r("Beethoven Symphony 9 second movement scherzo", "בטהובן, סימפוניה מס׳ 9, הסקרצו", "התיבות מתקבצות בארבע, ובאמצע בטהובן כותב שמעכשיו הן בשלוש.")],
  rh05: [r("Mozart Symphony 40 Menuetto", "מוצרט, סימפוניה מס׳ 40, המנואט", "משפטים של שלוש תיבות, במקום ארבע.")],
  rh06: [r("James Brown Funky Drummer", "ג׳יימס בראון, Funky Drummer", "שמעו על איזו שש־עשרית נופלת כל מכה של התוף.")],
  rh07: [r("Buena Vista Social Club Chan Chan", "בואנה ויסטה סושיאל קלאב, Chan Chan", "נסו להקיש קלאבה מתחת לשיר. באיזה צד היא יושבת?")],
  rh08: [r("Bob Marley One Drop", "בוב מארלי, One Drop", "הגיטרה בין הפעמות, והתוף משאיר את הראשונה ריקה.")],
  rh09: [r("Agbadza Ewe drumming", "אגבאדזה, תיפוף של בני אווה", "הפעמון לא משתנה. מצאו את ארבע הפעמות מתחתיו.")],
  rh11: [r("West Side Story America", "ברנשטיין, America מתוך ״סיפור הפרברים״", "שלוש ועוד שלוש, ואז שתיים ועוד שתיים ועוד שתיים.")],
  rh12: [r("Chopin Fantaisie Impromptu", "שופן, פנטזיה־אימפרומפטו", "ארבע ביד ימין על שלוש ביד שמאל.")],
  rh13: [r("Steve Reich Clapping Music", "סטיב רייך, Clapping Music", "דפוס אחד מול עצמו, וכל כמה זמן הוא זז בשמינית.")],
  rh15: [r("Dave Brubeck Take Five", "דייב ברובק, Take Five", "חמש, בחלוקה של שלוש ושתיים."), r("Dave Brubeck Blue Rondo a la Turk", "דייב ברובק, Blue Rondo à la Turk", "תשע, בחלוקה של שתיים־שתיים־שתיים־שלוש.")],
  rh16: [r("Coldplay Clocks", "קולדפליי, Clocks", "הפסנתר מנגן שלוש, שלוש ושתיים.")],
  rh17: [r("Glenn Miller In the Mood", "גלן מילר, In the Mood", "דמות של שלוש רצה מעל ארבע.")],
  rh18: [r("D'Angelo Voodoo", "ד׳אנג׳לו, האלבום Voodoo", "התופים והבס לא נופלים בדיוק יחד, וזה בכוונה.")],
  rh19: [r("Miles Davis My Funny Valentine 1964", "מיילס דייוויס, My Funny Valentine, הופעה מ־1964", "הלהקה נמתחת ומתכווצת, והזמן לא הולך לאיבוד.")],
  rh20: [r("Ligeti Etude 1 Desordre", "ליגטי, אטיוד מס׳ 1, Désordre", "שתי הידיים מתחילות יחד, והדגשים שלהן נפרדים לאט.")],
};

export const hearKeys = () => Object.keys(HEAR);
export const toHear = (key: string): Recording[] => HEAR[key] ?? [];
/** A search and not a video: a search does not go away. */
export const searchFor = (x: Recording) => `https://www.youtube.com/results?search_query=${encodeURIComponent(x.find)}`;
