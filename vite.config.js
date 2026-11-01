import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { proxy: { "/book": "http://localhost:3000", "/entry": "http://localhost:3000" } },
});
