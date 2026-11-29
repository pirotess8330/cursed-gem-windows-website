import type { APIRoute } from "astro";
import { chapels } from "../data/chapels";
import { url } from "../data/site";
export const GET: APIRoute = ({ site }) => {
  const routes = [
    "",
    "gameplay/",
    "chapels/",
    "grand-restorations/",
    "customization/",
    "gallery/",
    "content/",
    "news/",
    "faq/",
    "support/",
    "press/",
    "privacy/",
    ...chapels.map((c) => `chapels/${c.slug}/`),
  ];
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      routes
        .map((p) => `<url><loc>${new URL(url(p), site).href}</loc></url>`)
        .join("") +
      "</urlset>",
    { headers: { "Content-Type": "application/xml" } },
  );
};
