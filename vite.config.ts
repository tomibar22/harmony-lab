import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { wordsPlugin } from "./vite.words";

export default defineConfig({
  plugins: [react(), wordsPlugin(path.resolve(__dirname, "src"))],
  root: path.resolve(__dirname),
  server: {
    port: 5176,
  },
});
