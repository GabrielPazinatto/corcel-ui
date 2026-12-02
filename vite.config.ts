import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import dts from "vite-plugin-dts";

export default defineConfig({
  plugins: [
    react(),
    dts({
      tsconfigPath: "./tsconfig.build.json",
      rollupTypes: true,
    }),
    {
      name: "copy-tokens-css",
      closeBundle() {
        const src = resolve(__dirname, "src/styles/tokens.css");
        const destDir = resolve(__dirname, "dist");
        if (existsSync(src)) {
          mkdirSync(destDir, { recursive: true });
          copyFileSync(src, resolve(destDir, "tokens.css"));
        }
      },
    },
  ],
  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      name: "CorcelUI",
      formats: ["es", "cjs"],
      fileName: (format) => (format === "es" ? "corcel-ui.js" : "corcel-ui.cjs"),
      cssFileName: "corcel-ui",
    },
    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime", "lucide-react"],
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
          "react/jsx-runtime": "jsxRuntime",
          "lucide-react": "LucideReact",
        },
      },
    },
    cssCodeSplit: false,
    sourcemap: true,
  },
  css: {
    modules: {
      localsConvention: "camelCaseOnly",
      generateScopedName: "cui_[local]_[hash:base64:5]",
    },
  },
});
