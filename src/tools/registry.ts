import { ComponentType, lazy } from "react";

/** Standalone interactive tools - the lab's workbench, alongside the units.
 *  Each tool is self-contained under src/tools/<id>/ and must not require
 *  touching other tools or units. */
export type ToolMeta = {
  id: string;
  title: string;
  blurb: string;
  /** the same in a few words, for the home page */
  line: string;
  /** what one does there */
  does: "write" | "play" | "explore";
  ready: boolean;
  component?: ComponentType;
};

export const TOOLS: ToolMeta[] = [
  {
    id: "harmonizer",
    title: "סדנת ההרמוניזציה",
    line: "כותבים קו, ומקבלים לו הרמוניות.",
    does: "write",
    blurb:
      "כותבים קו, ומקבלים כמה דרכים שונות להרמן אותו: בארבעה קולות טונליים, במודוסים, בקוורטות, בפוליאקורדים, בצירים של ברטוק או בג׳אז עם סימני אקורדים.",
    ready: true,
    component: lazy(() =>
      import("./harmonizer/Harmonizer").then((m) => ({ default: m.Harmonizer }))
    ),
  },
  {
    id: "counterpoint",
    title: "סדנת הקונטרפונקט",
    line: "כותבים מנגינה, ומקבלים לה קול נוסף.",
    does: "write",
    blurb: "כותבים מנגינה, והסדנה מלחינה לה קול נוסף או שלושה. בוחרים סוג וסגנון, מהרנסנס ועד המאה ה־20, ואפשר לשנות כל צליל.",
    ready: true,
    component: lazy(() => import("./counterpoint/Composer").then((m) => ({ default: m.Composer }))),
  },
  {
    id: "motif",
    title: "סדנת המוטיב",
    line: "משלושה צלילים לקטע שלם.",
    does: "write",
    blurb: "כותבים 3 עד 6 צלילים, רואים מה אפשר לעשות מהם, ומקבלים קטע שלם: עם שיא בחתך הזהב, או בלוז של 12 תיבות.",
    ready: true,
    component: lazy(() => import("./motif/Workshop").then((m) => ({ default: m.Workshop }))),
  },
  {
    id: "line",
    title: "סדנת הקו",
    line: "סולו מעל אקורדים, ומה עושה כל צליל.",
    does: "write",
    blurb: "קו סולו מעל אקורדים: כותבים אחד או מקבלים, וכל צליל נצבע לפי מה שהוא עושה. על כל צליל אפשר לראות עוד דרכים להגיע אליו.",
    ready: true,
    component: lazy(() => import("./line/Line").then((m) => ({ default: m.LineLab }))),
  },
  {
    id: "piano",
    title: "הרמוניה ליד הפסנתר",
    line: "מהלכים ומודולציות, בכל הסולמות.",
    does: "play",
    blurb: "ספרייה של מהלכים ומודולציות, שאפשר לשמוע ולנגן מבס מסופרר, מדרגות או מהזיכרון, בכל הסולמות. הכלי שומע כל מעבר, ואומר מי נשאר ומי זז.",
    ready: true,
    component: lazy(() => import("./piano/Piano").then((m) => ({ default: m.Piano }))),
  },
  {
    id: "regions",
    title: "מפת האזורים",
    line: "הדרכים בין 24 הסולמות.",
    does: "explore",
    blurb: "כל 24 הסולמות סביב בית אחד. מסמנים דרך, והמפה כותבת את המודולציות: דרך אקורד משותף, דרך הצל, או באותם קלידים בשם אחר.",
    ready: true,
    component: lazy(() => import("./regions/Regions").then((m) => ({ default: m.Regions }))),
  },
  {
    id: "solo",
    title: "לבד ליד הפסנתר",
    line: "יד שמאל לכל מהלך ג׳אז.",
    does: "play",
    blurb: "בוחרים מהלך ג׳אז או כותבים אחד משלכם, והכלי כותב לו יד שמאל: סטרייד, בס הולך, ארפג׳ים ועוד. מנגנים איתו בכל הסולמות, או מתרגלים את המצבים לבד.",
    ready: true,
    component: lazy(() => import("./solo/Solo").then((m) => ({ default: m.Solo }))),
  },
  {
    id: "band",
    title: "בס ותופים",
    line: "קצביה שמלווה כל מהלך, עם תיבות של דממה.",
    does: "play",
    blurb: "בס, תופים ופסנתר מלווים בסווינג, בלדה, ואלס, בוסה וסלסה. בכל סולם, בכל מהירות, ועם תיבות שבהן נשארים לבד ושומרים על הזמן.",
    ready: true,
    component: lazy(() => import("./band/Band").then((m) => ({ default: m.Band }))),
  },
  {
    id: "orchestrate",
    title: "סדנת התזמור",
    line: "קטע אחד, וכל כלי שבתזמורת.",
    does: "write",
    blurb: "בוחרים קטע והרכב, ונותנים כל קול לכלים: באיזו אוקטבה, איך, וכמה חזק. הסדנה כותבת פרטיטורה, מנגנת אותה בצלילים של תזמורת, ואומרת מה מחוץ למנעד ואם המנגינה נשמעת. ויש אתגרים.",
    ready: true,
    component: lazy(() => import("./orchestrate/Orchestrate").then((m) => ({ default: m.Orchestrate }))),
  },
  {
    id: "ear",
    title: "מבחן שמיעה",
    line: "שאלות מכל הספרים, בסדר מעורב.",
    does: "explore",
    blurb: "מקשיבים ועונים, בלי לראות תווים: אקורדים, מהלכים, השהיות, מודוסים, קלאבות ושלדים. בוחרים מאיזה ספרים, ומה שלא הצליח חוזר מחר.",
    ready: true,
    component: lazy(() => import("./ear/Ear").then((m) => ({ default: m.Ear }))),
  },
];
