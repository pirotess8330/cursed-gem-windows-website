// Progressive enhancement: static links and separate comparison images remain usable.
document.querySelectorAll<HTMLElement>("[data-comparison]").forEach((root) => {
  const range = root.querySelector<HTMLInputElement>("input[type=range]");
  const after = root.querySelector<HTMLElement>(".comparison-after");
  range?.addEventListener("input", () => {
    if (after)
      after.style.clipPath = `inset(0 ${100 - Number(range.value)}% 0 0)`;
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
    links.filter(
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
// Approved component delivery contract: selectors provide data-layer and data-src
// options. Separate layers preserve original components without recoloring them.
document
  .querySelectorAll<HTMLElement>("[data-customization]")
  .forEach((root) => {
    root
      .querySelectorAll<HTMLSelectElement>("select[data-layer]")
      .forEach((select) =>
        select.addEventListener("change", () => {
          const option = select.selectedOptions[0];
          const layer = root.querySelector<HTMLImageElement>(
            `img[data-layer="${select.dataset.layer}"]`,
          );
          if (layer && option.dataset.src) {
            layer.src = option.dataset.src;
            layer.alt = option.textContent || "Selected game component";
          }
        }),
      );
  });
