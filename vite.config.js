import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  base: '/blog-ods/',
  plugins: [react()],
  server: {
    watch: {
      usePolling: true,
    },
  },
});
