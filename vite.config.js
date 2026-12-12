import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/Meu-Portifolio/", // precisa ser igual ao nome do repositório no GitHub
});