import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "host",
      remotes: {
        remote: "http://localhost:5173/assets/remoteEntry.js", // ✅ update port if needed
      },
      shared: ["react", "react-dom"],
    }),
  ],
  server: {
    port: 5000, // ✅ host runs here
  },
  build: {
    target: "esnext",
    minify: false,
    cssCodeSplit: true,
  },
});
