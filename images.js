const { title, logo, flyer } = festivalContent.images;

function useImage(source, apply) {
  if (!source) return;
  const image = new Image();
  image.addEventListener("load", () => apply(image), { once: true });
  image.addEventListener("error", () => console.warn("画像を読み込めませんでした:", source), { once: true });
  image.src = source;
}

// Coordinates follow the seams in the 2048 × 1536 title artwork.
const titleRegions = [
  [[675,375],[879,375],[880,493],[830,516],[843,574],[864,629],[880,662],[870,686],[675,686]],
  [[879,375],[1037,375],[1037,686],[870,686],[880,662],[864,629],[843,574],[830,516],[880,493]],
  [[1037,375],[1148,375],[1148,686],[1037,686]],
  [[1148,375],[1355,375],[1355,686],[1148,686]],
  [[215,670],[542,670],[542,1035],[215,1035]],
  [[542,683],[873,683],[873,1035],[542,1035]],
  [[873,686],[1145,686],[1145,1035],[873,1035]],
  [[1145,780],[1452,780],[1452,910],[1145,910]],
  [[1452,650],[1837,650],[1837,1035],[1452,1035]],
];

function animateTitle(image) {
  const art = document.createElement("span");
  art.className = "title-art";
  art.append(image);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return art;

  const pieces = document.createElement("span");
  pieces.className = "title-pieces";
  pieces.setAttribute("aria-hidden", "true");
  titleRegions.forEach((region, index) => {
    const piece = image.cloneNode();
    piece.className = "title-piece";
    piece.style.clipPath = "polygon(" + region.map(([x, y]) => (x / 20.48) + "% " + (y / 15.36) + "%").join(", ") + ")";
    piece.style.animationDelay = (index * 95) + "ms";
    pieces.append(piece);
  });
  art.append(pieces);
  return art;
}

const festivalTitle = document.querySelector("#festival");
if (festivalTitle) {
  const initialTitle = festivalTitle.querySelector(".custom-title");
  const titleUrl = title ? new URL(title, document.baseURI).href : initialTitle.src;
  if (titleUrl === initialTitle.src) {
    const hop = () => festivalTitle.replaceChildren(animateTitle(initialTitle));
    if (initialTitle.complete && initialTitle.naturalWidth) hop();
    else initialTitle.addEventListener("load", hop, { once: true });
  } else {
    useImage(title, (image) => {
      image.alt = "";
      image.className = "custom-title";
      const isFestivalArt = new URL(image.src).pathname.endsWith("/assets/custom/anto-title.png");
      festivalTitle.replaceChildren(isFestivalArt ? animateTitle(image) : image);
    });
  }
}

useImage(logo, (image) => {
  for (const mark of document.querySelectorAll(".brand-mark")) {
    image.alt = "";
    image.className = "custom-logo";
    mark.replaceWith(image.cloneNode());
  }
});

const flyerPaper = document.querySelector(".flyer-paper");
if (flyerPaper) {
  useImage(flyer, (image) => {
    image.alt = "CoIUあんとー祭の開催案内チラシ";
    image.className = "flyer-image";
    const dialog = document.querySelector(".flyer-dialog");
    const zoomLink = document.createElement("a");
    zoomLink.className = "flyer-open";
    zoomLink.href = image.src;
    zoomLink.target = "_blank";
    zoomLink.rel = "noopener";
    zoomLink.setAttribute("aria-label", "開催案内チラシを全体表示する");
    zoomLink.append(image);
    const hint = document.createElement("span");
    hint.className = "flyer-open-hint";
    hint.textContent = "全体を見る ↗";
    hint.setAttribute("aria-hidden", "true");
    zoomLink.append(hint);
    flyerPaper.replaceChildren(zoomLink);

    if (typeof dialog?.showModal !== "function") return;
    zoomLink.setAttribute("aria-haspopup", "dialog");
    const viewport = dialog.querySelector(".flyer-dialog-scroll");
    const enlarged = image.cloneNode();
    enlarged.className = "flyer-enlarged-image";
    viewport.append(enlarged);

    const fingers = new Map();
    let scale = 1;
    let x = 0;
    let y = 0;
    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

    function render() {
      const fit = Math.min(viewport.clientWidth / image.naturalWidth, viewport.clientHeight / image.naturalHeight);
      const maxX = Math.max(0, (image.naturalWidth * fit * scale - viewport.clientWidth) / 2);
      const maxY = Math.max(0, (image.naturalHeight * fit * scale - viewport.clientHeight) / 2);
      x = clamp(x, -maxX, maxX);
      y = clamp(y, -maxY, maxY);
      viewport.classList.toggle("is-zoomed", scale > 1);
      enlarged.style.transform = `translate(${x}px,${y}px) scale(${scale})`;
    }

    viewport.addEventListener("pointerdown", (event) => {
      if (fingers.size >= 2 || (event.pointerType !== "touch" && (event.button !== 0 || scale === 1))) return;
      viewport.setPointerCapture(event.pointerId);
      fingers.set(event.pointerId, [event.clientX, event.clientY]);
    });

    viewport.addEventListener("pointermove", (event) => {
      if (!fingers.has(event.pointerId)) return;
      const previous = [...fingers.values()];
      fingers.set(event.pointerId, [event.clientX, event.clientY]);
      const current = [...fingers.values()];
      if (current.length === 2) {
        const before = Math.hypot(previous[0][0] - previous[1][0], previous[0][1] - previous[1][1]);
        const after = Math.hypot(current[0][0] - current[1][0], current[0][1] - current[1][1]);
        if (before === 0) return;
        const rect = viewport.getBoundingClientRect();
        const fromX = (previous[0][0] + previous[1][0]) / 2 - rect.left - rect.width / 2;
        const fromY = (previous[0][1] + previous[1][1]) / 2 - rect.top - rect.height / 2;
        const toX = (current[0][0] + current[1][0]) / 2 - rect.left - rect.width / 2;
        const toY = (current[0][1] + current[1][1]) / 2 - rect.top - rect.height / 2;
        const next = clamp(scale * after / before, 1, 4);
        x = toX - (fromX - x) * next / scale;
        y = toY - (fromY - y) * next / scale;
        scale = next;
      } else {
        x += current[0][0] - previous[0][0];
        y += current[0][1] - previous[0][1];
      }
      render();
    });
    for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
      viewport.addEventListener(type, (event) => fingers.delete(event.pointerId));
    }

    viewport.addEventListener("dblclick", (event) => {
      event.preventDefault();
      if (scale > 1) {
        scale = 1;
        x = y = 0;
      } else {
        const rect = viewport.getBoundingClientRect();
        scale = 2.25;
        x = (event.clientX - rect.left - rect.width / 2) * (1 - scale);
        y = (event.clientY - rect.top - rect.height / 2) * (1 - scale);
      }
      render();
    });

    zoomLink.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      dialog.showModal();
    });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      fingers.clear();
      scale = 1;
      x = 0;
      y = 0;
      viewport.classList.remove("is-zoomed");
      enlarged.style.transform = "";
      zoomLink.focus({ preventScroll: true });
    });
  });
}
