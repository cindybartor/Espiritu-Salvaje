import { defineConfig } from "astro/config";

// Sitio estático de una sola página. Se publica en Netlify desde `dist/` (ver netlify.toml).
export default defineConfig({
  site: "https://espiritusalvaje.es",
  trailingSlash: "ignore",
  // CSS embebido en el HTML: una sola petición bloqueante menos antes del primer pintado.
  // format "file": /privacidad.html se sirve en /privacidad sin redirigir a /privacidad/,
  // la misma URL que usan el canonical, el sitemap y los enlaces.
  build: { inlineStylesheets: "always", format: "file" },
  image: {
    // Las imágenes de `src/assets/uploads` se convierten a WebP en el build.
    service: { entrypoint: "astro/assets/services/sharp" },
  },
});
