(function () {
  const TOKEN_KEYS = ["kitapqor_jwt_token", "token"];

  function getAuthToken() {
    for (const k of TOKEN_KEYS) {
      const v = localStorage.getItem(k);
      if (v) return v;
    }
    try {
      const sess = JSON.parse(localStorage.getItem("kitapqor_auth_session_v20") || "null");
      if (sess?.token) return sess.token;
    } catch {}
    return "";
  }

  function authHeaders() {
    const h = { "Content-Type": "application/json" };
    if (typeof getKqVoterKey === "function") h["x-voter-key"] = getKqVoterKey();
    const token = getAuthToken();
    if (token) h.Authorization = `Bearer ${token}`;
    return h;
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // 3.3 Кеңейтілген сүзгілер (баға диапазоны + қоймада бар)
  function applyExtendedCatalogFilters() {
    if (typeof PRODUCTS === "undefined" || typeof els === "undefined" || !els.catalogGrid) return;
    const minVal = Number(document.getElementById("kqMinPrice")?.value || 0);
    const maxVal = Number(document.getElementById("kqMaxPrice")?.value || 0);
    const onlyStock = Boolean(document.getElementById("kqInStockOnly")?.checked);

    const q = String(state?.search || "").trim().toLowerCase();
    const genre = state?.genre || "all";
    const lang = state?.language || "all";
    const moodIds = typeof MOOD_BOOK_IDS !== "undefined" ? MOOD_BOOK_IDS[state?.mood] : null;

    let list = PRODUCTS.filter((p) => {
      if (moodIds && !moodIds.includes(p.id)) return false;
      if (q && !`${p.title} ${p.author} ${p.genre}`.toLowerCase().includes(q)) return false;
      if (genre !== "all" && p.genre !== genre) return false;
      if (lang !== "all" && p.language !== lang) return false;
      if (minVal > 0 && p.price < minVal) return false;
      if (maxVal > 0 && p.price > maxVal) return false;
      if (onlyStock && p.stock <= 0) return false;
      return true;
    });

    if (state?.sortBy === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (state?.sortBy === "price-desc") list = [...list].sort((a, b) => b.price - a.price);

    if (els.catalogCountLabel) els.catalogCountLabel.textContent = `${list.length} кітап`;
    if (typeof bookCard === "function") {
      els.catalogGrid.innerHTML = list.map(bookCard).join("");
      els.catalogEmptyState?.classList.toggle("hidden", list.length > 0);
    }
  }

  // 3.1 Бетбелгі / Дәйексөз сақтау
  async function loadBookmarks() {
    const box = document.getElementById("kqBookmarksList");
    if (!box) return;
    try {
      const res = await fetch("/api/bookmarks", { headers: authHeaders() });
      const data = await res.json();
      const items = data.bookmarks || [];
      if (!items.length) {
        box.innerHTML = `<p class="kq-empty">Әзірге сақталған үзінді жоқ. Оқу кезінде «+ Осы үзіндіні сақтау» батырмасын басыңыз.</p>`;
        return;
      }
      box.innerHTML = items
        .map(
          (bm) => `
          <article class="kq-bookmark-item" data-id="${bm.id}">
            <div class="kq-order-top">
              <strong>${esc(bm.book_title)}</strong>
              <span class="meta-text">${esc(bm.chapter_heading)} · ${esc((bm.lang || "kk").toUpperCase())}</span>
            </div>
            <blockquote class="kq-bookmark-quote">«${esc(bm.quote_text)}»</blockquote>
            <div class="kq-inline-actions">
              <button type="button" class="btn btn-light kq-copy-bm">Көшіру</button>
              <button type="button" class="btn btn-light kq-del-bm">Өшіру</button>
            </div>
          </article>
        `
        )
        .join("");
    } catch {
      box.innerHTML = `<p class="kq-empty">Бетбелгілерді жүктеу мүмкін болмады.</p>`;
    }
  }

  async function saveCurrentReaderQuote() {
    const quoteEl = document.querySelector(".showcase-quote-text");
    const titleEl = document.querySelector(".reader-head h2");
    const chapterEl = document.querySelector(".reader-chapter-title");
    const quoteText = (quoteEl?.textContent || "").trim();
    const bookTitle = (titleEl?.textContent || state?.readerBookId || "KitapQor").trim();
    if (!quoteText) return;

    const currentBook = typeof getProduct === "function" ? getProduct(state?.readerBookId) : null;
    const res = await fetch("/api/bookmarks", {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({
        book_id: currentBook?.dbId || null,
        book_title: bookTitle,
        chapter_heading: (chapterEl?.textContent || "").trim(),
        lang: state?.readerLang || "kk",
        quote_text: quoteText
      })
    });
    if (res.ok) await loadBookmarks();
  }

  // 1.1 Тапсырыс тарихы
  async function loadOrderHistory() {
    const box = document.getElementById("kqOrdersHistoryList");
    if (!box) return;
    const token = getAuthToken();
    try {
      const endpoint = token ? "/api/orders/my" : "/api/orders";
      const res = await fetch(endpoint, { headers: authHeaders() });
      const data = await res.json();
      const orders = data.orders || [];
      if (!orders.length) {
        box.innerHTML = `<p class="kq-empty">Тапсырыстар тарихы әзірге бос.</p>`;
        return;
      }
      box.innerHTML = orders
        .slice(0, 15)
        .map(
          (o) => `
          <article class="kq-order-item">
            <div class="kq-order-top">
              <strong>${esc(o.order_code)}</strong>
              <span class="kq-status-badge">${esc(o.status || "Жаңа")}</span>
            </div>
            <div class="meta-text">${esc(o.customer_name)} · ${esc(o.phone)} · ${esc(o.city)}</div>
            <div style="margin-top:6px;">Төлем: <strong>${Number(o.total_amount || 0).toLocaleString("ru-RU")} ₸</strong></div>
          </article>
        `
        )
        .join("");
    } catch {
      box.innerHTML = `<p class="kq-empty">Тарихты жүктеу мүмкін болмады.</p>`;
    }
  }

  document.addEventListener("click", async (e) => {
    if (e.target.closest("#kqApplyFiltersBtn")) {
      applyExtendedCatalogFilters();
    }
    if (e.target.closest("#kqSaveCurrentQuoteBtn")) {
      await saveCurrentReaderQuote();
    }
    if (e.target.closest("#kqPrintOrdersBtn")) {
      window.print();
    }
    const copyBtn = e.target.closest(".kq-copy-bm");
    if (copyBtn) {
      const text = copyBtn.closest(".kq-bookmark-item")?.querySelector(".kq-bookmark-quote")?.textContent || "";
      if (text && navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
    }
    const delBtn = e.target.closest(".kq-del-bm");
    if (delBtn) {
      const id = delBtn.closest(".kq-bookmark-item")?.dataset.id;
      if (id) {
        await fetch(`/api/bookmarks/${id}`, { method: "DELETE", headers: authHeaders() });
        await loadBookmarks();
      }
    }
    const navBtn = e.target.closest("[data-route]");
    if (navBtn) {
      const r = navBtn.dataset.route;
      if (r === "reader") setTimeout(loadBookmarks, 120);
      if (r === "profile") setTimeout(loadOrderHistory, 120);
      if (r === "catalog") setTimeout(applyExtendedCatalogFilters, 120);
    }
  });

  window.addEventListener("DOMContentLoaded", () => {
    loadBookmarks();
    loadOrderHistory();
  });
})();