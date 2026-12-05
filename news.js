const newsList = document.querySelector("#news-list");
const archive = newsList.dataset.view === "archive";
const articles = [...festivalContent.news].sort((a, b) => b.date.localeCompare(a.date));
const articleId = archive ? new URLSearchParams(location.search).get("article") : null;
const article = articleId === null ? null : articles.find((item) => item.id === articleId);
const newsItems = articleId === null ? articles : article ? [article] : [];

if (articleId !== null) {
  const title = article ? article.title : "記事が見つかりません";
  document.querySelector("#news-title").textContent = title;
  document.title = title + "｜CoIUあんとー祭";
  const back = document.createElement("a");
  back.className = "news-more";
  back.href = "news.html";
  back.textContent = "← お知らせ一覧に戻る";
  newsList.after(back);
}

for (const item of newsItems) {
  const row = document.createElement("li");
  const date = document.createElement("time");
  date.dateTime = item.date;
  date.textContent = item.date.replaceAll("-", ".");
  const body = document.createElement("div");

  if (!article) {
    const heading = document.createElement("h3");
    const link = document.createElement("a");
    link.href = "news.html?article=" + encodeURIComponent(item.id);
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = item.title;
    heading.append(link);
    body.append(heading);
  }

  const description = article ? item.body || item.description : item.description;
  if (description) {
    const paragraph = document.createElement("p");
    paragraph.textContent = description;
    body.append(paragraph);
  }
  if (article && item.href) {
    const details = document.createElement("a");
    details.className = "news-more";
    details.href = item.href.startsWith("#") ? "index.html" + item.href : item.href;
    details.textContent = "詳細を見る →";
    body.append(details);
  }
  row.append(date, body);
  newsList.append(row);
}

if (!archive && articles.length > 0) {
  document.querySelector("#news .news-waiting").hidden = true;
  document.querySelector("#news .news-more").hidden = false;
}

if (archive && newsItems.length === 0 && articleId === null) {
  const empty = document.createElement("li");
  empty.className = "news-empty";
  empty.textContent = "更新をお待ちください";
  newsList.append(empty);
}
