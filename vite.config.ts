import { configDefaults, defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";
import { doorPlugin, englishPlugin, toEnglish } from "./vite.english";
import { filesPlugin } from "./vite.files";
import { wordsPlugin } from "./vite.words";

export default defineConfig(({ mode }) => {
  const english = mode === "english";
  return {
    plugins: [english ? englishPlugin(__dirname) : doorPlugin(), react(), wordsPlugin(path.resolve(__dirname, "src"), english ? toEnglish(__dirname) : undefined), filesPlugin()],
    root: path.resolve(__dirname),
    server: {
      port: 5176,
    },
    // .english is the whole app in English, as scripts/english.ts writes it
    test: { exclude: [...configDefaults.exclude, ".english/**"] },
    ...(english && { build: { outDir: "dist/en", copyPublicDir: false } }),
  };
});
