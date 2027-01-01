import type { APIRoute } from "astro";
import {base} from "../../data/site";
import content from "../../data/press-content.json";
export const GET: APIRoute = ({site}) => new Response(
  (content.factSheet.join("\n\n")+"\n").replaceAll("{site}",String(site).replace(/\/$/,"")).replaceAll("{base}",base),
  {headers:{"Content-Type":"text/plain; charset=utf-8"}},
);
