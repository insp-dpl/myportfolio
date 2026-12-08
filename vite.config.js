import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The React source lives in client/. `npm run build` writes the finished site to dist/,
// which the Express server serves. In development, /api calls go to the Express server.
export default defineConfig({
  root: "client",
  plugins: [react()],
  build: {
    outDir: "../dist",
    emptyOutDir: true,
  },
  server: {
    port: 5173,
    proxy: { "/api": "http://localhost:3000" },
  },
});