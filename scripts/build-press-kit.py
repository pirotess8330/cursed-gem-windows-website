"""Package a fixed, public-approved allowlist. Never scan private/source media."""
import csv, hashlib, io, json, os, re, struct, unicodedata, zipfile
from pathlib import Path
from xml.etree import ElementTree
root=Path(__file__).resolve().parents[1]
config=json.loads((root/'src/data/press-content.json').read_text())
media={a['id']:a for a in json.loads((root/'src/data/media-manifest.json').read_text())}
site=os.environ.get('SITE_URL','https://gothicgemwindows.velvetandpixel.com').rstrip('/')
base='/'+os.environ.get('BASE_PATH','/').strip('/')+'/'
if base=='//': base='/'
public=root/'public';out=public/'press';out.mkdir(exist_ok=True)
def dimensions(data,ext):
 if ext=='.png': return struct.unpack('>II',data[16:24]),'PNG'
 if ext=='.svg':
  e=ElementTree.fromstring(data);v=e.attrib['viewBox'].split();return (float(v[2]),float(v[3])),'SVG'
 if ext=='.webp':
  assert data[:4]==b'RIFF' and data[8:12]==b'WEBP'
  offset=12
  while offset<len(data):
   kind=data[offset:offset+4];size=int.from_bytes(data[offset+4:offset+8],'little');d=data[offset+8:offset+8+size]
   if kind==b'VP8X': return (int.from_bytes(d[4:7],'little')+1,int.from_bytes(d[7:10],'little')+1),'WebP'
   if kind==b'VP8 ': return (int.from_bytes(d[6:8],'little')&16383,int.from_bytes(d[8:10],'little')&16383),'WebP'
   if kind==b'VP8L':
    n=int.from_bytes(d[1:5],'little');return ((n&16383)+1,((n>>14)&16383)+1),'WebP'
   offset+=8+size+(size%2)
 if ext=='.mp4':
  start=0
  while True:
   i=data.find(b'tkhd',start);assert i>=4,'Video dimensions missing'
   size=int.from_bytes(data[i-4:i],'big');w,h=struct.unpack('>II',data[i-4+size-8:i-4+size]);start=i+4
   if w and h:return (w//65536,h//65536),'MP4'
 raise ValueError('Unsupported asset format '+ext)
assets=[];payloads=[]
for group in config['groups']:
 for id in group['assets']:
  a=media[id];assert a['approval']=='public-approved' and a['path'] and '..' not in a['path']
  path=public/a['path'];data=path.read_bytes();(w,h),format=dimensions(data,path.suffix)
  title=config['assetTitles'].get(id,a['alt'].rstrip('.'))
  filename=re.sub(r'[^a-z0-9]+','-',unicodedata.normalize('NFKD',title).encode('ascii','ignore').decode().lower()).strip('-')+path.suffix
  archive=group['id']+'/'+filename
  preview=min(a.get('variants',[]),key=lambda v:abs(v['width']-600),default={}).get('path',a.get('poster') or a['path'])
  record=dict(id=id,category=group['id'],title=title,alt=a['alt'],path=a['path'],preview=preview,width=w,height=h,format=format,bytes=len(data),sha256=hashlib.sha256(data).hexdigest(),url=site+base+a['path'],archivePath=archive,kind='Video clip' if format=='MP4' else ('Vector identity' if format=='SVG' else (a.get('kind') or ('Promotional illustration' if group['id'] in ['key-art','chapels'] else 'Approved public game media'))))
  assets.append(record);payloads.append((archive,data))
assert len({a['archivePath'] for a in assets})==len(assets),'Duplicate archive filename'
trailer=media['VID-01'];assert trailer['approval']=='public-approved' and trailer['externalUrl']==config['officialTrailer']
index=dict(schemaVersion=1,title=config['title'],website=site+base,pressPage=site+base+'press/',googlePlay='https://play.google.com/store/apps/details?id=com.velvetandpixel.cursedgemwindows',studio='https://velvetandpixel.com/',mediaContact='velvetandpixel@gmail.com',officialTrailer=config['officialTrailer'],trailerDownload=None,distributionNotes=config['distributionNotes'],limitations=config['limitations'],assets=assets)
index_bytes=(json.dumps(index,ensure_ascii=False,indent=2)+'\n').encode()
(out/'media-index.json').write_bytes(index_bytes)
stream=io.StringIO(newline='');writer=csv.DictWriter(stream,fieldnames=['id','category','title','width','height','format','bytes','sha256','url','archivePath']);writer.writeheader();writer.writerows({k:a[k] for k in writer.fieldnames} for a in assets);csv_bytes=stream.getvalue().encode();(out/'media-index.csv').write_bytes(csv_bytes)
fact=('\n\n'.join(config['factSheet'])+'\n').replace('{site}',site).replace('{base}',base).encode()
readme=('GOTHIC GEM WINDOWS — EDITORIAL PRESS KIT\n\n'+ '\n'.join(config['distributionNotes'])+'\n\nMEDIA SCOPE\n'+'\n'.join(config['limitations'])+'\n\nOfficial trailer: '+config['officialTrailer']+'\nNo whole-game trailer MP4 is included; the clips folder contains feature clips only.\nMedia contact: velvetandpixel@gmail.com\n').encode()
archive=out/'gothic-gem-windows-press-kit.zip'
with zipfile.ZipFile(archive,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=6) as z:
 for name,data in [('README.txt',readme),('fact-sheet.txt',fact),('media-index.json',index_bytes),('media-index.csv',csv_bytes),*payloads]:
  info=zipfile.ZipInfo(name,date_time=(2027,1,1,0,0,0));info.compress_type=zipfile.ZIP_DEFLATED;info.external_attr=0o644<<16;z.writestr(info,data)
with zipfile.ZipFile(archive) as z: assert z.testzip() is None and len(z.namelist())==len(assets)+4
summary=dict(assetCount=len(assets),zipBytes=archive.stat().st_size,zipSha256=hashlib.sha256(archive.read_bytes()).hexdigest(),zipPath='press/'+archive.name)
(root/'src/data/press-kit.json').write_text(json.dumps(dict(**summary,assets=assets),ensure_ascii=False,indent=2)+'\n')
print('Built approved editorial press kit:',summary)
