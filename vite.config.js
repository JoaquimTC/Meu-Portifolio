import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Na Vercel o site fica na raiz; no GitHub Pages, na pasta do repositório.
  base: process.env.VERCEL ? "/" : "/Meu-Portifolio/",
});