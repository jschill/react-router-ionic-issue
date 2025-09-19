import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type UserConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  build: {
    minify: false,
    target: "esnext",
  },
  ssr: {
    noExternal: ["@ionic/react"],
  },
  plugins: [tailwindcss(), reactRouter(), tsconfigPaths()],
} satisfies UserConfig);
