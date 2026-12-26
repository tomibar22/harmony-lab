import { createContext } from "react";

/** The unit whose page is open, for whatever inside it that has to be found again: by its progress, or by a link. */
export type Where = { key: string; href: string; q: URLSearchParams };
export const WhereContext = createContext<Where | null>(null);
