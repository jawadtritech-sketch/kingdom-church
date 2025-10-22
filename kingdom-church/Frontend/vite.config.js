import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite"; // <--- Import the Vite plugin

export default defineConfig({
  // Remove the css.postcss block entirely
  plugins: [
    react(), 
    tailwindcss(), // <--- Add the Tailwind Vite plugin
  ],
});