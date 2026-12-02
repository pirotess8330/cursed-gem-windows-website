import fs from "node:fs";
import assert from "node:assert/strict";
assert(
  JSON.parse(fs.readFileSync("launch-approval.json")).approved === true,
  "Production launch has NOT been approved.",
);
const readiness = JSON.parse(fs.readFileSync("launch-readiness.json"));
assert(
  readiness.ownerVisualApproval === true,
  "Owner visual acceptance missing.",
);
assert(
  readiness.publicDeploymentAuthorized === true,
  "Public deployment is not authorized.",
);
for (const [name, passed] of Object.entries(readiness.checks))
  assert(passed === true, `Unresolved launch requirement: ${name}`);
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
