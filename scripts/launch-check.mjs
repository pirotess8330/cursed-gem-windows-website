import fs from "node:fs";
import assert from "node:assert/strict";
assert(
  JSON.parse(fs.readFileSync("launch-approval.json")).approved === true,
  "Production launch has NOT been approved.",
);
const media = JSON.parse(fs.readFileSync("src/data/media-manifest.json"));
for (const id of [
  "HOME-01",
  "HOME-17",
  "HOME-14",
  "HOME-16",
  "SOCIAL-01",
  "PRESS-01",
])
  assert(
    media.find(
      (m) => m.id === id && m.path && m.approval === "public-approved",
    ),
    `${id} approval missing`,
  );
console.log("Owner launch gate passed.");
