import { ComponentType, lazy } from "react";

/** Pages that belong to no single book: ways through them, practice, review, words. */
export type PageMeta = { id: string; title: string; component: ComponentType };

export const PAGES: PageMeta[] = [
  { id: "paths", title: "שלושה מסלולים", component: lazy(() => import("./Paths").then((m) => ({ default: m.Paths }))) },
  { id: "daily", title: "עשר דקות להיום", component: lazy(() => import("./Daily").then((m) => ({ default: m.Daily }))) },
  { id: "review", title: "חזרה", component: lazy(() => import("./Review").then((m) => ({ default: m.Review }))) },
  { id: "words", title: "מילון וחיפוש", component: lazy(() => import("./Words").then((m) => ({ default: m.Words }))) },
  { id: "move", title: "למכשיר אחר", component: lazy(() => import("./Move").then((m) => ({ default: m.Move }))) },
  { id: "offline", title: "בלי אינטרנט", component: lazy(() => import("./Offline").then((m) => ({ default: m.Offline }))) },
];
