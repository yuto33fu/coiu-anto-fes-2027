const menu = document.querySelector(".site-menu");
menu.querySelector("nav").addEventListener("click", (event) => {
  if (event.target.closest("a")) menu.open = false;
});
document.addEventListener("click", (event) => {
  if (menu.open && !menu.contains(event.target)) menu.open = false;
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});

const motion = document.querySelector(".motion");
const decor = document.querySelector(".festival-decor");
motion.addEventListener("click", () => {
  const paused = decor.classList.toggle("paused");
  motion.setAttribute("aria-pressed", String(paused));
  motion.setAttribute("aria-label", paused ? "飾りの動きを再開" : "飾りの動きを一時停止");
  motion.textContent = paused ? "▷" : "Ⅱ";
});

const icons = {
  booth: '<path d="M6 20h36L36 10H12L6 20Zm4 0v18h28V20M19 38V27h10v11M16 10l-3 10m19-10 3 10"/>',
  exhibition: '<rect x="7" y="9" width="34" height="30" rx="2"/><path d="m10 33 10-10 7 6 5-5 6 6"/><circle cx="30" cy="17" r="3"/>',
  stage: '<path d="M7 10h34v28H7zm0 25c10-3 14-14 14-25m20 25c-10-3-14-14-14-25M18 38h12"/>',
};
const programList = document.querySelector("#program-list");
if (festivalContent.programs.length > 0) {
  document.querySelector("#program").hidden = false;
  menu.querySelector('a[href="#program"]').hidden = false;
}
for (const program of festivalContent.programs) {
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = '<div class="card-art"><svg viewBox="0 0 48 48" aria-hidden="true"></svg></div><div class="card-copy"><p class="eyebrow"></p><h3></h3><p class="description"></p></div>';
  card.querySelector("svg").innerHTML = icons[program.icon] ?? icons.exhibition;
  card.querySelector(".eyebrow").textContent = program.english;
  card.querySelector("h3").textContent = program.name;
  card.querySelector(".description").textContent = program.description;
  programList.append(card);
}

const instagramPost = festivalContent.instagramUrl.match(/^https:\/\/(?:www\.)?instagram\.com\/(p|reel)\/([\w-]+)(?:[/?#]|$)/);
if (instagramPost) {
  const url = "https://www.instagram.com/" + instagramPost[1] + "/" + instagramPost[2] + "/";
  const frame = document.createElement("iframe");
  frame.title = "あんとー祭 PV（Instagram）";
  frame.src = url + "embed/";
  frame.loading = "lazy";
  frame.allowFullscreen = true;
  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "InstagramでPVを開く ↗";
  const pv = document.querySelector("#pv");
  pv.replaceChildren(frame, link);
  pv.hidden = false;
}

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.parentElement.classList.remove("line-pending");
        observer.unobserve(entry.target);
      }
    }
  });
  for (const section of document.querySelectorAll("[data-line-edge]:not([hidden])")) {
    const marker = document.createElement("span");
    marker.className = "line-marker";
    marker.setAttribute("aria-hidden", "true");
    section.append(marker);
    section.classList.add("line-pending");
    observer.observe(marker);
  }
}

const festivalMessage = document.querySelector("#message");
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  festivalMessage.classList.add("message-pending");
  const messageObserver = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      festivalMessage.classList.remove("message-pending");
      messageObserver.disconnect();
    }
  }, { threshold: 0.24 });
  messageObserver.observe(festivalMessage);
}
