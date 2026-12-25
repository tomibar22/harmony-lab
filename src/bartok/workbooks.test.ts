/// <reference types="vite/client" />
import registry from "./registry.ts?raw";
import { testBook } from "../twentieth/bookTests";

testBook({
  name: "Bartók",
  registry,
  files: import.meta.glob<Record<string, unknown>>("./unit*/wb*data.ts", { eager: true }),
  lessons: import.meta.glob<string>("./unit*/Unit*.tsx", { eager: true, query: "?raw", import: "default" }),
  texts: import.meta.glob<Record<string, unknown>>("./unit*/examples.ts", { eager: true }),
});
