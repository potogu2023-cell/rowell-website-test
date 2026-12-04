import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import fs from "node:fs";
import path from "path";
import { defineConfig } from "vite";

const plugins = [react(), tailwindcss()];

/**
 * Keep the always-needed third-party code in its own long-lived chunks.
 *
 * Every route is already lazy, but the shared dependencies that the shell needs
 * on every page landed in the entry chunk, so each content deploy produced a new
 * 584 KB entry and repeat visitors re-downloaded React for a one-line article
 * change. Only the families the shell always pulls in are grouped here: grouping
 * anything broader (all of @radix-ui, all icons) would defeat the per-route
 * splitting and make the first load larger, not smaller.
 */
function manualChunks(id: string): string | undefined {
  if (!id.includes("node_modules")) return undefined;
  const p = id.replace(/\\/g, "/");
  if (/node_modules\/(react|react-dom|react-router|react-router-dom|scheduler)\//.test(p)) return "react";
  if (/node_modules\/(i18next|react-i18next|i18next-browser-languagedetector)\//.test(p)) return "i18n";
  if (/node_modules\/(@tanstack|@trpc|superjson)\//.test(p)) return "data";
  return undefined;
}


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
        manualChunks,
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
