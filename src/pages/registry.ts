import { ComponentType, lazy } from "react";

/** Pages that belong to no single book: ways through them, practice, review, words. */
export type PageMeta = { id: string; title: string; component: ComponentType };

export const PAGES: PageMeta[] = [
  { id: "paths", title: "שלושה מסלולים", component: lazy(() => import("./Paths").then((m) => ({ default: m.Paths }))) },
  { id: "move", title: "למכשיר אחר", component: lazy(() => import("./Move").then((m) => ({ default: m.Move }))) },
];
