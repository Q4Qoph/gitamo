import { pages, siteOrigin } from "../data/site.mjs";

export function GET() {
  const entries = pages.map(({ path }) => `  <url><loc>${siteOrigin}${path}</loc></url>`);
  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
  ].join("\n") + "\n", { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
