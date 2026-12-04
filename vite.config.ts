import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import fs from "node:fs";
import path from "path";
import { defineConfig } from "vite";

const plugins = [react(), tailwindcss()];

export default defineConfig({
  plugins,
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  envDir: path.resolve(import.meta.dirname),
  root: path.resolve(import.meta.dirname, "client"),
  publicDir: path.resolve(import.meta.dirname, "client", "public"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
    rollupOptions: {
      output: {
        // 为每个chunk生成唯一的文件名,确保CDN缓存更新
        entryFileNames: `assets/[name]-[hash].js`,
        chunkFileNames: `assets/[name]-[hash].js`,
        assetFileNames: `assets/[name]-[hash].[ext]`,
        // The i18next engine and the English dictionary are lifted out of the
        // entry so they can be cached on their own. The engine barely changes
        // between deploys while the application bundle changes every time, so a
        // returning visitor re-downloads roughly 70 kB less.
        //
        // Only modules that never reach React belong in this chunk.
        // react-i18next and client/src/i18n/config.ts both import React, so they
        // stay with the entry. Moving them here would make this chunk import the
        // entry while the entry imports this chunk back; Rollup accepts the cycle
        // and React ends up undefined while it is still resolving, which is the
        // "Cannot read properties of undefined (reading 'createContext')" crash
        // that forced the previous manual-chunking attempt to be reverted.
        manualChunks(id) {
          const norm = id.replace(/\\/g, "/");
          if (norm.includes("/node_modules/i18next/")) return "i18n";
          if (norm.includes("/node_modules/i18next-browser-languagedetector/")) return "i18n";
          // English only. Every other locale is reached through a dynamic import
          // in client/src/i18n/config.ts and already becomes its own lazy chunk.
          // Matching the whole locales/ directory here drags all eight
          // dictionaries into the entry graph: 1.1 MB emitted, and 76 kB more
          // gzipped on first paint than before.
          if (norm.endsWith("/client/src/i18n/locales/en.json")) return "i18n";
          return undefined;
        },
      },
    },
  },
  server: {
    host: true,
    allowedHosts: [
      ".manuspre.computer",
      ".manus.computer",
      ".manus-asia.computer",
      ".manuscomputer.ai",
      ".manusvm.computer",
      "localhost",
      "127.0.0.1",
    ],
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
