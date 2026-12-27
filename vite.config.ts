import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { filesPlugin } from "./vite.files";
import { wordsPlugin } from "./vite.words";

export default defineConfig({
  plugins: [react(), wordsPlugin(path.resolve(__dirname, "src")), filesPlugin()],
  root: path.resolve(__dirname),
  server: {
    port: 5176,
  },
});
