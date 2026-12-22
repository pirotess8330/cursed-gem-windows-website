import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
const base = process.env.BASE_PATH || "/";
const production = process.env.SITE_MODE === "production";
const walk = (p) =>
  fs
    .readdirSync(p, { withFileTypes: true })
    .flatMap((e) =>
      e.isDirectory() ? walk(path.join(p, e.name)) : [path.join(p, e.name)],
    );
if (production)
  assert(
    !fs.existsSync("dist/review-media"),
    "Unapproved review files must never enter production output",
  );
assert(
  !fs.existsSync("dist/review-media/customization/component-layout.json"),
  "Raw authoring geometry must remain internal",
);
const files = walk("dist");
const verificationFiles = files.filter((f) =>
  /^google[a-f0-9]+\.html$/.test(path.basename(f)),
);
for (const file of verificationFiles)
  assert.equal(
    fs.readFileSync(file, "utf8").trim(),
    `google-site-verification: ${path.basename(file)}`,
    `${file} verification token`,
  );
const html = files.filter(
  (f) => f.endsWith(".html") && !verificationFiles.includes(f),
);
const titles = new Set();
const descriptions = new Set();
let checked = 0;
for (const file of html) {
  const s = fs.readFileSync(file, "utf8");
  assert.equal(
    (s.match(/<h1[ >]/g) || []).length,
    1,
    `${file} needs exactly one h1`,
  );
  const title = s.match(/<title>(.*?)<\/title>/)?.[1];
  assert(title && !titles.has(title), `${file} unique title`);
  titles.add(title);
  const desc = s.match(/name="description" content="([^"]+)"/)?.[1];
  assert(desc && !descriptions.has(desc), `${file} unique description`);
  descriptions.add(desc);
  assert(s.includes('rel="canonical"'), `${file} canonical`);
  const relative = path.relative("dist", file).split(path.sep).join("/");
  const route = relative.endsWith("index.html")
    ? relative.slice(0, -10)
    : relative;
  const expectedCanonical = new URL(
    base + route,
    process.env.SITE_URL || "https://gothicgemwindows.velvetandpixel.com",
  ).href;
  assert(
    s.includes(`rel="canonical" href="${expectedCanonical}"`),
    `${file} canonical route mismatch`,
  );
  for (const match of s.matchAll(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
  ))
    assert(
      JSON.parse(match[1])["@context"] === "https://schema.org",
      `${file} structured data`,
    );
  assert(
    !/drive\.google\.com|docs\.google\.com|AIza|-----BEGIN .*PRIVATE KEY/.test(
      s,
    ),
    `${file} private data`,
  );
  if (!production) assert(s.includes("noindex, nofollow"));
  if (production)
    assert(!s.includes('class="media-placeholder'), `${file} placeholder leak`);
  for (const match of s.matchAll(/(?:href|src)="([^"#]+)(?:#[^"]*)?"/g)) {
    let value = match[1].replaceAll("&amp;", "&");
    if (!value.startsWith("/")) continue;
    assert(value.startsWith(base), `${file}: ${value} escapes base`);
    let local = decodeURIComponent(value.slice(base.length).split("?")[0]);
    let target = path.join("dist", local);
    if (value.endsWith("/")) target = path.join(target, "index.html");
    assert(fs.existsSync(target), `${file}: missing ${value}`);
    checked++;
  }
  assert(s.includes("https://play.google.com/store/apps/details?id=com.velvetandpixel.cursedgemwindows"), `${file} verified Play download action`);
}
const manifest = JSON.parse(fs.readFileSync("src/data/media-manifest.json"));
const ids = new Set();
for (const m of manifest) {
  for (const id of [m.id, ...m.aliases]) {
    assert(!ids.has(id), `duplicate ${id}`);
    ids.add(id);
  }
  if (m.path) {
    assert.equal(
      m.approval,
      "public-approved",
      `${m.id} unapproved public file`,
    );
    assert(fs.existsSync("public/" + m.path));
  }
  assert(!JSON.stringify(m).includes("drive.google.com"));
}
for (let i = 1; i <= 17; i++)
  assert(ids.has(`HOME-${String(i).padStart(2, "0")}`));
const sitemap = fs.readFileSync("dist/sitemap.xml", "utf8");
const sitemapIndex = fs.readFileSync("dist/sitemap-index.xml", "utf8");
assert(sitemapIndex.includes('<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'));
assert.equal((sitemapIndex.match(/<sitemap>/g) || []).length, 1);
const indexedSitemap = sitemapIndex.match(/<loc>([^<]+)<\/loc>/)?.[1];
assert(indexedSitemap?.endsWith("/sitemap.xml"));
assert(sitemap.includes(`<loc>${indexedSitemap.replace(/sitemap\.xml$/, "")}</loc>`), "Index and sitemap must share the canonical origin and base path");
assert(!/\/demo\/|\/media-status\//.test(sitemap));
assert(
  fs.readFileSync("dist/demo/index.html", "utf8").includes("noindex, nofollow"),
);
console.log(
  `PASS: ${html.length} HTML pages; ${checked} local references; ${manifest.length} media records; ${ids.size} stable IDs/aliases. ${production ? "Production" : "Review"} safeguards checked.`,
);

const trailer = manifest.find((m) => m.id === "VID-01");
assert.equal(
  trailer.externalUrl,
  "https://www.youtube.com/watch?v=VG_yh284hEc",
);
for (const route of ["index.html", "press/index.html"]) {
  const s = fs.readFileSync(path.join("dist", route), "utf8");
  assert(s.includes(trailer.externalUrl), `${route} current trailer`);
}
for (const file of html) {
  const s = fs.readFileSync(file, "utf8");
  assert(!s.includes("93B7MufBgNo"), `${file} old trailer leak`);
  assert(s.includes(trailer.embedUrl), `${file} trailer schema embed URL`);
}

// Owner-confirmed YouTube publication date; no invented upload time/timezone.
assert.equal(trailer.uploadDate, "2026-12-13");
for (const file of html) {
  const document = fs.readFileSync(file, "utf8");
  const schemas = [...document.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
  const game = schemas.find(s => s["@type"] === "VideoGame");
  assert.equal(game?.trailer?.uploadDate, trailer.uploadDate, `${file} trailer uploadDate`);
  assert.equal(game?.trailer?.url, trailer.externalUrl);
}
console.log("PASS current official trailer has the owner-confirmed ISO publication date on every page.");
