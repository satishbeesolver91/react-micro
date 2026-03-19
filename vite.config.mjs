import { defineConfig, transformWithEsbuild } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [
    {
      name: "jsx-in-js",
      async transform(code, id) {
        if (!id.includes("/src/") || !id.endsWith(".js")) {
          return null;
        }

        return transformWithEsbuild(code, id, {
          loader: "jsx",
          jsx: "automatic",
        });
      },
    },
    react(),
  ],
  build: {
    outDir: "dist/client",
    emptyOutDir: true,
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        ".js": "jsx",
      },
    },
  },
  ssr: {
    noExternal: ["react-helmet-async"],
  },
  test: {
    environment: "jsdom",
    setupFiles: "./src/setupTests.js",
  },
});
