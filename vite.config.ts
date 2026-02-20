import { resolve } from "path";
import { defineConfig } from "vite";

export default defineConfig({
  root: resolve(__dirname, "src"),
  build: {
    outDir: resolve(__dirname, "dist"),
    rollupOptions: {
      input: resolve(__dirname, "src/index.ts"),
      output: {
        // エントリーポイントの出力ファイル名
        entryFileNames: "build.js",
        // CSS・画像などアセットのファイル名からハッシュを除去
        assetFileNames: "assets/[name][extname]",
      },
    },
  },
  server: {
    port: 3000,
    open: true,
  },
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
    },
  },
  plugins: [],
});
