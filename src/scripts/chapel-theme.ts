// The parser bootstrap and this controller consume the same generated registry snapshot.
export {};
declare global { interface Window { ggwTheme:any; } }
const api=window.ggwTheme;
if(api){
 const {state,byId,color,image,mountHero}=api;
 // Reserve dimensions immediately; hydrate offscreen themed images only near the viewport.
 const pending=new WeakMap<HTMLImageElement,any>();
 const nearObserver='IntersectionObserver' in window?new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){const el=e.target as HTMLImageElement;const value=pending.get(el);if(value)image(el,value);pending.delete(el);nearObserver?.unobserve(el)}}),{rootMargin:'150px'}):null;
 const imageWhenNear=(el:HTMLImageElement|null,value:any)=>{if(!el)return;if(!nearObserver){image(el,value);return}if(!value){pending.delete(el);nearObserver?.unobserve(el);image(el,null);return}el.hidden=false;el.width=value.width;el.height=value.height;const r=el.getBoundingClientRect();if(r.top<innerHeight+150&&r.bottom>0){pending.delete(el);nearObserver?.unobserve(el);image(el,value)}else{pending.set(el,value);nearObserver.observe(el)}};
 api.imageWhenNear=imageWhenNear;
 const picker=document.querySelector<HTMLDialogElement>('#chapel-picker');
 const open=document.querySelector<HTMLButtonElement>('[data-open-chapels]');
 let opener:HTMLElement|null=null;
 const linkTo=(id:string)=>{const u=new URL(location.href);u.searchParams.set('chapel',id);return u};
 const updateLinks=()=>document.querySelectorAll<HTMLAnchorElement>('a[href]').forEach(a=>{
  const u=new URL(a.href);if(u.origin!==location.origin||!u.pathname.endsWith('/')||a.hasAttribute('download'))return;
  // Local anchors stay anchors; same-site page navigation retains attribution and theme.
  if(a.getAttribute('href')?.startsWith('#'))return;
  u.searchParams.set('chapel',state.id);for(const[k,v]of new URL(location.href).searchParams)if(k!=='chapel'&&!u.searchParams.has(k))u.searchParams.set(k,v);a.href=u.href;
 });
 api.updateLinks=updateLinks;
 const reorder=(root:Element,children:string,attribute:string)=>{const a=[...root.querySelectorAll<HTMLElement>(children)];const current=a.find(e=>e.getAttribute(attribute)===state.id);if(current)root.prepend(current);const rest=a.filter(e=>e!==current).sort((a,b)=>state.themes.findIndex((t:any)=>t.id===a.getAttribute(attribute))-state.themes.findIndex((t:any)=>t.id===b.getAttribute(attribute)));rest.forEach(e=>root.append(e))};
 const apply=(id:string,{persist=false,writeUrl=false,reset=false}={})=>{
  state.id=api.available(id)?id:state.defaultChapel;const theme=byId.get(state.id);color(state.id);mountHero();
  image(document.querySelector('[data-theme-control-gem]'),theme.jewel?{...theme.jewel.gem,sizes:'32px'}:null);
  image(document.querySelector('[data-theme-control-frame]'),theme.jewel?{...theme.jewel.frame,sizes:'32px'}:null);
  image(document.querySelector('[data-theme-control-window]'),theme.jewel?null:{...theme.window,sizes:'32px'});
  if(persist)try{localStorage.setItem(state.key,state.id)}catch{}
  if(reset)try{localStorage.removeItem(state.key)}catch{}
  if(writeUrl){const u=linkTo(state.id);if(reset)u.searchParams.delete('chapel');history.replaceState(null,'',u)}
  document.querySelectorAll('[data-current-chapel]').forEach(e=>e.textContent=theme.name);
  document.querySelectorAll('[data-global-chapel]').forEach(e=>e.setAttribute('aria-pressed',String(e.getAttribute('data-global-chapel')===state.id)));
  document.querySelectorAll<HTMLImageElement>('[data-theme-gameplay]').forEach(e=>{imageWhenNear(e,theme.gameplay);e.alt=theme.gameplay.alt});
  document.querySelectorAll('[data-theme-gameplay-caption]').forEach(e=>e.textContent=theme.name+' · Authentic gameplay capture');
  document.querySelectorAll('[data-themed-restoration]').forEach(root=>{
   const i=root.querySelector<HTMLImageElement>('img');imageWhenNear(i,theme.window);if(i)i.alt=theme.name+' — first round restoration window, fully restored';
   root.querySelector('[data-restoration-name]')!.textContent=theme.name;const cap=root.querySelector('figcaption');if(cap)cap.textContent=theme.name+' first round restoration window.';
  });
  document.querySelectorAll<HTMLImageElement>('.jewel-divider img').forEach(i=>{i.src=theme.divider});
  document.querySelectorAll('[data-chapel-catalogue]').forEach(root=>reorder(root,':scope > [data-chapel]','data-chapel'));
  document.querySelectorAll<HTMLElement>('[data-featured-order]').forEach(e=>e.hidden=false);
  document.querySelectorAll('[data-chapel-journey]').forEach(root=>{
   const selector=root.querySelector('.chapel-selector');if(selector){const button=selector.querySelector<HTMLButtonElement>(`[data-path*="/${state.id}/"]`);if(button){selector.prepend(button);const rest=[...selector.querySelectorAll<HTMLButtonElement>('[data-chapel-choice]')].filter(b=>b!==button).sort((a,b)=>state.themes.findIndex((t:any)=>a.dataset.path?.includes('/'+t.id+'/'))-state.themes.findIndex((t:any)=>b.dataset.path?.includes('/'+t.id+'/')));rest.forEach(b=>selector.append(b));button.click();selector.scrollLeft=0;}}
  });
  document.querySelectorAll<HTMLElement>('[data-customization]').forEach(root=>{
   if(root.dataset.manualLook==='true')return;
   root.querySelectorAll('option[data-featured-pair]').forEach(e=>e.remove());delete root.dataset.featuredPair;
   if(theme.featuredPair){
    root.dataset.featuredPair='true';
    for(const role of ['gem','frame']){const layer=role==='gem'?'gemstone':'frame',select=root.querySelector<HTMLSelectElement>(`select[data-layer="${layer}"]`),art=root.querySelector<HTMLImageElement>(`img[data-layer="${layer}"]`);if(select){const option=new Option(theme.featuredPairLabel+' — featured pair','featured-'+theme.id);option.disabled=true;option.dataset.featuredPair='true';select.append(option);select.selectedIndex=select.options.length-1;}if(art){art.alt=theme.featuredPair[role].alt;art.style.cssText=theme.featuredPair[role].style;imageWhenNear(art,{...theme.featuredPair[role],sizes:"(max-width:760px) 340px, 470px"});}}
    root.querySelectorAll('[data-visual-choice]').forEach(b=>b.setAttribute('aria-pressed','false'));
    const selection=root.querySelector('[data-atelier-selection]');if(selection)selection.textContent=theme.featuredPairLabel+' gemstone · Matching ornamental setting (optional cosmetics)';
   }
   if(theme.atelier){for(const layer of ['gemstone','frame']){const s=root.querySelector<HTMLSelectElement>(`select[data-layer="${layer}"]`);if(s){s.selectedIndex=theme.atelier[layer==='gemstone'?'gem':'frame'];s.dispatchEvent(new Event('change',{bubbles:true}))}}}
   let note=root.querySelector('[data-atelier-default-note]');if(!note){note=document.createElement('p');note.setAttribute('data-atelier-default-note','');note.className='fineprint';root.querySelector('.atelier-controls')?.append(note)}
   note.textContent=theme.featuredPair?'Starts with the authentic '+theme.featuredPairLabel+' setting (optional cosmetics). Choosing a manual look returns to the original sixteen promotional combinations.':theme.atelier?'Starts with '+theme.name+' artwork. Your manual choices stay selected.':'Existing original jewel choices remain available.';
  });
  const gallery=document.querySelector('.gallery-grid');if(gallery){[...gallery.children].filter(el=>el.querySelector(`a[href*="/${state.id}/"],img[src*="/${state.id}/"]`)).reverse().forEach(el=>gallery.prepend(el))}
  updateLinks();document.dispatchEvent(new CustomEvent('chapelthemechange',{detail:{id:state.id}}));
 };
 document.querySelectorAll<HTMLElement>('[data-customization]').forEach(root=>root.addEventListener('change',e=>{if(e.isTrusted)root.dataset.manualLook='true'}));
 document.querySelectorAll<HTMLButtonElement>('[data-visual-choice]').forEach(b=>b.addEventListener('click',e=>{if(e.isTrusted)b.closest<HTMLElement>('[data-customization]')!.dataset.manualLook='true'}));
 document.querySelectorAll<HTMLDetailsElement>('.other-gameplay').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)d.querySelectorAll<HTMLVideoElement>('[data-deferred-poster]').forEach(v=>{v.poster=v.dataset.deferredPoster!})}));
 const close=()=>picker?.close();
 open?.addEventListener('click',()=>{if(!picker)return;opener=open;const nav=document.querySelector<HTMLDetailsElement>('.mobile-nav');if(nav)nav.open=false;picker.querySelectorAll<HTMLImageElement>('[data-picker-image]').forEach(i=>{if(!i.src)i.src=i.dataset.pickerImage!});picker.showModal();document.body.classList.add('picker-open');picker.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus()});
 picker?.querySelector('[data-close-chapels]')?.addEventListener('click',close);
 picker?.addEventListener('close',()=>{document.body.classList.remove('picker-open');opener?.focus()});
 picker?.querySelectorAll<HTMLButtonElement>('[data-global-chapel]').forEach(b=>b.addEventListener('click',()=>{apply(b.dataset.globalChapel!,{persist:true,writeUrl:true});close()}));
 picker?.querySelector('[data-reset-chapel]')?.addEventListener('click',()=>{apply(state.defaultChapel,{reset:true,writeUrl:true});close()});
 picker?.querySelector('[data-share-chapel]')?.addEventListener('click',async()=>{const status=picker.querySelector('[data-share-status]')!;try{await navigator.clipboard.writeText(linkTo(state.id).href);status.textContent='Chapel link copied.'}catch{status.textContent='Copy this link: '+linkTo(state.id).href}});
 window.addEventListener('popstate',()=>{const q=new URL(location.href).searchParams.get('chapel');apply(q&&api.available(q)?q:state.defaultChapel)});
 apply(state.id);
}
