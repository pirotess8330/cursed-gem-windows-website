import type { APIRoute } from "astro";
import { url } from "../data/site";

// Preserve the sitemap address already submitted to Search Console.
export const GET: APIRoute = ({ site }) =>
  new Response(
    '<?xml version="1.0" encoding="UTF-8"?>' +
      '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      `<sitemap><loc>${new URL(url("sitemap.xml"), site).href}</loc></sitemap>` +
      "</sitemapindex>",
    { headers: { "Content-Type": "application/xml" } },
  );
