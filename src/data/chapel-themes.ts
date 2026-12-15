import registry from './chapel-registry.json';
import garden from './garden-featured-look.json';
import manifest, {previewChoices} from './media';
import {previewPlacement,previewStyle} from '../lib/preview-layout';
import {url} from './site';
export const defaultChapel=registry.defaultChapel;
export const availableThemes=['candlelit-abbey','moonlit-cathedral','overgrown-chapel'];
export const picture=(id:string,sizes='(max-width:760px) 100vw, 720px')=>{
 const a=manifest.find(m=>m.id===id)!;
 return {src:url(a.variants.find(v=>v.width===a.targetWidth)?.path||a.path!),srcset:a.variants.map(v=>`${url(v.path)} ${v.width}w`).join(', '),sizes,width:a.targetWidth,height:a.targetHeight,alt:a.alt};
};
const settings:Record<string,{composition:string;gem:number|null;frame:number|null;foreground?:string;light:string;divider:string}>={
 'candlelit-abbey':{composition:'sanctuary',gem:1,frame:1,light:'74% 30%',divider:'abbey'},
 'moonlit-cathedral':{composition:'observatory',gem:3,frame:3,foreground:'COMPONENT-moonlit-ornate-frame',light:'12% 4%',divider:'moonlit'},
 'overgrown-chapel':{composition:'wildwood',gem:null,frame:null,foreground:'CHAPEL-overgrown-chapel-GAMEPLAY',light:'24% 12%',divider:'abbey'},
};
export const themes=Object.entries(registry.chapels).map(([id,record])=>{
 const config=settings[id];
 let jewel=null;
 if(config?.gem!==null&&config?.gem!==undefined&&config.frame!==null){
  const g=previewChoices.gemstones[config.gem],f=previewChoices.frames[config.frame];const b=previewPlacement(g,f);
  jewel={gem:{...picture(g.mediaId,'(max-width:760px) 72vw, 580px'),box:b.gem,style:previewStyle(b.gem)},frame:{...picture(f.mediaId,'(max-width:760px) 100vw, 780px'),box:b.frame,style:previewStyle(b.frame)}};
 }
 if(id==='overgrown-chapel'){const b=previewPlacement(garden.gem,garden.frame);jewel={gem:{...picture(garden.gem.mediaId,'(max-width:760px) 180px, 320px'),box:b.gem,style:previewStyle(b.gem)},frame:{...picture(garden.frame.mediaId,'(max-width:760px) 220px, 420px'),box:b.frame,style:previewStyle(b.frame)}};}
 return {id,name:record.displayName,availability:record.availability,palette:record.palette,enabled:!!config,
  composition:config?.composition||'legacy',light:config?.light||'50% 20%',
  pickerThumbnail:url(manifest.find(m=>m.id===`CHAPEL-${id}-ROUND-V3`)!.variants.find(v=>v.width===180)?.path||manifest.find(m=>m.id===`CHAPEL-${id}-ROUND-V3`)!.variants[0]?.path||manifest.find(m=>m.id===`CHAPEL-${id}-ROUND-V3`)!.path!),
  window:picture(`CHAPEL-${id}-ROUND-V3`,'(max-width:760px) 540px, 1000px'),
  environment:picture(`CHAPEL-${id}-HERO`),gameplay:picture(`CHAPEL-${id}-GAMEPLAY`,'(max-width:760px) 300px, 420px'),
  foreground:config?.foreground?picture(config.foreground):null,jewel,
  divider:url(`assets/game/branding/${config?.divider||'abbey'}-divider.svg`),
  featuredPair:id==='overgrown-chapel'?jewel:null,
  atelier:config?.gem!==null&&config?.gem!==undefined?{gem:config.gem,frame:config.frame}:null,
  landingUrl:record.themedWebsiteUrl};
});
