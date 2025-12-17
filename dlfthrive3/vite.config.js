import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base:"/dlfthrive",
  server: {
    proxy: {
      "/apis": {
        target: "https://www.anadeedigital.com/demo/iis-dlfthrive-admin/apis",
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/apis/, ""),
      },
    },
  },
});
