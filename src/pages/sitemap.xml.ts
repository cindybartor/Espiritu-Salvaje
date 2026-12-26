/* sitemap.xml generado en el build: lastmod es la fecha de cada publicación y las URLs salen de
   SITE_URL, así no se queda desfasado. */
import type { APIRoute } from "astro";
import { SITE_URL, bookJsonLd, author } from "../content/site";

const today = new Date().toISOString().slice(0, 10);

const pages = [
  {
    loc: `${SITE_URL}/`,
    changefreq: "monthly",
    priority: "1.0",
    images: [
      { loc: bookJsonLd.image, title: "Portada del libro Espíritu Salvaje de Mari Carmen Pacheco Picazo" },
      { loc: `${SITE_URL}${author.photo}`, title: "Mari Carmen Pacheco Picazo, autora de Espíritu Salvaje" },
    ],
  },
  { loc: `${SITE_URL}/privacidad`, changefreq: "yearly", priority: "0.2", images: [] },
  { loc: `${SITE_URL}/aviso-legal`, changefreq: "yearly", priority: "0.2", images: [] },
];

export const GET: APIRoute = () => {
  const urls = pages
    .map(
      (p) => `  <url>
    <loc>${p.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>${p.images
      .map(
        (i) => `
    <image:image>
      <image:loc>${i.loc}</image:loc>
      <image:title>${i.title}</image:title>
    </image:image>`,
      )
      .join("")}
  </url>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
