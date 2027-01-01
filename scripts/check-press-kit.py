import csv,hashlib,io,json,zipfile
from pathlib import Path
from urllib.parse import urlsplit
root=Path(__file__).resolve().parents[1]
index=json.loads((root/'dist/press/media-index.json').read_text())
content=json.loads((root/'src/data/press-content.json').read_text())
manifest={a['id']:a for a in json.loads((root/'src/data/media-manifest.json').read_text())}
expected={id for g in content['groups'] for id in g['assets']}
assert {a['id'] for a in index['assets']}==expected|{content['trailer']['id']}
assert 'HOME-16' not in expected, 'Owner-rejected faded landscape must not be distributed in the press kit'
assert len([a for a in index['assets'] if a['category']=='chapels'])==9
assert index['officialTrailer']=='https://www.youtube.com/watch?v=VG_yh284hEc'
v5=index['trailer'];assert index['trailerDownload']==v5['url']
assert v5['id']=='VID-TRAILER-V5' and v5['includedInZip'] is False and v5['archivePath'] is None
assert (v5['width'],v5['height'],v5['durationSeconds'],v5['frameRate'],v5['bytes'])==(1920,1080,39,30,10896268)
assert v5['sha256']=='35cec730e86af5c355b13d569181ff5c3fc2dfdba49a6d07dc2ab11e88e212ee'
assert not any('trailer MP4 has not' in s for s in index['limitations'])
archive=root/'dist/press/gothic-gem-windows-press-kit.zip'
with zipfile.ZipFile(archive) as z:
 assert z.testzip() is None
 assert set(z.namelist())=={'README.txt','fact-sheet.txt','media-index.json','media-index.csv'}|{a['archivePath'] for a in index['assets'] if a['includedInZip']}
 assert z.read('fact-sheet.txt')==(root/'dist/press/fact-sheet.txt').read_bytes()
 assert z.read('media-index.json')==(root/'dist/press/media-index.json').read_bytes()
 for a in index['assets']:
  source=manifest[a['id']];assert source['approval']=='public-approved' and source['path']==a['path']
  assert a['width']>0 and a['height']>0
  data=(root/'dist'/a['path']).read_bytes()
  assert len(data)==a['bytes'] and hashlib.sha256(data).hexdigest()==a['sha256']
  if a['includedInZip']:assert z.read(a['archivePath'])==data
  else:assert a['id']==v5['id'] and not any(name.endswith(Path(a['path']).name) for name in z.namelist())
  if a['archivePath']:assert not a['archivePath'].startswith('/') and '..' not in a['archivePath'].split('/')
  if a['format']!='SVG':assert (a['width'],a['height'])==(source['targetWidth'],source['targetHeight']),a['id']
  if a['format']=='MP4':assert data[4:8]==b'ftyp'
 assert v5['url'].encode() in z.read('README.txt') and v5['url'].encode() in z.read('fact-sheet.txt')
 rows=list(csv.DictReader(io.StringIO(z.read('media-index.csv').decode())))
 row=next(r for r in rows if r['id']==v5['id']);assert row['url']==v5['url'] and row['includedInZip']=='False' and not row['archivePath']
 assert not any(s in '\n'.join(z.namelist()) for s in ['.internal','source/','grand-placement','vertical-teaser'])
public=(root/'dist/press/media-index.json').read_text()
assert not any(s in public for s in ['drive.google.com','docs.google.com','sourceCommit','privatePath'])
press=(root/'dist/press/index.html').read_text()
assert 'data-press-asset="HOME-16"' not in press
assert 'class="download-strip"' not in press
assert press.count('href="'+urlsplit(v5['url']).path+'"')>=2
assert press.count('Download gameplay trailer — MP4, 1080p')>=2
assert 'not claimed to be identical to Gameplay trailer V5' in press
assert '10,896,268 bytes' in press
assert 'Approved title-free Emerald Abyss artwork.' not in press
assert all((str(int(a["width"])) if float(a["width"]).is_integer() else str(a["width"])) in press and a["format"] in press for a in index["assets"])
assert 'Four complete chapels' in press and 'six free introductory levels' in press and 'not subscriptions' in press
print(f'PASS editorial ZIP: exact public allowlist,{len(expected)} assets,nine chapels,dimensions,formats,hashes,archive CRC,matching fact sheet,no rejected landscape/withheld masters,no press dock.')
