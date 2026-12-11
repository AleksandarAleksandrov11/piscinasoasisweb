import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

// URL pública: VITE_SITE_URL si se define; si no, el dominio de producción que Vercel expone al compilar.
const siteUrl =
  process.env["VITE_SITE_URL"] ||
  (process.env["VERCEL_PROJECT_PRODUCTION_URL"]
    ? `https://${process.env["VERCEL_PROJECT_PRODUCTION_URL"]}`
    : "https://piscinasoasis.vercel.app");

export default defineConfig(({ command }) => ({
  server: { port: 8080 },
  define: { "import.meta.env.VITE_SITE_URL": JSON.stringify(siteUrl) },
  resolve: { dedupe: ["react", "react-dom", "@tanstack/react-router", "@tanstack/react-start"] },
  plugins: [
    tailwindcss(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    // src/server.ts envuelve el servidor SSR con una página de error propia.
    tanstackStart({ server: { entry: "server" } }),
    // Nitro genera la salida para Vercel (.vercel/output) al compilar.
    ...(command === "build" ? [nitro({ preset: "vercel" })] : []),
    viteReact(),
  ],
}));
