
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  // Tell Vite to treat GLB files as static assets.
  assetsInclude: ["**/*.glb"],
});
