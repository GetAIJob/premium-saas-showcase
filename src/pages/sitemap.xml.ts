import type { APIRoute } from "astro";
import { seo, SITE_URL, type PageSeo } from "../data/seo";

export const GET: APIRoute = () => {
  const urls = (Object.values(seo) as PageSeo[])
    .filter((p) => p.updated && !p.noindex)
    .map((p) => `  <url>\n    <loc>${new URL(p.path, SITE_URL).href}</loc>\n    <lastmod>${p.updated}</lastmod>\n  </url>`)
    .join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "content-type": "application/xml; charset=utf-8" } },
  );
};
