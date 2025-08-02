import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwindcss(), react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),

      "@app": path.resolve(__dirname, "./src/app"),

      "@features": path.resolve(__dirname, "./src/features"),

      "@pages": path.resolve(__dirname, "./src/pages"),

      "@hooks": path.resolve(__dirname, "./src/shared/hooks"),
      "@lib": path.resolve(__dirname, "./src/shared/lib"),
      "@ui": path.resolve(__dirname, "./src/shared/ui"),
      "@utils": path.resolve(__dirname, "./src/shared/utils"),
      "@widgets": path.resolve(__dirname, "./src/shared/widgets"),
    },
  },
});
