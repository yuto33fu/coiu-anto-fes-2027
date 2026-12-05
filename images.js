const { title, logo, koiLarge, koiSmall } = festivalContent.images;

function useImage(source, apply) {
  if (!source) return;
  const image = new Image();
  image.addEventListener("load", () => apply(image), { once: true });
  image.addEventListener("error", () => console.warn("画像を読み込めませんでした:", source), { once: true });
  image.src = source;
}

const festivalTitle = document.querySelector("#festival");
if (festivalTitle) {
  useImage(title, (image) => {
    image.alt = "";
    image.className = "custom-title";
    festivalTitle.replaceChildren(image);
  });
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
