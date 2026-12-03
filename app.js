const CAT_LABELS = {
  politics: "سیاسی",
  science: "علمی",
  religion: "مذهبی"
};

// ساخت کارت خبر
function card(a) {
  return 
    <a class="card" href="article.html?id=${a.id}">
      <img src="${a.image}" alt="${a.title}" loading="lazy" />
      <div class="card-body">
        <span class="cat">${CAT_LABELS[a.category] || ""}</span>
        <h3>${a.title}</h3>
        <p>${a.excerpt}</p>
        <div class="meta">${a.author} · ${a.date} · ${a.readTime}</div>
      </div>
    </a>;
}

// صفحه اصلی
function renderHome() {
  const heroMain = document.getElementById("hero-main");
  const heroSide = document.getElementById("hero-side");
  if (!heroMain) return;

  const featured = ARTICLES.filter(a => a.featured);
  const main = featured[0] || ARTICLES[0];
  heroMain.innerHTML = main ? card(main) : "";
  heroSide.innerHTML = featured.slice(1, 3).map(card).join("");

  document.querySelectorAll(".grid[data-category]").forEach(el => {
    const cat = el.dataset.category;
    const items = ARTICLES.filter(a => a.category === cat);
    el.innerHTML = items.length
      ? items.map(card).join("")
      : "<p style='color:var(--muted)'>هنوز خبری در این دسته منتشر نشده است.</p>";
  });
}

// صفحه مقاله
function renderArticle(id) {
  const root = document.getElementById("article-root");
  if (!root) return;

  const a = ARTICLES.find(x => x.id === Number(id));
  if (!a) {
    root.innerHTML = "<p>مقاله یافت نشد. <a href='index.html'>بازگشت به صفحه اصلی</a></p>";
    return;
  }

  document.title = a.title + " | آفتاب‌نیوز";

  const paragraphs = (a.body || "").split("\n").filter(Boolean).map(p => <p>${p}</p>).join("");

  root.innerHTML = 
    <span class="cat" style="color:var(--accent);font-weight:700;font-size:13px">
      ${CAT_LABELS[a.category] || ""}
    </span>
    <h1>${a.title}</h1>
    <div class="meta">${a.author} · ${a.date} · ${a.readTime}</div>
    <img src="${a.image}" alt="${a.title}" />
    ${paragraphs}
  ;
}

// جستجو
function bindSearch() {
  const input = document.getElementById("search");
  if (!input) return;

  input.addEventListener("input", e => {
    const q = e.target.value.trim();
    document.querySelectorAll(".grid[data-category]").forEach(el => {
      const cat = el.dataset.category;
      const items = ARTICLES.filter(a => a.category === cat);
      const filtered = q
        ? items.filter(a => (a.title + a.excerpt).includes(q))
        : items;
      el.innerHTML = filtered.length
        ? filtered.map(card).join("")
        : "<p style='color:var(--muted)'>موردی یافت نشد.</p>";
    });
  });
}

// حالت تاریک / روشن
function bindTheme() {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;

  const saved = localStorage.getItem("theme");
  if (saved) document.documentElement.setAttribute("data-theme", saved);

  btn.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  bindTheme();

  if (document.getElementById("hero-main")) {
    renderHome();
    bindSearch();
  }

  if (document.getElementById("article-root")) {
    const params = new URLSearchParams(location.search);
    renderArticle(params.get("id"));
  }
});
