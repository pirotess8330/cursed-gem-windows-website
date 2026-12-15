import registry from './chapel-registry.json';
import featuredLooks from './chapel-featured-looks.json';
import manifest, {previewChoices} from './media';
import {previewPlacement,previewStyle} from '../lib/preview-layout';
import {url} from './site';
export const defaultChapel=registry.defaultChapel;
export const availableThemes=Object.keys(registry.chapels);
export const picture=(id:string,sizes='(max-width:760px) 100vw, 720px')=>{
 const a=manifest.find(m=>m.id===id)!;
 return {src:url(a.variants.find(v=>v.width===a.targetWidth)?.path||a.path!),srcset:a.variants.map(v=>`${url(v.path)} ${v.width}w`).join(', '),sizes,width:a.targetWidth,height:a.targetHeight,alt:a.alt};
};
const settings:Record<string,{composition:string;gem:number|null;frame:number|null;foreground?:string;light:string;divider:string}>={
 'candlelit-abbey':{composition:'sanctuary',gem:1,frame:1,light:'74% 30%',divider:'abbey'},
 'moonlit-cathedral':{composition:'observatory',gem:3,frame:3,foreground:'COMPONENT-moonlit-ornate-frame',light:'12% 4%',divider:'moonlit'},
 'overgrown-chapel':{composition:'wildwood',gem:null,frame:null,foreground:'CHAPEL-overgrown-chapel-GAMEPLAY',light:'24% 12%',divider:'abbey'},
 'blooming-cloister':{composition:'rose-arbour',gem:null,frame:null,light:'78% 16%',divider:'abbey'},
 'crimson-vespers':{composition:'ruby-vault',gem:null,frame:null,light:'93% 38%',divider:'abbey'},
 'obsidian-organum':{composition:'black-organ',gem:null,frame:null,light:'63% 5%',divider:'moonlit'},
 'emerald-abyss':{composition:'root-sanctum',gem:null,frame:null,light:'44% 65%',divider:'abbey'},
 'astral-basilica':{composition:'opal-dawn',gem:null,frame:null,light:'88% 0%',divider:'moonlit'},
 'cathedral-of-cascades':{composition:'silver-current',gem:null,frame:null,light:'78% 12%',divider:'moonlit'},
};
export const themes=Object.entries(registry.chapels).map(([id,record])=>{
 const config=settings[id];
 let jewel=null;
 if(config?.gem!==null&&config?.gem!==undefined&&config.frame!==null){
  const g=previewChoices.gemstones[config.gem],f=previewChoices.frames[config.frame];const b=previewPlacement(g,f);
  jewel={gem:{...picture(g.mediaId,'(max-width:760px) 72vw, 580px'),box:b.gem,style:previewStyle(b.gem)},frame:{...picture(f.mediaId,'(max-width:760px) 100vw, 780px'),box:b.frame,style:previewStyle(b.frame)}};
 }
 const native=featuredLooks[id as keyof typeof featuredLooks];
 if(config?.gem===null&&native){const b=previewPlacement(native.gem,native.frame);jewel={gem:{...picture(native.gem.mediaId,'(max-width:760px) 250px, 420px'),box:b.gem,style:previewStyle(b.gem)},frame:{...picture(native.frame.mediaId,'(max-width:760px) 320px, 650px'),box:b.frame,style:previewStyle(b.frame)}};}
 return {id,name:record.displayName,availability:record.availability,palette:record.palette,enabled:!!config,
  composition:config?.composition||'legacy',light:config?.light||'50% 20%',
  pickerThumbnail:url(manifest.find(m=>m.id===`CHAPEL-${id}-ROUND-V3`)!.variants.find(v=>v.width===180)?.path||manifest.find(m=>m.id===`CHAPEL-${id}-ROUND-V3`)!.variants[0]?.path||manifest.find(m=>m.id===`CHAPEL-${id}-ROUND-V3`)!.path!),
  window:picture(`CHAPEL-${id}-ROUND-V3`,'(max-width:760px) 540px, 1000px'),
  environment:picture(`CHAPEL-${id}-HERO`),gameplay:picture(`CHAPEL-${id}-GAMEPLAY`,'(max-width:760px) 300px, 420px'),
  foreground:config?.foreground?picture(config.foreground):null,jewel,
  divider:url(`assets/game/branding/${config?.divider||'abbey'}-divider.svg`),
  featuredPair:config?.gem===null?jewel:null,
  featuredPairLabel:record.displayName+' ornate',
  atelier:config?.gem!==null&&config?.gem!==undefined?{gem:config.gem,frame:config.frame}:null,
  landingUrl:record.themedWebsiteUrl};
});
