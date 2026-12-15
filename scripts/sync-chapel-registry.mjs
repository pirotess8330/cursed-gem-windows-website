// Explicit, local handoff from the authoritative VP public catalog; never synchronizes private artwork.
import fs from 'node:fs';import assert from 'node:assert/strict';
const input=process.argv[2];assert(input,'Pass the canonical VP public email-media manifest file.');
const m=JSON.parse(fs.readFileSync(input)),p=m.products['cursed-gem-windows'];
assert.equal(m.manifestUrl,'https://velvetandpixel.com/email-media/manifest.json');
assert.equal(Object.keys(p.media.chapels).length,9);assert.equal(p.chapelContract.defaultChapel,'moonlit-cathedral');
fs.writeFileSync('src/data/chapel-registry.json',JSON.stringify({version:1,sourceManifest:m.manifestUrl,product:'cursed-gem-windows',defaultChapel:p.chapelContract.defaultChapel,chapels:p.media.chapels},null,2)+'\n');
console.log('Updated generated local snapshot; canonical IDs/assets remain owned by the VP media catalog.');
