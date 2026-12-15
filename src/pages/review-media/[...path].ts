import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve, sep } from "node:path";
import type { APIRoute } from "astro";
import { legacyReviewMedia } from "../../data/site";
const root = join(process.cwd(), ".internal/media-delivery");
const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );
export function getStaticPaths() {
  return legacyReviewMedia && existsSync(root)
    ? walk(root)
        .filter((file) => !file.endsWith("component-layout.json"))
        .map((file) => ({
          params: {
            path: file
              .slice(root.length + 1)
              .split(sep)
              .join("/"),
          },
        }))
    : [];
}
export const GET: APIRoute = ({ params }) => {
  const file = resolve(root, params.path || "");
  if (
    !legacyReviewMedia ||
    file.endsWith("component-layout.json") ||
    !file.startsWith(resolve(root) + sep)
  )
    return new Response(null, { status: 404 });
  const extension = file.split(".").at(-1) || "";
  const mime: Record<string, string> = {
    webp: "image/webp",
    png: "image/png",
    svg: "image/svg+xml",
    mp4: "video/mp4",
    vtt: "text/vtt",
    ttf: "font/ttf",
    woff2: "font/woff2",
    txt: "text/plain",
    json: "application/json",
  };
  return new Response(new Uint8Array(readFileSync(file)), {
    headers: { "Content-Type": mime[extension] || "application/octet-stream" },
  });
};
