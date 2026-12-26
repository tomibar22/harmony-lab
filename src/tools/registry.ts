import { ComponentType, lazy } from "react";

/** Standalone interactive tools - the lab's workbench, alongside the units.
 *  Each tool is self-contained under src/tools/<id>/ and must not require
 *  touching other tools or units. */
export type ToolMeta = {
  id: string;
  title: string;
  blurb: string;
  ready: boolean;
  component?: ComponentType;
};

export const TOOLS: ToolMeta[] = [
  {
    id: "harmonizer",
    title: "סדנת ההרמוניזציה",
    blurb:
      "כותבים קו, ומקבלים כמה דרכים שונות להרמן אותו: בארבעה קולות טונליים, במודוסים, בקוורטות, בפוליאקורדים, בצירים של ברטוק או בג'אז עם סימני אקורדים.",
    ready: true,
    component: lazy(() =>
      import("./harmonizer/Harmonizer").then((m) => ({ default: m.Harmonizer }))
    ),
  },
  {
    id: "counterpoint",
    title: "סדנת הקונטרפונקט",
    blurb: "כותבים מנגינה, והסדנה מלחינה לה קול נוסף או שלושה. בוחרים סוג וסגנון, מהרנסנס ועד המאה ה־20, ואפשר לשנות כל צליל.",
    ready: true,
    component: lazy(() => import("./counterpoint/Composer").then((m) => ({ default: m.Composer }))),
  },
  {
    id: "motif",
    title: "סדנת המוטיב",
    blurb: "כותבים 3 עד 6 צלילים, רואים מה אפשר לעשות מהם, ומקבלים קטע שלם: עם שיא בחתך הזהב, או בלוז של 12 תיבות.",
    ready: true,
    component: lazy(() => import("./motif/Workshop").then((m) => ({ default: m.Workshop }))),
  },
  {
    id: "line",
    title: "סדנת הקו",
    blurb: "קו סולו מעל אקורדים: כותבים אחד או מקבלים, וכל צליל נצבע לפי מה שהוא עושה. על כל צליל אפשר לראות עוד דרכים להגיע אליו.",
    ready: true,
    component: lazy(() => import("./line/Line").then((m) => ({ default: m.LineLab }))),
  },
  {
    id: "piano",
    title: "הרמוניה ליד הפסנתר",
    blurb: "ספרייה של מהלכים ומודולציות, שאפשר לשמוע ולנגן מבס מסופרר, מדרגות או מהזיכרון, בכל הסולמות. הכלי שומע כל מעבר, ואומר מי נשאר ומי זז.",
    ready: true,
    component: lazy(() => import("./piano/Piano").then((m) => ({ default: m.Piano }))),
  },
  {
    id: "regions",
    title: "מפת האזורים",
    blurb: "כל 24 הסולמות סביב בית אחד. מסמנים דרך, והמפה כותבת את המודולציות: דרך אקורד משותף, דרך הצל, או באותם קלידים בשם אחר.",
    ready: true,
    component: lazy(() => import("./regions/Regions").then((m) => ({ default: m.Regions }))),
  },
  {
    id: "solo",
    title: "לבד ליד הפסנתר",
    blurb: "בוחרים מהלך ג'אז או כותבים אחד משלכם, והכלי כותב לו יד שמאל: סטרייד, בס הולך, ארפג'ים ועוד. מנגנים איתו בכל הסולמות, או מתרגלים את המצבים לבד.",
    ready: true,
    component: lazy(() => import("./solo/Solo").then((m) => ({ default: m.Solo }))),
  },
];
