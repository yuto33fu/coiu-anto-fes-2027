const { title, logo, koiLarge, koiSmall } = festivalContent.images;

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
  for (const fish of document.querySelectorAll(".orbit img[data-koi]")) {
    const source = fish.dataset.koi === "large" ? koiLarge : koiSmall;
    useImage(source, (image) => {
      fish.src = image.src;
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
