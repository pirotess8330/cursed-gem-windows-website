import { previewPlacement, previewStyle } from "../lib/preview-layout";
// Progressive enhancement: static links and separate comparison images remain usable.
document.querySelectorAll<HTMLElement>("[data-comparison]").forEach((root) => {
  const range = root.querySelector<HTMLInputElement>("input[type=range]");
  const after = root.querySelector<HTMLElement>(".comparison-after");
  range?.addEventListener("input", () => {
    if (after)
      after.style.clipPath = `inset(0 ${100 - Number(range.value)}% 0 0)`;
    root.style.setProperty("--reveal", `${range.value}%`);
  });
});
document.querySelectorAll<HTMLElement>("[data-gallery]").forEach((root) => {
  const cards = [...root.querySelectorAll<HTMLElement>("[data-category]")];
  const links = [
    ...root.querySelectorAll<HTMLAnchorElement>("[data-lightbox]"),
  ];
  const dialog = root.querySelector<HTMLDialogElement>("dialog");
  const image = dialog?.querySelector("img");
  const caption = dialog?.querySelector("figcaption");
  let current = 0;
  let trigger: HTMLElement | null = null;
  const visible = () =>
    [...root.querySelectorAll<HTMLAnchorElement>("[data-lightbox]")].filter(
      (link) => !link.closest<HTMLElement>("[data-category]")?.hidden,
    );
  const show = (link: HTMLAnchorElement) => {
    current = links.indexOf(link);
    if (image) {
      image.hidden = false;
      image.src = link.href;
      image.alt = link.dataset.caption || "";
    }
    if (caption) caption.textContent = link.dataset.caption || "";
  };
  root.querySelectorAll<HTMLButtonElement>("[data-filter]").forEach((button) =>
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      root
        .querySelectorAll("[data-filter]")
        .forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      cards.forEach(
        (card) =>
          (card.hidden = filter !== "All" && card.dataset.category !== filter),
      );
      const count = cards.filter((c) => !c.hidden).length;
      const status = root.querySelector("[role=status]");
      if (status)
        status.textContent = `${count} ${count === 1 ? "item" : "items"} in ${filter}.`;
      const empty = root.querySelector<HTMLElement>("[data-gallery-empty]");
      if (empty) empty.hidden = count !== 0;
    }),
  );
  links.forEach((link) =>
    link.addEventListener("click", (event) => {
      if (!dialog?.showModal) return;
      event.preventDefault();
      trigger = link;
      show(link);
      dialog.showModal();
    }),
  );
  const move = (delta: number) => {
    const list = visible();
    const active = links[current];
    const position = list.indexOf(active);
    const next = list[(position + delta + list.length) % list.length];
    if (next) show(next);
  };
  dialog
    ?.querySelector("[data-close]")
    ?.addEventListener("click", () => dialog.close());
  dialog?.addEventListener("close", () => trigger?.focus());
  dialog
    ?.querySelector("[data-previous]")
    ?.addEventListener("click", () => move(-1));
  dialog
    ?.querySelector("[data-next]")
    ?.addEventListener("click", () => move(1));
  dialog?.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") move(1);
    if (event.key === "ArrowLeft") move(-1);
  });
});
// Use delivered sprite crop offsets and opening bounds; do not recenter tight crops.
document
  .querySelectorAll<HTMLElement>("[data-customization]")
  .forEach((root) => {
    const update = (event?:Event) => {
      if(root.dataset.featuredPair==='true'){
       if(!event)return;
       root.querySelectorAll<HTMLSelectElement>('select[data-layer]').forEach(s=>{if(s.selectedOptions[0]?.dataset.featuredPair)s.selectedIndex=0;s.querySelectorAll('option[data-featured-pair]').forEach(o=>o.remove());});
       delete root.dataset.featuredPair;
      }
      const renderNow=!root.hasAttribute("data-defer-look")||root.dataset.lookReady==="true";
      const gem = root.querySelector<HTMLSelectElement>(
        'select[data-layer="gemstone"]',
      )?.selectedOptions[0];
      const frame = root.querySelector<HTMLSelectElement>(
        'select[data-layer="frame"]',
      )?.selectedOptions[0];
      const gemImage = root.querySelector<HTMLImageElement>(
        'img[data-layer="gemstone"]',
      );
      const frameImage = root.querySelector<HTMLImageElement>(
        'img[data-layer="frame"]',
      );
      for (const [option, image] of [
        [gem, gemImage],
        [frame, frameImage],
      ] as const) {
        if (option?.dataset.src && image && renderNow) {
          if (option.dataset.sources) image.srcset=option.dataset.sources; else image.removeAttribute("srcset");
          image.src = option.dataset.src;
          image.alt = option.textContent || "Selected component";
        }
      }
      if (
        !gem?.dataset.crop ||
        !frame?.dataset.crop ||
        !gem.dataset.bounds ||
        !frame.dataset.bounds ||
        !gemImage ||
        !frameImage
      )
        return;
      const layout = previewPlacement(
        {
          crop: JSON.parse(gem.dataset.crop),
          bounds: JSON.parse(gem.dataset.bounds),
        },
        {
          crop: JSON.parse(frame.dataset.crop),
          bounds: JSON.parse(frame.dataset.bounds),
        },
      );
      gemImage.style.cssText = previewStyle(layout.gem);
      frameImage.style.cssText = previewStyle(layout.frame);
      root.querySelectorAll<HTMLButtonElement>('[data-visual-choice]').forEach(b=>{
        const select=root.querySelector<HTMLSelectElement>(`select[data-layer="${b.dataset.visualChoice}"]`);
        b.setAttribute('aria-pressed',String(select?.selectedIndex===Number(b.dataset.choiceIndex)));
      });
      const label=root.querySelector('[data-atelier-selection]');
      if(label)label.textContent=`${gem.textContent?.trim()} gemstone · ${frame.textContent?.trim()} frame`;
    };
    root
      .querySelectorAll("select[data-layer]")
      .forEach((select) => select.addEventListener("change", update));
    root.querySelectorAll<HTMLButtonElement>('[data-visual-choice]').forEach(b=>b.addEventListener('click',()=>{
      const select=root.querySelector<HTMLSelectElement>(`select[data-layer="${b.dataset.visualChoice}"]`);
      if(select){select.selectedIndex=Number(b.dataset.choiceIndex);select.dispatchEvent(new Event('change',{bubbles:true}));}
    }));
    if(root.hasAttribute('data-defer-look')&&'IntersectionObserver' in window){const observe=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){root.dataset.lookReady='true';update();observe.disconnect()}},{rootMargin:'150px'});observe.observe(root)}else if(root.hasAttribute('data-defer-look'))root.dataset.lookReady='true';
    update();
  });

// Hidden without JavaScript; passive, frame-coalesced scroll updates.
const returnTop = document.querySelector<HTMLButtonElement>(".return-top");
if (returnTop) {
  let scheduled = false;
  const updateReturnTop = () => {
    returnTop.hidden = window.scrollY < Math.max(320, window.innerHeight * 0.7);
    scheduled = false;
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!scheduled) {
        scheduled = true;
        window.requestAnimationFrame(updateReturnTop);
      }
    },
    { passive: true },
  );
  window.addEventListener("resize", updateReturnTop);
  window.addEventListener("pageshow", updateReturnTop);
  returnTop.addEventListener("click", () => {
    document
      .querySelector<HTMLElement>("#main")
      ?.focus({ preventScroll: true });
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  });
  updateReturnTop();
}

// V2 progressive enhancement: native links, disclosure, range and selects remain the baseline.
document.documentElement.classList.add("js");
const mobileMenu = document.querySelector<HTMLDetailsElement>(".mobile-nav");
const menuSummary = mobileMenu?.querySelector<HTMLElement>("summary");
const closeMenu = (restore = true) => {
  if (!mobileMenu) return;
  mobileMenu.open = false;
  if (restore) menuSummary?.focus();
};
mobileMenu?.addEventListener("toggle", () => {
  document.body.classList.toggle("menu-open", mobileMenu.open);
  document.querySelectorAll<HTMLElement>("main,.site-footer").forEach(el => el.inert = mobileMenu.open);
  menuSummary?.setAttribute("aria-expanded", String(mobileMenu.open));
});
mobileMenu?.querySelector("[data-menu-close]")?.addEventListener("click", () => closeMenu());
mobileMenu?.addEventListener("keydown", (event) => {
  if (!mobileMenu.open) return;
  if (event.key === "Escape") { event.preventDefault(); closeMenu(); }
  if (event.key === "Tab") {
    const controls = [...mobileMenu.querySelectorAll<HTMLElement>("summary,a[href],button")].filter(e => e.getClientRects().length);
    const first = controls[0], last = controls.at(-1);
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
  }
});
document.addEventListener("pointerdown", e => { if (mobileMenu?.open && e.target instanceof Node && !mobileMenu.contains(e.target)) closeMenu(false); });
window.matchMedia("(min-width:761px)").addEventListener("change", e => { if (e.matches) closeMenu(false); });

const dock = document.querySelector<HTMLElement>(".download-strip");
const otherBadges = [...document.querySelectorAll<HTMLAnchorElement>(".play-badge")].filter(b=>!dock?.contains(b));
const updateDock = () => {
  if (!dock) return;
  const inView = (e: Element) => {const b=e.getBoundingClientRect();return b.height>0&&b.bottom>0&&b.top<innerHeight&&b.right>0&&b.left<innerWidth;};
  const visibleBadge = otherBadges.some(b => !!b.getClientRects().length && inView(b));
  const modalOpen = !!document.querySelector("dialog[open]");
  const footer = document.querySelector(".site-footer");
  // Hide when a foreground control occupies the docking area rather than covering it.
  const collidingControl = [...document.querySelectorAll<HTMLElement>("main a,main button,main input,main select,main summary")].some(el => {
    const b=el.getBoundingClientRect();return b.height>0&&b.bottom>innerHeight-82&&b.top<innerHeight-8&&b.right>innerWidth*.25&&b.left<innerWidth*.75;
  });
  dock.hidden = scrollY<120 || visibleBadge || modalOpen || !!mobileMenu?.open || !!(footer&&inView(footer)) || collidingControl;
};
if (dock) {
  const observer=new IntersectionObserver(updateDock,{threshold:[0,.01,1]});otherBadges.forEach(b=>observer.observe(b));
  let dockFrame=false;
  window.addEventListener("scroll",()=>{if(!dockFrame){dockFrame=true;requestAnimationFrame(()=>{updateDock();dockFrame=false;});}},{passive:true});
  window.addEventListener("resize",updateDock);mobileMenu?.addEventListener("toggle",updateDock);
  document.querySelectorAll("dialog").forEach(d=>d.addEventListener("toggle",updateDock));
  updateDock();
}

document.querySelectorAll<HTMLElement>("[data-chapel-journey]").forEach(root=>{
  root.querySelectorAll<HTMLButtonElement>("[data-chapel-choice]").forEach(button=>button.addEventListener("click",()=>{
    const data=button.dataset;
    root.style.cssText=(data.theme||"")+`;--light-origin:${data.origin||'50% 50%'}`;
    root.dataset.composition=data.composition||'legacy';
    const foreground=root.querySelector<HTMLImageElement>('[data-journey-foreground]');
    if(foreground){foreground.hidden=!data.foreground;if(window.ggwTheme?.imageWhenNear)window.ggwTheme.imageWhenNear(foreground,data.foreground?{src:data.foreground,width:512,height:512}:null);else if(data.foreground)foreground.src=data.foreground;}
    const artCaption=root.querySelector('[data-journey-caption]');if(artCaption)artCaption.textContent=data.caption||'';
    root.querySelectorAll("[data-chapel-choice]").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
    const image=root.querySelector<HTMLImageElement>(".journey-window img");
    const environment=root.querySelector<HTMLImageElement>("[data-journey-environment]");
    if(image&&data.window){if(data.windowSizes)image.sizes=data.windowSizes;if(!window.ggwTheme?.imageWhenNear){if(data.windowSources){image.srcset=data.windowSources;}else{image.removeAttribute("srcset");}}if(window.ggwTheme?.imageWhenNear)window.ggwTheme.imageWhenNear(image,{src:data.window,srcset:data.windowSources,sizes:data.windowSizes,width:Number(data.windowWidth),height:Number(data.windowHeight)});else image.src=data.window;image.alt=data.caption||`${data.name} restored chapter 1 window.`;image.width=Number(data.windowWidth);image.height=Number(data.windowHeight);}
    if(environment&&data.environment){if(window.ggwTheme?.imageWhenNear)window.ggwTheme.imageWhenNear(environment,{src:data.environment,width:800,height:450});else environment.src=data.environment;}
    const title=root.querySelector("[data-journey-title]"),description=root.querySelector("[data-journey-description]"),access=root.querySelector("[data-journey-access]"),link=root.querySelector<HTMLAnchorElement>("[data-journey-link]");
    if(title)title.textContent=data.name||"";if(description)description.textContent=data.description||"";if(access)access.textContent=data.access||"";if(link&&data.path)link.href=data.path;window.ggwTheme?.updateLinks?.();
  }));
});

// Silent local clips load only by explicit request. One playing at a time; never autoplay.
const localVideos=[...document.querySelectorAll<HTMLVideoElement>(".media video")];
const videoObserver=new IntersectionObserver(entries=>{entries.forEach(e=>{const v=e.target as HTMLVideoElement;if(!e.isIntersecting)v.pause();});},{threshold:0});
localVideos.forEach(video=>{
  const shell=document.createElement("div");shell.className="video-shell";video.parentNode?.insertBefore(shell,video);shell.append(video);
  const button=document.createElement("button");button.type="button";button.className="video-play";
  const caption=video.closest("figure")?.querySelector("figcaption")?.textContent?.trim()||"gameplay clip";
  button.setAttribute("aria-label",`Play ${caption}`);const symbol=document.createElement("span");symbol.textContent="▶";symbol.setAttribute("aria-hidden","true");button.append(symbol);shell.append(button);
  video.controls=false;video.playsInline=true;
  button.addEventListener("click",async()=>{video.controls=true;button.hidden=true;try{await video.play();}catch{button.hidden=false;video.controls=false;}});
  video.addEventListener("play",()=>{localVideos.forEach(other=>{if(other!==video)other.pause();});button.hidden=true;video.controls=true;});
  video.addEventListener("ended",()=>{button.hidden=false;video.controls=false;});
  videoObserver.observe(video);
});
document.addEventListener("visibilitychange",()=>{if(document.hidden)localVideos.forEach(v=>v.pause());});
const ambientObserver=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle("is-in-view",e.isIntersecting)));
document.querySelectorAll("[data-ambient]").forEach(el=>ambientObserver.observe(el));
