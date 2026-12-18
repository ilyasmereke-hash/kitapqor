const COVER_PALETTES = [
  { bg1: "#2a1b14", bg2: "#693b23", accent: "#f3d5a5" },
  { bg1: "#162833", bg2: "#2c566e", accent: "#c7e6f7" },
  { bg1: "#1b2c22", bg2: "#395e47", accent: "#cfead8" },
  { bg1: "#331a23", bg2: "#693246", accent: "#f7cbd9" },
  { bg1: "#241e36", bg2: "#493b6e", accent: "#ddd4fa" },
  { bg1: "#362514", bg2: "#704d27", accent: "#fae0b6" },
  { bg1: "#152a2a", bg2: "#295757", accent: "#c7eded" },
  { bg1: "#301818", bg2: "#663030", accent: "#f7caca" }
];

const THEME_LABELS = {
  light: "Күндізгі жарық",
  dark: "Түнгі қараңғы",
  sepia: "Жылы пергамент",
  emerald: "Орман / Изумруд"
};

const MOOD_BOOK_IDS = {
  all: null,
  habits: ["book-8", "book-11", "book-22", "book-23", "book-24"],
  deep: ["book-1", "book-3", "book-6", "book-16", "book-20", "book-21"],
  dream: ["book-10", "book-5", "book-13", "book-15", "book-28"],
  world: ["book-2", "book-4", "book-7", "book-9", "book-12", "book-14", "book-17", "book-25", "book-26", "book-27"]
};

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeKqHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildBookCoverDataUrl(book, index) {
  const pal = COVER_PALETTES[index % COVER_PALETTES.length];
  const shortTitle = book.title.length > 26 ? `${book.title.slice(0, 25)}…` : book.title;
  const shortAuthor = book.author.length > 24 ? `${book.author.slice(0, 23)}…` : book.author;
  const badge = `#${index + 1} · ${book.language}`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 480">
    <defs>
      <linearGradient id="g${index}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${pal.bg1}"/>
        <stop offset="100%" stop-color="${pal.bg2}"/>
      </linearGradient>
    </defs>
    <rect width="360" height="480" fill="url(#g${index})"/>
    <rect x="0" y="0" width="22" height="480" fill="rgba(0,0,0,0.34)"/>
    <rect x="38" y="34" width="284" height="412" rx="10" fill="none" stroke="${pal.accent}" stroke-opacity="0.45" stroke-width="2"/>
    <text x="58" y="76" fill="${pal.accent}" font-family="Arial, sans-serif" font-size="14" font-weight="700">${escapeXml(badge)}</text>
    <line x1="58" y1="94" x2="302" y2="94" stroke="${pal.accent}" stroke-opacity="0.35" stroke-width="1.5"/>
    <text x="58" y="185" fill="#ffffff" font-family="Georgia, serif" font-size="25" font-weight="700">
      <tspan x="58" dy="0">${escapeXml(shortTitle.slice(0, 14))}</tspan>
      <tspan x="58" dy="34">${escapeXml(shortTitle.slice(14))}</tspan>
    </text>
    <text x="58" y="365" fill="${pal.accent}" font-family="Arial, sans-serif" font-size="15">${escapeXml(shortAuthor)}</text>
    <text x="58" y="394" fill="rgba(255,255,255,0.78)" font-family="Arial, sans-serif" font-size="13">${escapeXml(book.genre)} · ${escapeXml(book.binding)}</text>
    <text x="58" y="426" fill="${pal.accent}" font-family="Georgia, serif" font-size="14" font-weight="700">KitapQor</text>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function buildPageWallpaperUrl() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 320 320">
    <rect width="320" height="320" fill="#efe6d5"/>
    <g opacity="0.42">
      <rect x="24" y="36" width="26" height="84" rx="3" fill="#6d4329"/>
      <rect x="54" y="46" width="24" height="74" rx="3" fill="#375a70"/>
      <rect x="82" y="32" width="28" height="88" rx="3" fill="#466b52"/>
      <rect x="114" y="48" width="24" height="72" rx="3" fill="#784254"/>
      <line x1="18" y1="122" x2="146" y2="122" stroke="#8b6944" stroke-width="2"/>

      <path d="M188 52 Q216 42 244 52 L244 114 Q216 105 188 114 Z" fill="#fffaf0" stroke="#8b6944" stroke-width="1.5"/>
      <path d="M244 52 Q272 42 300 52 L300 114 Q272 105 244 114 Z" fill="#fffaf0" stroke="#8b6944" stroke-width="1.5"/>
      <line x1="244" y1="52" x2="244" y2="114" stroke="#8b6944" stroke-width="1.5"/>

      <path d="M28 192 Q56 182 84 192 L84 254 Q56 245 28 254 Z" fill="#fffaf0" stroke="#8b6944" stroke-width="1.5"/>
      <path d="M84 192 Q112 182 140 192 L140 254 Q112 245 84 254 Z" fill="#fffaf0" stroke="#8b6944" stroke-width="1.5"/>
      <line x1="84" y1="192" x2="84" y2="254" stroke="#8b6944" stroke-width="1.5"/>

      <rect x="186" y="176" width="26" height="82" rx="3" fill="#544675"/>
      <rect x="216" y="188" width="24" height="70" rx="3" fill="#7d582d"/>
      <rect x="244" y="172" width="28" height="86" rx="3" fill="#325e5e"/>
      <rect x="276" y="186" width="24" height="72" rx="3" fill="#703939"/>
      <line x1="180" y1="260" x2="306" y2="260" stroke="#8b6944" stroke-width="2"/>
    </g>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function buildHeroBooksBackgroundUrl() {
  const spineColors = [
    "#5c3721", "#2c4c63", "#385c45", "#6b3749", "#473b69",
    "#755028", "#2b5757", "#693232", "#4e3d2c", "#2f4858",
    "#3d5a45", "#5a3848"
  ];
  const spines = spineColors
    .map((col, i) => {
      const x = i * 92;
      const w = 86;
      const h = i % 2 === 0 ? 340 : 315;
      const y = 360 - h;
      return `<g transform="translate(${x}, ${y})">
        <rect x="0" y="0" width="${w}" height="${h}" rx="4" fill="${col}" stroke="rgba(255,245,225,0.28)"/>
        <rect x="10" y="24" width="${w - 20}" height="6" fill="rgba(255,235,195,0.5)"/>
        <rect x="10" y="${h - 46}" width="${w - 20}" height="6" fill="rgba(255,235,195,0.5)"/>
      </g>`;
    })
    .join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 360">
    <rect width="1120" height="360" fill="#231912"/>
    ${spines}
    <rect x="0" y="344" width="1120" height="16" fill="#17100b"/>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const REAL_BOOKS_BASE = [
  ["Абай жолы (I–II том)", "Мұхтар Әуезов", "Классика", "Қазақша", "Қатты мұқаба", 6800, 6, true],
  ["Қара сөздер", "Абай Құнанбайұлы", "Классика", "Қазақша", "Қатты мұқаба", 4200, 8, true],
  ["Қан мен тер", "Әбдіжәміл Нұрпейісов", "Классика", "Қазақша", "Қатты мұқаба", 5600, 5, false],
  ["Көшпенділер", "Ілияс Есенберлин", "Тарих", "Қазақша", "Қатты мұқаба", 6400, 4, true],
  ["Менің атым Қожа", "Бердібек Соқпақбаев", "Классика", "Қазақша", "Жұмсақ мұқаба", 3200, 9, false],
  ["1984", "George Orwell", "Фантастика", "Ағылшынша", "Жұмсақ мұқаба", 4500, 7, true],
  ["Dune", "Frank Herbert", "Фантастика", "Орысша", "Жұмсақ мұқаба", 5400, 2, false],
  ["Atomic Habits", "James Clear", "Психология", "Ағылшынша", "Қатты мұқаба", 5200, 8, false],
  ["Sapiens: A Brief History of Humankind", "Yuval Noah Harari", "Тарих", "Ағылшынша", "Қатты мұқаба", 6200, 5, false],
  ["The Alchemist", "Paulo Coelho", "Психология", "Ағылшынша", "Жұмсақ мұқаба", 3500, 8, false],
  ["Meditations", "Marcus Aurelius", "Классика", "Ағылшынша", "Қатты мұқаба", 4300, 6, false],
  ["Ұшқан ұя", "Бауыржан Момышұлы", "Тарих", "Қазақша", "Қатты мұқаба", 3900, 7, true],
  ["Махаббат, қызық мол жылдар", "Әзілхан Нұршайықов", "Классика", "Қазақша", "Жұмсақ мұқаба", 3600, 6, false],
  ["Алтын орда", "Ілияс Есенберлин", "Тарих", "Қазақша", "Қатты мұқаба", 5900, 5, false],
  ["Ақбілек", "Жүсіпбек Аймауытов", "Классика", "Қазақша", "Жұмсақ мұқаба", 3400, 8, false],
  ["Шыңырау", "Әбіш Кекілбаев", "Классика", "Қазақша", "Қатты мұқаба", 4100, 6, false],
  ["Қалың елім, қазағым", "Міржақып Дулатұлы", "Тарих", "Қазақша", "Қатты мұқаба", 3700, 7, false],
  ["Fahrenheit 451", "Ray Bradbury", "Фантастика", "Ағылшынша", "Жұмсақ мұқаба", 4400, 6, false],
  ["Brave New World", "Aldous Huxley", "Фантастика", "Ағылшынша", "Қатты мұқаба", 4800, 5, false],
  ["The Master and Margarita", "Михаил Булгаков", "Классика", "Орысша", "Қатты мұқаба", 5100, 4, false],
  ["Crime and Punishment", "Фёдор Достоевский", "Классика", "Орысша", "Қатты мұқаба", 4900, 6, false],
  ["Thinking, Fast and Slow", "Daniel Kahneman", "Психология", "Ағылшынша", "Қатты мұқаба", 6100, 4, false],
  ["Man's Search for Meaning", "Viktor Frankl", "Психология", "Ағылшынша", "Жұмсақ мұқаба", 3800, 9, false],
  ["Deep Work", "Cal Newport", "Психология", "Ағылшынша", "Қатты мұқаба", 5000, 5, false],
  ["Homo Deus", "Yuval Noah Harari", "Тарих", "Ағылшынша", "Қатты мұқаба", 6300, 4, false],
  ["A Brief History of Time", "Stephen Hawking", "Ғылым", "Ағылшынша", "Қатты мұқаба", 4700, 6, false],
  ["Cosmos", "Carl Sagan", "Ғылым", "Ағылшынша", "Қатты мұқаба", 5500, 5, false],
  ["The Little Prince", "Antoine de Saint-Exupéry", "Классика", "Қазақша", "Жұмсақ мұқаба", 2900, 10, false]
];

function createCatalogBooks() {
  return REAL_BOOKS_BASE.map(([title, author, genre, language, binding, price, stock, featured], idx) => {
    const id = `book-${idx + 1}`;
    const book = {
      id,
      dbId: idx + 1,
      title,
      author,
      genre,
      language,
      binding,
      price,
      stock,
      featured,
      description: `«${title}» — авторы ${author}. Жанры: ${genre}, тілі: ${language}, мұқабасы: ${binding}.`
    };
    return {
      ...book,
      cover: buildBookCoverDataUrl(book, idx)
    };
  });
}

const INITIAL_PRODUCTS = createCatalogBooks();
const READING_BOOKS = typeof buildFullBookReaderData === "function"
  ? buildFullBookReaderData(INITIAL_PRODUCTS)
  : [];

const DELIVERY_FEES = {
  courier: { label: "Курьер", fee: 1000 },
  pickup: { label: "Өзі алып кету", fee: 0 },
  post: { label: "Пошта / Пункт", fee: 1200 }
};

const CART_KEY = "kitapqor_cart_v20";
const STOCK_KEY = "kitapqor_stock_v20";
const ORDERS_KEY = "kitapqor_orders_v20";
const THEME_KEY = "kitapqor_theme_v20";
const READER_KEY = "kitapqor_reader_progress_v20";
const WISHLIST_KEY = "kitapqor_wishlist_v20";
const AUTH_USERS_KEY = "kitapqor_auth_users_v20";
const AUTH_SESSION_KEY = "kitapqor_auth_session_v20";
const AI_KEY_STORAGE = "kitapqor_gemini_api_key_v20";
const AI_SIZE_STORAGE = "kitapqor_gemini_size_v20";
const VOTER_KEY_STORAGE = "kitapqor_voter_key_v1";

function loadProductsWithStock() {
  try {
    const raw = localStorage.getItem(STOCK_KEY);
    const savedStock = raw ? JSON.parse(raw) : null;
    return INITIAL_PRODUCTS.map((p) => ({
      ...p,
      stock: savedStock && typeof savedStock[p.id] === "number" ? savedStock[p.id] : p.stock
    }));
  } catch {
    return INITIAL_PRODUCTS.map((p) => ({ ...p }));
  }
}

function saveStock(products) {
  try {
    const map = {};
    products.forEach((p) => {
      map[p.id] = p.stock;
    });
    localStorage.setItem(STOCK_KEY, JSON.stringify(map));
  } catch {}
}

const PRODUCTS = loadProductsWithStock();

function resolveBackendBookId(book) {
  if (!book) return 1;
  if (typeof book.dbId === "number" && book.dbId > 0) return book.dbId;
  const match = String(book.id || "").match(/(\d+)/);
  const num = match ? Number(match[1]) : 1;
  return Number.isInteger(num) && num > 0 ? num : 1;
}

function getKqVoterKey() {
  try {
    let key = localStorage.getItem(VOTER_KEY_STORAGE);
    if (!key) {
      key = (window.crypto && crypto.randomUUID)
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      localStorage.setItem(VOTER_KEY_STORAGE, key);
    }
    return key;
  } catch {
    return "guest-voter";
  }
}

function getReviewRequestHeaders() {
  const headers = {
    "Content-Type": "application/json",
    "x-voter-key": getKqVoterKey()
  };
  const token = localStorage.getItem("kitapqor_jwt_token") || localStorage.getItem("token") || "";
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch {}
}

function loadWishlist() {
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((id) => Boolean(getProduct(id))) : [];
  } catch {
    return [];
  }
}

function saveWishlist(ids) {
  try {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(ids));
  } catch {}
}

function loadAuthUsers() {
  try {
    const raw = localStorage.getItem(AUTH_USERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveAuthUsers(users) {
  try {
    localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
  } catch {}
}

function loadAuthSession() {
  try {
    const raw = localStorage.getItem(AUTH_SESSION_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && parsed.name ? parsed : null;
  } catch {
    return null;
  }
}

function saveAuthSession(user) {
  try {
    if (user) {
      localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_SESSION_KEY);
    }
  } catch {}
}

function loadOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveOrder(order) {
  try {
    const existing = loadOrders();
    existing.unshift(order);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(existing.slice(0, 10)));
  } catch {}
}

function loadTheme() {
  try {
    const t = localStorage.getItem(THEME_KEY);
    return ["light", "dark", "sepia", "emerald"].includes(t) ? t : "light";
  } catch {
    return "light";
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {}
}

function loadReaderProgress() {
  try {
    const raw = localStorage.getItem(READER_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveReaderProgress(bookId, lang, chapterIdx) {
  try {
    const map = loadReaderProgress();
    map[bookId] = { lang, chapterIdx };
    localStorage.setItem(READER_KEY, JSON.stringify(map));
  } catch {}
}

function loadAiApiKey() {
  try {
    return window.GEMINI_API_KEY || localStorage.getItem(AI_KEY_STORAGE) || "";
  } catch {
    return window.GEMINI_API_KEY || "";
  }
}

function saveAiApiKey(key) {
  try {
    localStorage.setItem(AI_KEY_STORAGE, key.trim());
  } catch {}
}

function loadAiSize() {
  try {
    const s = localStorage.getItem(AI_SIZE_STORAGE);
    return ["size-small", "size-normal", "size-large"].includes(s) ? s : "size-normal";
  } catch {
    return "size-normal";
  }
}

function saveAiSize(sizeClass) {
  try {
    localStorage.setItem(AI_SIZE_STORAGE, sizeClass);
  } catch {}
}

const savedProgress = loadReaderProgress();
const hasSavedBook = Boolean(
  savedProgress.lastBookId && READING_BOOKS.some((b) => b.id === savedProgress.lastBookId)
);
const defaultBookId = hasSavedBook ? savedProgress.lastBookId : (READING_BOOKS[0]?.id || PRODUCTS[0].id);
const bookSaved = savedProgress[defaultBookId] || {};

const state = {
  route: "home",
  theme: loadTheme(),
  selectedProductId: PRODUCTS[0].id,
  detailQty: 1,
  search: "",
  genre: "all",
  language: "all",
  mood: "all",
  sortBy: "default",
  deliveryKey: "courier",
  cart: loadCart(),
  wishlist: loadWishlist(),
  highlightsByBookId: {},
  currentUser: loadAuthSession(),
  authTab: "login",
  hasSavedReading: hasSavedBook,
  pendingRemoveId: null,
  lastOrder: loadOrders()[0] || null,
  cartNotice: "",
  readerBookId: defaultBookId,
  readerLang: bookSaved.lang || "kk",
  readerChapterIdx: typeof bookSaved.chapterIdx === "number" ? bookSaved.chapterIdx : 0,
  readerFontSize: 1.05,
  aiSizeClass: loadAiSize(),
  aiApiKey: loadAiApiKey()
};

const els = {
  loadingState: document.getElementById("loadingState"),
  views: document.querySelectorAll(".view"),
  navBtns: document.querySelectorAll(".nav-btn"),
  themeToggleBtn: document.getElementById("themeToggleBtn"),
  authOpenBtn: document.getElementById("authOpenBtn"),
  authUserBadge: document.getElementById("authUserBadge"),
  profileJumpBtn: document.getElementById("profileJumpBtn"),
  authLogoutBtn: document.getElementById("authLogoutBtn"),
  authModal: document.getElementById("authModal"),
  authSplitCard: document.getElementById("authSplitCard"),
  closeAuthBtn: document.getElementById("closeAuthBtn"),
  tabLoginBtn: document.getElementById("tabLoginBtn"),
  tabRegisterBtn: document.getElementById("tabRegisterBtn"),
  authErrorBox: document.getElementById("authErrorBox"),
  loginForm: document.getElementById("loginForm"),
  registerForm: document.getElementById("registerForm"),
  loginContact: document.getElementById("loginContact"),
  loginPassword: document.getElementById("loginPassword"),
  loginContactErr: document.getElementById("loginContactErr"),
  loginPasswordErr: document.getElementById("loginPasswordErr"),
  regName: document.getElementById("regName"),
  regContact: document.getElementById("regContact"),
  regPassword: document.getElementById("regPassword"),
  regPasswordConfirm: document.getElementById("regPasswordConfirm"),
  regNameErr: document.getElementById("regNameErr"),
  regContactErr: document.getElementById("regContactErr"),
  regPasswordErr: document.getElementById("regPasswordErr"),
  regPasswordConfirmErr: document.getElementById("regPasswordConfirmErr"),
  profileStatusLabel: document.getElementById("profileStatusLabel"),
  profileGuestBox: document.getElementById("profileGuestBox"),
  profileContentBox: document.getElementById("profileContentBox"),
  profileOpenAuthBtn: document.getElementById("profileOpenAuthBtn"),
  profileUserDetails: document.getElementById("profileUserDetails"),
  themePickerGrid: document.getElementById("themePickerGrid"),
  profileWishCount: document.getElementById("profileWishCount"),
  profileWishlistEmpty: document.getElementById("profileWishlistEmpty"),
  profileWishlistGrid: document.getElementById("profileWishlistGrid"),
  heroBanner: document.getElementById("heroBanner"),
  wishlistCountBadge: document.getElementById("wishlistCountBadge"),
  cartCountBadge: document.getElementById("cartCountBadge"),
  homeStoreSummary: document.getElementById("homeStoreSummary"),
  homeLastOrderBtn: document.getElementById("homeLastOrderBtn"),
  continueReadingBtn: document.getElementById("continueReadingBtn"),
  randomBookBtn: document.getElementById("randomBookBtn"),
  dailyBookDateLabel: document.getElementById("dailyBookDateLabel"),
  dailyBookCard: document.getElementById("dailyBookCard"),
  featuredGrid: document.getElementById("featuredGrid"),
  moodBar: document.getElementById("moodBar"),
  catalogGrid: document.getElementById("catalogGrid"),
  catalogCountLabel: document.getElementById("catalogCountLabel"),
  catalogEmptyState: document.getElementById("catalogEmptyState"),
  wishlistSummaryLabel: document.getElementById("wishlistSummaryLabel"),
  wishlistEmptyState: document.getElementById("wishlistEmptyState"),
  wishlistGrid: document.getElementById("wishlistGrid"),
  searchInput: document.getElementById("searchInput"),
  genreSelect: document.getElementById("genreSelect"),
  langSelect: document.getElementById("langSelect"),
  sortSelect: document.getElementById("sortSelect"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  emptyResetBtn: document.getElementById("emptyResetBtn"),
  readerBookSelect: document.getElementById("readerBookSelect"),
  readerChapterSelect: document.getElementById("readerChapterSelect"),
  readerProgressBadge: document.getElementById("readerProgressBadge"),
  readerProgressTitle: document.getElementById("readerProgressTitle"),
  readerProgressPercent: document.getElementById("readerProgressPercent"),
  readerProgressBar: document.getElementById("readerProgressBar"),
  readerProgressMeta: document.getElementById("readerProgressMeta"),
  readerLangBtns: document.querySelectorAll("[data-read-lang]"),
  fontSmallerBtn: document.getElementById("fontSmallerBtn"),
  fontLargerBtn: document.getElementById("fontLargerBtn"),
  readerPaper: document.getElementById("readerPaper"),
  prevChapterBtn: document.getElementById("prevChapterBtn"),
  nextChapterBtn: document.getElementById("nextChapterBtn"),
  readerPageLabel: document.getElementById("readerPageLabel"),
  geminiChatWidget: document.getElementById("geminiChatWidget"),
  aiToggleKeyBtn: document.getElementById("aiToggleKeyBtn"),
  aiShrinkBtn: document.getElementById("aiShrinkBtn"),
  aiGrowBtn: document.getElementById("aiGrowBtn"),
  aiExpandBtn: document.getElementById("aiExpandBtn"),
  aiKeyBox: document.getElementById("aiKeyBox"),
  aiApiKeyInput: document.getElementById("aiApiKeyInput"),
  aiSaveKeyBtn: document.getElementById("aiSaveKeyBtn"),
  aiMessages: document.getElementById("aiMessages"),
  aiForm: document.getElementById("aiForm"),
  aiPromptInput: document.getElementById("aiPromptInput"),
  productDetailContainer: document.getElementById("productDetailContainer"),
  cartEmptyState: document.getElementById("cartEmptyState"),
  openLastOrderBtn: document.getElementById("openLastOrderBtn"),
  cartContent: document.getElementById("cartContent"),
  cartLimitNotice: document.getElementById("cartLimitNotice"),
  cartItemsList: document.getElementById("cartItemsList"),
  cartDeliverySelect: document.getElementById("cartDeliverySelect"),
  summaryCount: document.getElementById("summaryCount"),
  summarySubtotal: document.getElementById("summarySubtotal"),
  summaryDelivery: document.getElementById("summaryDelivery"),
  summaryTotal: document.getElementById("summaryTotal"),
  checkoutForm: document.getElementById("checkoutForm"),
  formGlobalAlert: document.getElementById("formGlobalAlert"),
  customerName: document.getElementById("customerName"),
  customerPhone: document.getElementById("customerPhone"),
  customerCity: document.getElementById("customerCity"),
  deliveryMethod: document.getElementById("deliveryMethod"),
  agreeTerms: document.getElementById("agreeTerms"),
  nameError: document.getElementById("nameError"),
  phoneError: document.getElementById("phoneError"),
  cityError: document.getElementById("cityError"),
  termsError: document.getElementById("termsError"),
  checkoutItemsPreview: document.getElementById("checkoutItemsPreview"),
  checkoutDeliveryAmount: document.getElementById("checkoutDeliveryAmount"),
  checkoutTotalAmount: document.getElementById("checkoutTotalAmount"),
  confirmationSummaryText: document.getElementById("confirmationSummaryText"),
  orderReceiptBox: document.getElementById("orderReceiptBox"),
  copyReceiptStatus: document.getElementById("copyReceiptStatus"),
  copyReceiptBtn: document.getElementById("copyReceiptBtn"),
  confirmModal: document.getElementById("confirmModal"),
  confirmModalText: document.getElementById("confirmModalText"),
  cancelModalBtn: document.getElementById("cancelModalBtn"),
  acceptModalBtn: document.getElementById("acceptModalBtn")
};

function injectExtraCardStyles() {
  if (document.getElementById("kq-extra-card-styles")) return;
  const style = document.createElement("style");
  style.id = "kq-extra-card-styles";
  style.textContent = `
    .kq-scarcity-badge {
      display: inline-block;
      margin: 6px 0 2px;
      padding: 3px 9px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 700;
      background: #fbe4d8;
      color: #9a2c1f;
      border: 1px solid #e6a98e;
    }
    .kq-taste-quote {
      margin: 8px 0 4px;
      padding: 8px 10px;
      border-left: 3px solid #5c3a21;
      background: rgba(92, 58, 33, 0.06);
      border-radius: 8px;
      font-size: 12.5px;
      line-height: 1.35;
    }
    .kq-taste-quote small {
      display: block;
      font-weight: 700;
      color: #5c3a21;
      margin-bottom: 2px;
    }
    .kq-taste-quote p {
      margin: 0;
    }
  `;
  document.head.appendChild(style);
}

async function fetchReviewHighlights() {
  try {
    const res = await fetch("/api/books/highlights");
    if (!res.ok) return;
    const data = await res.json();
    const map = {};
    (data.highlights || []).forEach((h) => {
      map[Number(h.book_id)] = h;
    });
    state.highlightsByBookId = map;
  } catch {}
}

function getEffectiveStock(product) {
  const inCart = state.cart.find((item) => item.productId === product.id)?.qty || 0;
  return Math.max(0, Number(product.stock || 0) - inCart);
}

function renderScarcityBadge(effectiveStock) {
  if (effectiveStock <= 0) {
    return `<div class="kq-scarcity-badge" data-scarcity-badge>Таусылды</div>`;
  }
  if (effectiveStock <= 3) {
    return `<div class="kq-scarcity-badge" data-scarcity-badge>Соңғы ${effectiveStock} дана қалды</div>`;
  }
  return `<div class="kq-scarcity-badge" data-scarcity-badge style="display:none"></div>`;
}

function renderTasteQuote(product) {
  const h = state.highlightsByBookId[resolveBackendBookId(product)];
  if (!h || !h.comment) return "";
  const label = Number(h.score) >= 0 ? "Ең пайдалы пікір" : "Талқылаулы пікір";
  const text = String(h.comment).length > 95 ? `${String(h.comment).slice(0, 95)}…` : String(h.comment);
  return `
    <div class="kq-taste-quote">
      <small>${label} · ★${escapeKqHtml(h.rating)} · ${escapeKqHtml(h.user_name)}</small>
      <p>«${escapeKqHtml(text)}»</p>
    </div>
  `;
}

function money(val) {
  return `${val.toLocaleString("ru-RU")} ₸`;
}

function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function validateFullName(name) {
  const clean = name.trim().replace(/\s+/g, " ");
  if (clean.length < 4) return "Толық аты-жөніңізді жазыңыз (кемінде 4 әріп).";
  if (/\d/.test(clean)) return "Аты-жөнде сандар болмауы керек.";
  const parts = clean.split(" ");
  if (parts.length < 2 || parts.some((p) => p.length < 2)) {
    return "Аты мен жөнін толық жазыңыз (мысалы: Мереке Ильяс).";
  }
  return "";
}

function validateContact(contact) {
  const val = contact.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
  const digits = val.replace(/\D/g, "");
  const isPhone = /^[+\d\s()-]+$/.test(val) && digits.length >= 10 && digits.length <= 12;
  if (!isEmail && !isPhone) {
    return "Дұрыс email (name@mail.kz) немесе телефон (+77771234567) жазыңыз.";
  }
  return "";
}

function validateStrongPassword(password) {
  if (password.length < 8) return "Құпиясөз кемінде 8 таңбадан тұруы керек.";
  if (!/[A-ZА-ЯӘІҢҒҮҰҚӨҺ]/.test(password)) return "Кемінде 1 бас әріп болуы керек.";
  if (!/[a-zа-яәіңғүұқөһ]/.test(password)) return "Кемінде 1 кіші әріп болуы керек.";
  if (!/\d/.test(password)) return "Кемінде 1 цифр болуы керек.";
  return "";
}

function clearAuthFieldErrors() {
  els.authErrorBox.classList.add("hidden");
  els.authErrorBox.textContent = "";
  [
    [els.loginContact, els.loginContactErr],
    [els.loginPassword, els.loginPasswordErr],
    [els.regName, els.regNameErr],
    [els.regContact, els.regContactErr],
    [els.regPassword, els.regPasswordErr],
    [els.regPasswordConfirm, els.regPasswordConfirmErr]
  ].forEach(([input, err]) => {
    if (input) input.classList.remove("invalid");
    if (err) err.textContent = "";
  });
}

function renderAuthHeader() {
  if (state.currentUser) {
    els.authOpenBtn.classList.add("hidden");
    els.authUserBadge.classList.remove("hidden");
    els.profileJumpBtn.textContent = state.currentUser.name;
    if (els.customerName && !els.customerName.value.trim()) {
      els.customerName.value = state.currentUser.name;
    }
  } else {
    els.authOpenBtn.classList.remove("hidden");
    els.authUserBadge.classList.add("hidden");
    els.profileJumpBtn.textContent = "";
  }
}

function setAuthTab(tab) {
  state.authTab = tab === "register" ? "register" : "login";
  clearAuthFieldErrors();
  const isLogin = state.authTab === "login";
  els.tabLoginBtn.classList.toggle("active", isLogin);
  els.tabRegisterBtn.classList.toggle("active", !isLogin);
  els.loginForm.classList.toggle("hidden", !isLogin);
  els.registerForm.classList.toggle("hidden", isLogin);
}

function openAuthModal(tab = "login") {
  setAuthTab(tab);
  els.authModal.classList.remove("hidden");
  const quotesPane = els.authSplitCard.querySelector(".auth-quotes-pane");
  const formPane = els.authSplitCard.querySelector(".auth-form-pane");
  if (quotesPane && formPane) {
    quotesPane.style.animation = "none";
    formPane.style.animation = "none";
    void quotesPane.offsetWidth;
    quotesPane.style.animation = "";
    formPane.style.animation = "";
  }
}

function closeAuthModal() {
  els.authModal.classList.add("hidden");
}

function showAuthError(msg) {
  els.authErrorBox.textContent = msg;
  els.authErrorBox.classList.remove("hidden");
}

function applyTheme(theme) {
  const valid = ["light", "dark", "sepia", "emerald"].includes(theme) ? theme : "light";
  state.theme = valid;
  document.body.classList.remove("theme-dark", "theme-sepia", "theme-emerald");
  if (valid !== "light") {
    document.body.classList.add(`theme-${valid}`);
  }
  els.themeToggleBtn.textContent = valid === "dark" ? "Жарық режим" : "Қараңғы режим";
  saveTheme(valid);

  if (els.themePickerGrid) {
    els.themePickerGrid.querySelectorAll("[data-theme-choice]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.themeChoice === valid);
    });
  }
}

function renderProfile() {
  const wishBooks = state.wishlist.map(getProduct).filter(Boolean);
  if (els.profileWishCount) {
    els.profileWishCount.textContent = String(wishBooks.length);
  }

  if (!state.currentUser) {
    els.profileStatusLabel.textContent = "Қонақ режимі";
    els.profileGuestBox.classList.remove("hidden");
    els.profileContentBox.classList.add("hidden");
    return;
  }

  els.profileStatusLabel.textContent = `Белсенді тема: ${THEME_LABELS[state.theme] || state.theme}`;
  els.profileGuestBox.classList.add("hidden");
  els.profileContentBox.classList.remove("hidden");

  els.profileUserDetails.innerHTML = `
    <div><strong>Аты-жөні:</strong> ${state.currentUser.name}</div>
    <div><strong>Байланыс:</strong> ${state.currentUser.contact}</div>
    <div><strong>Тіркелген күні:</strong> ${state.currentUser.joinedAt || "Бүгін"}</div>
    <div><strong>Таңдаулы кітаптар:</strong> ${wishBooks.length} кітап</div>
  `;

  if (wishBooks.length === 0) {
    els.profileWishlistEmpty.classList.remove("hidden");
    els.profileWishlistGrid.innerHTML = "";
  } else {
    els.profileWishlistEmpty.classList.add("hidden");
    els.profileWishlistGrid.innerHTML = wishBooks.map(bookCard).join("");
  }
}

function isInWishlist(id) {
  return state.wishlist.includes(id);
}

function toggleWishlist(id) {
  if (!getProduct(id)) return;
  if (isInWishlist(id)) {
    state.wishlist = state.wishlist.filter((x) => x !== id);
  } else {
    state.wishlist = [id, ...state.wishlist];
  }
  saveWishlist(state.wishlist);
  updateWishlistBadge();
  if (state.route === "home") {
    renderDailyBook();
    renderFeatured();
  }
  if (state.route === "catalog") renderCatalog();
  if (state.route === "wishlist") renderWishlist();
  if (state.route === "profile") renderProfile();
  if (state.route === "product") renderDetail();
}

function updateWishlistBadge() {
  if (els.wishlistCountBadge) {
    els.wishlistCountBadge.textContent = String(state.wishlist.length);
  }
}

function cartCount() {
  return state.cart.reduce((s, item) => s + item.qty, 0);
}

function cartSubtotal() {
  return state.cart.reduce((s, item) => {
    const p = getProduct(item.productId);
    return p ? s + p.price * item.qty : s;
  }, 0);
}

function applyWallpapers() {
  document.documentElement.style.setProperty("--page-wallpaper", `url("${buildPageWallpaperUrl()}")`);
  if (els.heroBanner) {
    els.heroBanner.style.backgroundImage = `url("${buildHeroBooksBackgroundUrl()}")`;
  }
}

function syncDeliverySelects(key) {
  state.deliveryKey = DELIVERY_FEES[key] ? key : "courier";
  if (els.cartDeliverySelect) els.cartDeliverySelect.value = state.deliveryKey;
  if (els.deliveryMethod) els.deliveryMethod.value = state.deliveryKey;
}

function updateBadge() {
  els.cartCountBadge.textContent = String(cartCount());
}

function getDailyBook() {
  const now = new Date();
  const daySeed = Math.floor(now.getTime() / 86400000);
  const book = PRODUCTS[daySeed % PRODUCTS.length] || PRODUCTS[0];
  const dateStr = now.toLocaleDateString("kk-KZ", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
  return { book, dateStr };
}

function renderDailyBook() {
  if (!els.dailyBookCard) return;
  const { book, dateStr } = getDailyBook();
  if (els.dailyBookDateLabel) {
    els.dailyBookDateLabel.textContent = dateStr;
  }
  const liked = isInWishlist(book.id);
  const effectiveStock = getEffectiveStock(book);
  const disabledAttr = effectiveStock <= 0 ? "disabled" : "";

  els.dailyBookCard.classList.add("daily-book-card");
  els.dailyBookCard.classList.remove("is-flipping");

  els.dailyBookCard.innerHTML = `
    <img src="${book.cover}" alt="${escapeXml(book.title)} мұқабасы" class="daily-cover" />
    <div>
      <span class="daily-tag">Бүгінгі ұсыныс · ${book.genre}</span>
      <h3>${book.title}</h3>
      <div class="meta-text">${book.author} · ${book.language} · ${book.binding} · <strong>${money(book.price)}</strong></div>
      ${renderScarcityBadge(effectiveStock)}
      ${renderTasteQuote(book)}
      <p class="daily-desc">${book.description}</p>
      <div class="actions">
        <button type="button" class="btn btn-dark" data-add-cart="${book.id}" ${disabledAttr}>Себетке қосу</button>
        <button type="button" class="btn btn-light" data-open-product="${book.id}">Толығырақ</button>
        <button type="button" class="btn btn-light" data-read-sample="${book.id}">Онлайн оқу</button>
        <button type="button" class="btn btn-light" data-toggle-wish="${book.id}">
          ${liked ? "♥ Таңдаулыда" : "♡ Таңдаулыға"}
        </button>
      </div>
    </div>
  `;

  void els.dailyBookCard.offsetWidth;
  requestAnimationFrame(() => {
    els.dailyBookCard.classList.add("is-flipping");
  });
}

function renderHomeSummary() {
  const availableTitles = PRODUCTS.filter((p) => p.stock > 0).length;
  const totalCopies = PRODUCTS.reduce((sum, p) => sum + p.stock, 0);
  const ordersCount = loadOrders().length;

  els.homeStoreSummary.innerHTML = `
    <li>Каталогтағы кітап саны: <strong>${PRODUCTS.length}</strong> (${availableTitles} қолжетімді)</li>
    <li>Таңдаулыларда: <strong>${state.wishlist.length}</strong> кітап</li>
    <li>Тіркелген тапсырыс саны: <strong>${ordersCount}</strong> · Қоймада: <strong>${totalCopies}</strong> дана</li>
  `;

  if (els.continueReadingBtn) {
    if (state.hasSavedReading && READING_BOOKS.length) {
      const bookObj = READING_BOOKS.find((b) => b.id === state.readerBookId) || READING_BOOKS[0];
      const pct = Math.round(((state.readerChapterIdx + 1) / bookObj.chapters.length) * 100);
      els.continueReadingBtn.textContent = `Оқуды жалғастыру (${pct}%)`;
      els.continueReadingBtn.classList.remove("hidden");
    } else {
      els.continueReadingBtn.classList.add("hidden");
    }
  }

  if (state.lastOrder) {
    els.homeLastOrderBtn.textContent = `Соңғы чек: ${state.lastOrder.code}`;
    els.homeLastOrderBtn.classList.remove("hidden");
  } else {
    els.homeLastOrderBtn.classList.add("hidden");
  }
}

function setCartNotice(message) {
  state.cartNotice = message || "";
  if (state.cartNotice) {
    els.cartLimitNotice.textContent = state.cartNotice;
    els.cartLimitNotice.classList.remove("hidden");
  } else {
    els.cartLimitNotice.textContent = "";
    els.cartLimitNotice.classList.add("hidden");
  }
}

function populateReaderSelects() {
  if (!READING_BOOKS.length) return;
  const currentBook = READING_BOOKS.find((b) => b.id === state.readerBookId) || READING_BOOKS[0];
  state.readerBookId = currentBook.id;

  els.readerBookSelect.innerHTML = READING_BOOKS.map(
    (rb) => `<option value="${rb.id}">${rb.title}</option>`
  ).join("");
  els.readerBookSelect.value = state.readerBookId;

  const safeIdx = Math.min(Math.max(0, state.readerChapterIdx), currentBook.chapters.length - 1);
  state.readerChapterIdx = safeIdx;

  els.readerChapterSelect.innerHTML = currentBook.chapters
    .map((ch, idx) => {
      const h = (ch[state.readerLang] || ch.kk).heading;
      return `<option value="${idx}">${h}</option>`;
    })
    .join("");
  els.readerChapterSelect.value = String(safeIdx);
}

function persistCurrentReaderPosition() {
  try {
    const map = loadReaderProgress();
    map.lastBookId = state.readerBookId;
    localStorage.setItem(READER_KEY, JSON.stringify(map));
  } catch {}
  state.hasSavedReading = true;
  saveReaderProgress(state.readerBookId, state.readerLang, state.readerChapterIdx);
}

function renderReaderProgress(bookObj, chapterIdx) {
  const totalChapters = bookObj.chapters.length;
  const completedChapters = chapterIdx + 1;
  const percent = Math.round((completedChapters / totalChapters) * 100);

  if (els.readerProgressTitle) {
    els.readerProgressTitle.textContent = `«${bookObj.title}» — шолу прогресі`;
  }
  if (els.readerProgressPercent) {
    els.readerProgressPercent.textContent = `${percent}% (${completedChapters} / ${totalChapters} бөлім)`;
  }
  if (els.readerProgressBar) {
    els.readerProgressBar.style.width = `${percent}%`;
  }
  if (els.readerProgressMeta) {
    els.readerProgressMeta.textContent = `Қалған бөлім: ${Math.max(0, totalChapters - completedChapters)} · Тіл: ${state.readerLang.toUpperCase()}`;
  }
}

function renderReader() {
  if (!READING_BOOKS.length) return;
  const bookObj = READING_BOOKS.find((b) => b.id === state.readerBookId) || READING_BOOKS[0];
  const catalogBook = getProduct(bookObj.id) || PRODUCTS[0];
  const chapters = bookObj.chapters;
  if (state.readerChapterIdx >= chapters.length) state.readerChapterIdx = 0;
  if (state.readerChapterIdx < 0) state.readerChapterIdx = 0;

  populateReaderSelects();
  persistCurrentReaderPosition();
  renderReaderProgress(bookObj, state.readerChapterIdx);

  const ch = chapters[state.readerChapterIdx];
  const content = ch[state.readerLang] || ch.kk;

  els.readerLangBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.readLang === state.readerLang);
  });

  els.readerProgressBadge.textContent = `Тіл: ${state.readerLang.toUpperCase()} · Сюжет & Үзінді`;
  els.readerPaper.style.fontSize = `${state.readerFontSize}rem`;
  els.readerPaper.innerHTML = `
    <div class="reader-head">
      <img src="${catalogBook.cover}" alt="${escapeXml(bookObj.title)}" class="reader-cover" />
      <div>
        <span class="reader-theme-pill">${bookObj.themeTag || catalogBook.genre}</span>
        <h2>${bookObj.title}</h2>
        <div class="meta-text">${bookObj.author} · ${catalogBook.genre} · ${catalogBook.language}</div>
      </div>
    </div>

    <div class="reader-split-layout">
      <div class="reader-story-card">
        <h3 class="reader-chapter-title">${content.heading}</h3>
        <div class="reader-paragraphs">
          ${content.paragraphs.map((p) => `<p>${p}</p>`).join("")}
        </div>
      </div>

      <aside class="reader-quote-showcase" aria-label="Кітаптан таңдаулы үзінді">
        <span class="showcase-kicker">Таңдаулы үзінді · Нақыл сөз</span>
        <blockquote class="showcase-quote-text">${content.highlightQuote || ""}</blockquote>
        <p class="showcase-quote-source">${content.highlightSource || bookObj.title}</p>
        <button type="button" class="btn btn-dark" data-open-product="${catalogBook.id}">
          Кітап туралы толық
        </button>
      </aside>
    </div>
  `;

  els.readerPageLabel.textContent = `Бөлім ${state.readerChapterIdx + 1} / ${chapters.length}`;
  els.prevChapterBtn.disabled = state.readerChapterIdx <= 0;
  els.nextChapterBtn.disabled = state.readerChapterIdx >= chapters.length - 1;
}

function openBookInReader(bookId) {
  const matched = READING_BOOKS.find((b) => b.id === bookId) || READING_BOOKS[0];
  state.readerBookId = matched.id;
  const saved = loadReaderProgress()[state.readerBookId];
  state.readerLang = saved?.lang || "kk";
  state.readerChapterIdx = typeof saved?.chapterIdx === "number" ? saved.chapterIdx : 0;
  navigateTo("reader");
}

function applyAiSize(sizeClass) {
  const valid = ["size-small", "size-normal", "size-large"].includes(sizeClass) ? sizeClass : "size-normal";
  state.aiSizeClass = valid;
  els.geminiChatWidget.classList.remove("size-small", "size-normal", "size-large");
  els.geminiChatWidget.classList.add(valid);
  saveAiSize(valid);
}

function appendAiMessage(text, sender = "bot") {
  const div = document.createElement("div");
  div.className = `ai-msg ${sender}`;
  div.textContent = text;
  els.aiMessages.appendChild(div);
  els.aiMessages.scrollTop = els.aiMessages.scrollHeight;
}

function answerFromCatalog(query) {
  const q = query.trim().toLowerCase();
  if (!q) return "Кітап атауын, авторын немесе жанрын жазыңыз.";

  if (q.includes("арзан") || q.includes("ең арзан")) {
    const cheapest = [...PRODUCTS].sort((a, b) => a.price - b.price).slice(0, 3);
    return `Ең арзан кітаптар:\n${cheapest.map((b) => `• ${b.title} (${b.author}) — ${money(b.price)}`).join("\n")}`;
  }

  if (q.includes("қымбат") || q.includes("ең қымбат")) {
    const priciest = [...PRODUCTS].sort((a, b) => b.price - a.price).slice(0, 3);
    return `Ең қымбат кітаптар:\n${priciest.map((b) => `• ${b.title} (${b.author}) — ${money(b.price)}`).join("\n")}`;
  }

  const matches = PRODUCTS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.author.toLowerCase().includes(q) ||
      p.genre.toLowerCase().includes(q) ||
      p.language.toLowerCase().includes(q)
  );

  if (matches.length === 0) {
    return `«${query}» бойынша кітаптар ішінен тура сәйкестік табылмады.`;
  }

  const top = matches.slice(0, 4).map(
    (b) => `• ${b.title} — ${b.author} (${b.genre}, ${b.language}, ${money(b.price)}, қоймада ${b.stock} дана)`
  );
  return `Табылған кітаптар (${matches.length}):\n${top.join("\n")}`;
}

async function askGeminiFlash35(userText) {
  const localInfo = answerFromCatalog(userText);

  try {
    const serverRes = await fetch("/api/gemini", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gemini-3.5-flash-lite",
        prompt: userText,
        catalogCount: PRODUCTS.length
      })
    });
    if (serverRes.ok) {
      const serverData = await serverRes.json();
      if (serverData && typeof serverData.reply === "string" && serverData.reply.trim()) {
        return serverData.reply.trim();
      }
    }
  } catch {}

  if (state.aiApiKey) {
    const prompt = `Сен KitapQor кітап дүкенінің көмекшісісің. Қазақша нақты жауап бер. Сұрақ: ${userText}`;
    for (const modelName of ["gemini-3.5-flash-lite", "gemini-2.5-flash"]) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(state.aiApiKey)}`;
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        });
        if (!res.ok) continue;
        const data = await res.json();
        const replyText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (replyText) return replyText.trim();
      } catch {}
    }
  }

  return `${localInfo}`;
}

function navigateTo(route) {
  state.route = route === "checkout" && state.cart.length === 0 ? "cart" : route;

  els.views.forEach((v) => v.classList.toggle("active", v.id === `view-${state.route}`));
  els.navBtns.forEach((b) => b.classList.toggle("active", b.dataset.route === state.route));

  if (state.route === "home") {
    renderHomeSummary();
    renderDailyBook();
    renderFeatured();
  }
  if (state.route === "catalog") {
    syncMoodPills();
    renderCatalog();
  }
  if (state.route === "wishlist") renderWishlist();
  if (state.route === "profile") renderProfile();
  if (state.route === "reader") renderReader();
  if (state.route === "product") renderDetail();
  if (state.route === "cart") renderCart();
  if (state.route === "checkout") renderCheckout();
  if (state.route === "confirmation") renderConfirmation();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function stockBadgeHTML(stock) {
  if (stock <= 0) return `<span class="out-note">Таусылды</span>`;
  if (stock <= 3) return `<span class="low-note">${stock} дана</span>`;
  return `<span>${stock} дана</span>`;
}

function bookCard(p) {
  const effectiveStock = getEffectiveStock(p);
  const disabledAttr = effectiveStock <= 0 ? "disabled" : "";
  const addLabel = effectiveStock <= 0 ? "Жоқ" : "Себетке";
  const liked = isInWishlist(p.id);

  return `
    <article class="book-card" data-book-card-id="${p.id}">
      <div>
        <div class="cover-frame">
          <img src="${p.cover}" alt="${escapeXml(p.title)} мұқабасы" class="cover-img" loading="lazy" />
          <button
            type="button"
            class="wish-corner-btn ${liked ? "active" : ""}"
            data-toggle-wish="${p.id}"
            aria-label="${liked ? "Таңдаулыдан өшіру" : "Таңдаулыға қосу"}"
            title="${liked ? "Таңдаулыда" : "Таңдаулыға қосу"}"
          >${liked ? "♥" : "♡"}</button>
        </div>
        <div class="book-top">
          <span>${p.genre} · ${p.language}</span>
          <span data-stock-label>${stockBadgeHTML(effectiveStock)}</span>
        </div>
        ${renderScarcityBadge(effectiveStock)}
        <h3 class="book-title">${p.title}</h3>
        <p class="book-author">${p.author} (${p.binding})</p>
        ${renderTasteQuote(p)}
      </div>
      <div>
        <div class="book-price">${money(p.price)}</div>
        <div class="book-btns">
          <button type="button" class="btn btn-light" data-open-product="${p.id}">Көру</button>
          <button type="button" class="btn btn-dark" data-add-cart="${p.id}" ${disabledAttr}>${addLabel}</button>
        </div>
      </div>
    </article>
  `;
}

function renderFeatured() {
  const featured = PRODUCTS.filter((p) => p.featured);
  els.featuredGrid.innerHTML = featured.map(bookCard).join("");
}

function renderWishlist() {
  const items = state.wishlist.map(getProduct).filter(Boolean);
  if (els.wishlistSummaryLabel) {
    els.wishlistSummaryLabel.textContent = `${items.length} кітап`;
  }
  if (!els.wishlistGrid || !els.wishlistEmptyState) return;

  if (items.length === 0) {
    els.wishlistGrid.innerHTML = "";
    els.wishlistEmptyState.classList.remove("hidden");
  } else {
    els.wishlistEmptyState.classList.add("hidden");
    els.wishlistGrid.innerHTML = items.map(bookCard).join("");
  }
}

function filteredProducts() {
  const q = state.search.trim().toLowerCase();
  const moodAllowed = MOOD_BOOK_IDS[state.mood] || null;

  const list = PRODUCTS.filter((p) => {
    const okMood = !moodAllowed || moodAllowed.includes(p.id);
    const okSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.author.toLowerCase().includes(q) ||
      p.genre.toLowerCase().includes(q);
    const okGenre = state.genre === "all" || p.genre === state.genre;
    const okLang = state.language === "all" || p.language === state.language;
    return okMood && okSearch && okGenre && okLang;
  });

  if (state.sortBy === "price-asc") {
    return [...list].sort((a, b) => a.price - b.price);
  }
  if (state.sortBy === "price-desc") {
    return [...list].sort((a, b) => b.price - a.price);
  }
  return list;
}

function syncMoodPills() {
  if (!els.moodBar) return;
  els.moodBar.querySelectorAll("[data-mood]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.mood === state.mood);
  });
}

function pickRandomBook() {
  const pool = PRODUCTS.filter((p) => p.id !== state.selectedProductId);
  const candidates = pool.length ? pool : PRODUCTS;
  const chosen = candidates[Math.floor(Math.random() * candidates.length)] || PRODUCTS[0];
  openProduct(chosen.id);
}

function renderCatalog() {
  const items = filteredProducts();
  els.catalogCountLabel.textContent = `${items.length} кітап`;

  if (items.length === 0) {
    els.catalogGrid.innerHTML = "";
    els.catalogEmptyState.classList.remove("hidden");
  } else {
    els.catalogEmptyState.classList.add("hidden");
    els.catalogGrid.innerHTML = items.map(bookCard).join("");
  }
}

function openProduct(id) {
  const p = getProduct(id) || PRODUCTS[0];
  state.selectedProductId = p.id;
  const effectiveStock = getEffectiveStock(p);
  state.detailQty = effectiveStock > 0 ? 1 : 0;
  navigateTo("product");
}

async function mountBookReviews(book, container) {
  if (!container || !book) return;
  const dbBookId = resolveBackendBookId(book);

  container.innerHTML = `
    <section class="kq-reviews" aria-label="Оқырман пікірлері">
      <div class="kq-reviews-head">
        <h3>Оқырман пікірлері</h3>
        <span class="kq-reviews-avg" id="kqAvgRating">Жүктелуде...</span>
      </div>
      <div class="kq-reviews-list" id="kqReviewsList"></div>
      <form class="kq-review-form" id="kqReviewForm">
        <div class="kq-review-row">
          <input
            type="text"
            name="user_name"
            placeholder="Есіміңіз"
            maxlength="120"
            value="${escapeKqHtml(state.currentUser?.name || "")}"
            required
          />
          <select name="rating" required>
            <option value="5">★★★★★ (5)</option>
            <option value="4">★★★★☆ (4)</option>
            <option value="3">★★★☆☆ (3)</option>
            <option value="2">★★☆☆☆ (2)</option>
            <option value="1">★☆☆☆☆ (1)</option>
          </select>
        </div>
        <textarea name="comment" rows="3" placeholder="Кітап туралы пікіріңізді жазыңыз..." required></textarea>
        <div class="kq-review-foot">
          <button type="submit" class="btn btn-dark">Пікір қалдыру</button>
          <span class="kq-review-msg" id="kqReviewMsg"></span>
        </div>
      </form>
    </section>
  `;

  const listEl = container.querySelector("#kqReviewsList");
  const avgEl = container.querySelector("#kqAvgRating");
  const formEl = container.querySelector("#kqReviewForm");
  const msgEl = container.querySelector("#kqReviewMsg");

  async function loadReviews() {
    try {
      const res = await fetch(`/api/books/${dbBookId}/reviews`, {
        headers: { "x-voter-key": getKqVoterKey() }
      });
      const data = await res.json();
      if (!res.ok) {
        avgEl.textContent = "Қате";
        listEl.innerHTML = `<p class="kq-empty">${escapeKqHtml(data.error || "Пікірлер жүктелмеді")}</p>`;
        return;
      }

      const { total = 0, avg_rating = 0 } = data.stats || {};
      avgEl.textContent = total ? `★ ${avg_rating} (${total} пікір)` : "Әзірге пікір жоқ";

      if (!data.reviews?.length) {
        listEl.innerHTML = `<p class="kq-empty">Бірінші болып пікір қалдырыңыз.</p>`;
        return;
      }

      listEl.innerHTML = data.reviews
        .map((r) => {
          const stars = "★".repeat(r.rating) + "☆".repeat(5 - r.rating);
          const dateStr = r.created_at ? new Date(r.created_at).toLocaleDateString("kk-KZ") : "";
          return `
            <article class="kq-review-card" data-id="${r.id}">
              <div class="kq-review-top">
                <div>
                  <strong>${escapeKqHtml(r.user_name)}</strong>
                  <span class="kq-review-date">${escapeKqHtml(dateStr)}</span>
                </div>
                <span class="kq-stars">${stars}</span>
              </div>
              <p class="kq-review-text">${escapeKqHtml(r.comment)}</p>
              <div class="kq-review-actions">
                <button type="button" class="kq-react-btn ${r.my_reaction === "like" ? "is-active" : ""}" data-type="like">
                  👍 <span class="count">${r.likes}</span>
                </button>
                <button type="button" class="kq-react-btn ${r.my_reaction === "dislike" ? "is-active" : ""}" data-type="dislike">
                  👎 <span class="count">${r.dislikes}</span>
                </button>
              </div>
            </article>
          `;
        })
        .join("");
    } catch {
      avgEl.textContent = "Байланыс жоқ";
      listEl.innerHTML = `<p class="kq-empty">Серверге қосылу мүмкін болмады.</p>`;
    }
  }

  listEl.addEventListener("click", async (e) => {
    const btn = e.target.closest(".kq-react-btn");
    if (!btn) return;
    const card = btn.closest(".kq-review-card");
    const reviewId = Number(card?.dataset.id);
    const type = btn.dataset.type;
    if (!reviewId || !type) return;

    const res = await fetch(`/api/reviews/${reviewId}/react`, {
      method: "PATCH",
      headers: getReviewRequestHeaders(),
      body: JSON.stringify({ type })
    });
    if (!res.ok) return;

    const { review } = await res.json();
    card.querySelector('[data-type="like"] .count').textContent = review.likes;
    card.querySelector('[data-type="dislike"] .count').textContent = review.dislikes;
    card.querySelector('[data-type="like"]').classList.toggle("is-active", review.my_reaction === "like");
    card.querySelector('[data-type="dislike"]').classList.toggle("is-active", review.my_reaction === "dislike");
    await fetchReviewHighlights();
    renderFeatured();
    renderCatalog();
    renderDailyBook();
  });

  formEl.addEventListener("submit", async (e) => {
    e.preventDefault();
    msgEl.textContent = "";
    const fd = new FormData(formEl);
    const payload = {
      user_name: String(fd.get("user_name") || "").trim(),
      rating: Number(fd.get("rating")),
      comment: String(fd.get("comment") || "").trim()
    };

    const res = await fetch(`/api/books/${dbBookId}/reviews`, {
      method: "POST",
      headers: getReviewRequestHeaders(),
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) {
      msgEl.textContent = data.error || "Сақтау қатесі";
      return;
    }

    formEl.querySelector('textarea[name="comment"]').value = "";
    msgEl.textContent = "Пікір сақталды";
    await loadReviews();
    await fetchReviewHighlights();
    renderFeatured();
    renderCatalog();
    renderDailyBook();
  });

  await loadReviews();
}

function renderDetail() {
  const p = getProduct(state.selectedProductId) || PRODUCTS[0];
  const effectiveStock = getEffectiveStock(p);
  if (effectiveStock <= 0) {
    state.detailQty = 0;
  } else if (state.detailQty < 1 || state.detailQty > effectiveStock) {
    state.detailQty = 1;
  }

  let stockMsg = `<p class="meta-text">Қоймада: ${effectiveStock} дана</p>`;
  if (effectiveStock <= 0) {
    stockMsg = `<p class="out-note">Қазір қоймада жоқ.</p>`;
  } else if (effectiveStock <= 3) {
    stockMsg = `<p class="low-note">Соңғы ${effectiveStock} дана қалды.</p>`;
  }

  const disabledAttr = effectiveStock <= 0 ? "disabled" : "";
  const minusDisabled = state.detailQty <= 1 ? "disabled" : "";
  const plusDisabled = state.detailQty >= effectiveStock ? "disabled" : "";
  const liked = isInWishlist(p.id);

  els.productDetailContainer.innerHTML = `
    <div class="detail-cover-wrap">
      <img src="${p.cover}" alt="${escapeXml(p.title)} мұқабасы" class="cover-img" />
    </div>
    <div>
      <p class="meta-text">${p.genre} · ${p.language} · ${p.binding}</p>
      <h1>${p.title}</h1>
      <p class="book-author">Автор: ${p.author}</p>
      <p>${p.description}</p>
      ${stockMsg}
      <div class="book-price">${money(p.price)}</div>
      <div class="actions">
        <div class="qty">
          <button type="button" id="detailMinusBtn" ${minusDisabled} aria-label="Санын азайту">−</button>
          <span id="detailQtyValue">${state.detailQty}</span>
          <button type="button" id="detailPlusBtn" ${plusDisabled} aria-label="Санын көбейту">+</button>
        </div>
        <button type="button" class="btn btn-dark" id="detailAddBtn" ${disabledAttr}>Себетке қосу</button>
        <button type="button" class="btn btn-light" data-toggle-wish="${p.id}">
          ${liked ? "♥ Таңдаулыда" : "♡ Таңдаулыға"}
        </button>
        <button type="button" class="btn btn-light" data-read-sample="${p.id}">
          Онлайн оқу (3 тіл)
        </button>
        <button type="button" class="btn btn-light" data-route="cart">Себетке өту</button>
      </div>
      <div id="kqBookReviewsMount"></div>
    </div>
  `;

  const reviewsMount = els.productDetailContainer.querySelector("#kqBookReviewsMount");
  mountBookReviews(p, reviewsMount);
}

function updateCardStockDom(id) {
  const p = getProduct(id);
  if (!p) return;
  const effectiveStock = getEffectiveStock(p);

  document.querySelectorAll(`[data-book-card-id="${id}"]`).forEach((card) => {
    const labelEl = card.querySelector("[data-stock-label]");
    if (labelEl) labelEl.innerHTML = stockBadgeHTML(effectiveStock);

    const badgeEl = card.querySelector("[data-scarcity-badge]");
    if (badgeEl) {
      if (effectiveStock <= 0) {
        badgeEl.style.display = "inline-block";
        badgeEl.textContent = "Таусылды";
      } else if (effectiveStock <= 3) {
        badgeEl.style.display = "inline-block";
        badgeEl.textContent = `Соңғы ${effectiveStock} дана қалды`;
      } else {
        badgeEl.style.display = "none";
      }
    }

    const addBtn = card.querySelector(`[data-add-cart="${id}"]`);
    if (addBtn) {
      addBtn.disabled = effectiveStock <= 0;
      addBtn.textContent = effectiveStock <= 0 ? "Жоқ" : "Себетке";
    }
  });
}

function addToCart(id, requestedQty = 1) {
  const p = getProduct(id);
  if (!p || p.stock <= 0) return;

  const found = state.cart.find((item) => item.productId === id);
  const currentQty = found ? found.qty : 0;
  const targetQty = Math.min(p.stock, currentQty + Math.max(1, requestedQty));

  if (found) {
    if (targetQty > currentQty) {
      found.qty = targetQty;
      setCartNotice("");
    } else {
      setCartNotice(`«${p.title}» кітабынан қоймада барлығы ${p.stock} дана бар.`);
    }
  } else {
    state.cart.push({ productId: id, qty: Math.min(p.stock, Math.max(1, requestedQty)) });
    setCartNotice("");
  }

  saveCart(state.cart);
  updateBadge();
  updateCardStockDom(id);
  if (state.route === "cart") renderCart();
  if (state.route === "product" && state.selectedProductId === id) renderDetail();
}

function changeQty(id, delta) {
  const item = state.cart.find((x) => x.productId === id);
  const p = getProduct(id);
  if (!item || !p) return;

  const next = item.qty + delta;
  if (next <= 0) {
    state.pendingRemoveId = id;
    els.confirmModalText.textContent = `«${p.title}» кітабын себеттен өшіреміз бе?`;
    els.confirmModal.classList.remove("hidden");
    return;
  }
  if (next > p.stock) {
    setCartNotice(`«${p.title}» кітабынан қоймада тек ${p.stock} дана қалған.`);
    renderCart();
    return;
  }

  setCartNotice("");
  item.qty = next;
  saveCart(state.cart);
  updateBadge();
  updateCardStockDom(id);
  renderCart();
}

function closeModal() {
  state.pendingRemoveId = null;
  els.confirmModal.classList.add("hidden");
}

function renderCart() {
  updateBadge();
  syncDeliverySelects(state.deliveryKey);

  if (state.cart.length === 0) {
    setCartNotice("");
    els.cartEmptyState.classList.remove("hidden");
    els.cartContent.classList.add("hidden");
    els.openLastOrderBtn.classList.toggle("hidden", !state.lastOrder);
    return;
  }

  els.cartEmptyState.classList.add("hidden");
  els.cartContent.classList.remove("hidden");
  setCartNotice(state.cartNotice);

  els.cartItemsList.innerHTML = state.cart
    .map((item) => {
      const p = getProduct(item.productId);
      if (!p) return "";
      const plusDisabled = item.qty >= p.stock ? "disabled" : "";
      return `
        <div class="cart-row">
          <div class="cart-item-left">
            <img src="${p.cover}" alt="${escapeXml(p.title)}" class="cart-thumb" />
            <div>
              <strong>${p.title}</strong>
              <div class="meta-text">${money(p.price)} · Қоймада ${p.stock} дана</div>
            </div>
          </div>
          <div class="qty">
            <button type="button" data-qty-delta="-1" data-id="${p.id}" aria-label="${p.title} санын азайту">−</button>
            <span>${item.qty}</span>
            <button type="button" data-qty-delta="1" data-id="${p.id}" ${plusDisabled} aria-label="${p.title} санын көбейту">+</button>
            <button type="button" class="text-link" data-remove-item="${p.id}">Өшіру</button>
          </div>
          <strong>${money(p.price * item.qty)}</strong>
        </div>
      `;
    })
    .join("");

  const fee = DELIVERY_FEES[state.deliveryKey]?.fee ?? 1000;
  const sub = cartSubtotal();
  els.summaryCount.textContent = `${cartCount()} дана`;
  els.summarySubtotal.textContent = money(sub);
  els.summaryDelivery.textContent = fee === 0 ? "Тегін" : money(fee);
  els.summaryTotal.textContent = money(sub + fee);
}

function renderCheckout() {
  syncDeliverySelects(state.deliveryKey);
  const d = DELIVERY_FEES[state.deliveryKey] || DELIVERY_FEES.courier;
  els.checkoutItemsPreview.innerHTML = state.cart
    .map((item) => {
      const p = getProduct(item.productId);
      if (!p) return "";
      return `<div class="preview-item"><span>${p.title} × ${item.qty}</span><span>${money(p.price * item.qty)}</span></div>`;
    })
    .join("");
  els.checkoutDeliveryAmount.textContent = d.fee === 0 ? "Тегін" : money(d.fee);
  els.checkoutTotalAmount.textContent = money(cartSubtotal() + d.fee);
}

function resetErrors() {
  els.formGlobalAlert.classList.add("hidden");
  [els.customerName, els.customerPhone, els.customerCity].forEach((i) => i.classList.remove("invalid"));
  els.nameError.textContent = "";
  els.phoneError.textContent = "";
  els.cityError.textContent = "";
  els.termsError.textContent = "";
}

function validateForm() {
  resetErrors();
  let ok = true;

  if (els.customerName.value.trim().length < 2) {
    els.customerName.classList.add("invalid");
    els.nameError.textContent = "Аты-жөніңізді жазыңыз.";
    ok = false;
  }

  if (els.customerPhone.value.replace(/\D/g, "").length < 10) {
    els.customerPhone.classList.add("invalid");
    els.phoneError.textContent = "Телефон нөмірін толық жазыңыз.";
    ok = false;
  }

  if (els.customerCity.value.trim().length < 3) {
    els.customerCity.classList.add("invalid");
    els.cityError.textContent = "Қала немесе мекенжайды жазыңыз.";
    ok = false;
  }

  if (!els.agreeTerms.checked) {
    els.termsError.textContent = "Шарттармен келісу қажет.";
    ok = false;
  }

  if (!ok) els.formGlobalAlert.classList.remove("hidden");
  return ok;
}

function applyOrderStockDeduction(cartItems) {
  cartItems.forEach((item) => {
    const p = getProduct(item.productId);
    if (p) {
      p.stock = Math.max(0, p.stock - item.qty);
    }
  });
  saveStock(PRODUCTS);
}

function buildOrderItems(cartItems) {
  return cartItems
    .map((item) => {
      const p = getProduct(item.productId);
      if (!p) return null;
      return {
        title: p.title,
        qty: item.qty,
        lineTotal: p.price * item.qty
      };
    })
    .filter(Boolean);
}

function formatReceiptText(order) {
  const itemLines = Array.isArray(order.items) && order.items.length > 0
    ? order.items.map((it) => `- ${it.title} × ${it.qty} (${money(it.lineTotal)})`)
    : [];

  return [
    "KitapQor — Тапсырыс чегі",
    `Нөмірі: ${order.code}`,
    `Сатып алушы: ${order.name}`,
    `Телефон: ${order.phone}`,
    `Мекенжай: ${order.city}`,
    `Жеткізу: ${order.delivery}`,
    ...itemLines,
    `Кітап саны: ${order.count} дана`,
    `Төлем сомасы: ${money(order.total)}`
  ].join("\n");
}

function onCheckoutSubmit(e) {
  e.preventDefault();
  if (!validateForm()) return;

  const d = DELIVERY_FEES[state.deliveryKey] || DELIVERY_FEES.courier;
  const orderedCart = [...state.cart];

  const newOrder = {
    code: `KQ-${Math.floor(100000 + Math.random() * 900000)}`,
    name: els.customerName.value.trim(),
    phone: els.customerPhone.value.trim(),
    city: els.customerCity.value.trim(),
    delivery: d.label,
    items: buildOrderItems(orderedCart),
    count: cartCount(),
    total: cartSubtotal() + d.fee
  };

  state.lastOrder = newOrder;
  saveOrder(newOrder);
  applyOrderStockDeduction(orderedCart);
  state.cart = [];
  setCartNotice("");
  saveCart(state.cart);
  updateBadge();
  renderHomeSummary();
  renderDailyBook();
  renderFeatured();
  renderCatalog();
  if (state.route === "wishlist") renderWishlist();
  if (state.route === "profile") renderProfile();
  els.checkoutForm.reset();
  syncDeliverySelects("courier");
  navigateTo("confirmation");
}

function renderConfirmation() {
  if (!state.lastOrder) return;
  const o = state.lastOrder;
  const itemsHtml = Array.isArray(o.items) && o.items.length > 0
    ? `<div class="receipt-items">${o.items
        .map((it) => `<div>${it.title} × ${it.qty} — <strong>${money(it.lineTotal)}</strong></div>`)
        .join("")}</div>`
    : "";

  els.copyReceiptStatus.classList.add("hidden");
  els.copyReceiptStatus.textContent = "";
  els.confirmationSummaryText.textContent = `Тапсырыс нөмірі: ${o.code}. Менеджер сізбен байланысады.`;
  els.orderReceiptBox.innerHTML = `
    <div>Аты-жөні: <strong>${o.name}</strong></div>
    <div>Телефон: <strong>${o.phone}</strong></div>
    <div>Мекенжай: <strong>${o.city}</strong></div>
    <div>Жеткізу: <strong>${o.delivery}</strong></div>
    ${itemsHtml}
    <div>Кітап саны: <strong>${o.count} дана</strong></div>
    <div>Төлем сомасы: <strong>${money(o.total)}</strong></div>
  `;
}

function copyLastReceipt() {
  if (!state.lastOrder) return;
  const text = formatReceiptText(state.lastOrder);

  const showCopied = (msg) => {
    els.copyReceiptStatus.textContent = msg;
    els.copyReceiptStatus.classList.remove("hidden");
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => showCopied("Чек мәтіні алмасу буферіне көшірілді."))
      .catch(() => showCopied("Чек көшіруге дайын: " + state.lastOrder.code));
  } else {
    showCopied("Чек нөмірі: " + state.lastOrder.code);
  }
}

function bindEvents() {
  els.themeToggleBtn.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
    if (state.route === "profile") renderProfile();
  });

  if (els.themePickerGrid) {
    els.themePickerGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-theme-choice]");
      if (!btn) return;
      applyTheme(btn.dataset.themeChoice);
      renderProfile();
    });
  }

  if (els.randomBookBtn) {
    els.randomBookBtn.addEventListener("click", pickRandomBook);
  }

  if (els.moodBar) {
    els.moodBar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-mood]");
      if (!btn) return;
      state.mood = btn.dataset.mood || "all";
      syncMoodPills();
      renderCatalog();
    });
  }

  els.authOpenBtn.addEventListener("click", () => openAuthModal("login"));
  els.profileOpenAuthBtn.addEventListener("click", () => openAuthModal("login"));
  els.profileJumpBtn.addEventListener("click", () => navigateTo("profile"));
  els.closeAuthBtn.addEventListener("click", closeAuthModal);
  els.authModal.addEventListener("click", (e) => {
    if (e.target === els.authModal) closeAuthModal();
  });
  els.tabLoginBtn.addEventListener("click", () => setAuthTab("login"));
  els.tabRegisterBtn.addEventListener("click", () => setAuthTab("register"));

  els.loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    clearAuthFieldErrors();
    const contact = els.loginContact.value.trim();
    const pass = els.loginPassword.value;
    let valid = true;

    const contactErr = validateContact(contact);
    if (contactErr) {
      els.loginContact.classList.add("invalid");
      els.loginContactErr.textContent = contactErr;
      valid = false;
    }

    const passErr = validateStrongPassword(pass);
    if (passErr) {
      els.loginPassword.classList.add("invalid");
      els.loginPasswordErr.textContent = passErr;
      valid = false;
    }

    if (!valid) {
      return showAuthError("Кіру деректері талаптарға сай емес.");
    }

    const users = loadAuthUsers();
    const matched = users.find((u) => u.contact.toLowerCase() === contact.toLowerCase());
    if (matched && matched.password !== pass) {
      els.loginPassword.classList.add("invalid");
      els.loginPasswordErr.textContent = "Құпиясөз қате.";
      return showAuthError("Бұл аккаунт үшін құпиясөз дұрыс емес.");
    }

    const sessionUser = matched
      ? { name: matched.name, contact: matched.contact, joinedAt: matched.joinedAt || "Бүгін" }
      : { name: contact.split("@")[0] || "Оқырман", contact, joinedAt: "Бүгін" };

    state.currentUser = sessionUser;
    saveAuthSession(sessionUser);
    renderAuthHeader();
    closeAuthModal();
    els.loginForm.reset();
    navigateTo("profile");
  });

  els.registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    clearAuthFieldErrors();
    const name = els.regName.value.trim().replace(/\s+/g, " ");
    const contact = els.regContact.value.trim();
    const pass = els.regPassword.value;
    const confirmPass = els.regPasswordConfirm.value;
    let valid = true;

    const nameErr = validateFullName(name);
    if (nameErr) {
      els.regName.classList.add("invalid");
      els.regNameErr.textContent = nameErr;
      valid = false;
    }

    const contactErr = validateContact(contact);
    if (contactErr) {
      els.regContact.classList.add("invalid");
      els.regContactErr.textContent = contactErr;
      valid = false;
    }

    const passErr = validateStrongPassword(pass);
    if (passErr) {
      els.regPassword.classList.add("invalid");
      els.regPasswordErr.textContent = passErr;
      valid = false;
    }

    if (confirmPass !== pass) {
      els.regPasswordConfirm.classList.add("invalid");
      els.regPasswordConfirmErr.textContent = "Құпиясөздер сәйкес келмейді.";
      valid = false;
    }

    if (!valid) {
      return showAuthError("Тіркелу өрістерін тексеріп, қатаң талаптарды орындаңыз.");
    }

    const users = loadAuthUsers().filter((u) => u.contact.toLowerCase() !== contact.toLowerCase());
    const joinedAt = new Date().toLocaleDateString("kk-KZ");
    const newUser = { name, contact, password: pass, joinedAt };
    users.push(newUser);
    saveAuthUsers(users);

    const sessionUser = { name, contact, joinedAt };
    state.currentUser = sessionUser;
    saveAuthSession(sessionUser);
    renderAuthHeader();
    closeAuthModal();
    els.registerForm.reset();
    navigateTo("profile");
  });

  els.authLogoutBtn.addEventListener("click", () => {
    state.currentUser = null;
    saveAuthSession(null);
    renderAuthHeader();
    if (state.route === "profile") renderProfile();
  });

  document.addEventListener("click", (e) => {
    const r = e.target.closest("[data-route]");
    if (r) return navigateTo(r.dataset.route);

    const wishBtn = e.target.closest("[data-toggle-wish]");
    if (wishBtn) {
      return toggleWishlist(wishBtn.dataset.toggleWish);
    }

    const readBtn = e.target.closest("[data-read-sample]");
    if (readBtn) {
      return openBookInReader(readBtn.dataset.readSample);
    }

    const langBtn = e.target.closest("[data-read-lang]");
    if (langBtn) {
      state.readerLang = langBtn.dataset.readLang;
      renderReader();
      return;
    }

    const openP = e.target.closest("[data-open-product]");
    if (openP) {
      return openProduct(openP.dataset.openProduct);
    }

    if (e.target.closest("#detailMinusBtn")) {
      const p = getProduct(state.selectedProductId) || PRODUCTS[0];
      if (state.detailQty > 1) {
        state.detailQty -= 1;
        renderDetail();
      }
      return;
    }

    if (e.target.closest("#detailPlusBtn")) {
      const p = getProduct(state.selectedProductId) || PRODUCTS[0];
      const effectiveStock = getEffectiveStock(p);
      if (state.detailQty < effectiveStock) {
        state.detailQty += 1;
        renderDetail();
      }
      return;
    }

    if (e.target.closest("#detailAddBtn")) {
      const p = getProduct(state.selectedProductId) || PRODUCTS[0];
      addToCart(p.id, state.detailQty);
      return;
    }

    const add = e.target.closest("[data-add-cart]");
    if (add) return addToCart(add.dataset.addCart, 1);

    const qty = e.target.closest("[data-qty-delta]");
    if (qty) return changeQty(qty.dataset.id, Number(qty.dataset.qtyDelta));

    const rem = e.target.closest("[data-remove-item]");
    if (rem) {
      const p = getProduct(rem.dataset.removeItem);
      state.pendingRemoveId = rem.dataset.removeItem;
      els.confirmModalText.textContent = p
        ? `«${p.title}» кітабын себеттен өшіреміз бе?`
        : "Кітапты себеттен өшіреміз бе?";
      els.confirmModal.classList.remove("hidden");
    }
  });

  els.readerBookSelect.addEventListener("change", (e) => {
    state.readerBookId = e.target.value;
    const saved = loadReaderProgress()[state.readerBookId];
    state.readerChapterIdx = typeof saved?.chapterIdx === "number" ? saved.chapterIdx : 0;
    renderReader();
  });

  els.readerChapterSelect.addEventListener("change", (e) => {
    state.readerChapterIdx = Number(e.target.value) || 0;
    renderReader();
  });

  els.fontSmallerBtn.addEventListener("click", () => {
    state.readerFontSize = Math.max(0.9, Number((state.readerFontSize - 0.08).toFixed(2)));
    renderReader();
  });

  els.fontLargerBtn.addEventListener("click", () => {
    state.readerFontSize = Math.min(1.45, Number((state.readerFontSize + 0.08).toFixed(2)));
    renderReader();
  });

  els.prevChapterBtn.addEventListener("click", () => {
    if (state.readerChapterIdx > 0) {
      state.readerChapterIdx -= 1;
      renderReader();
    }
  });

  els.nextChapterBtn.addEventListener("click", () => {
    const bookObj = READING_BOOKS.find((b) => b.id === state.readerBookId) || READING_BOOKS[0];
    if (state.readerChapterIdx < bookObj.chapters.length - 1) {
      state.readerChapterIdx += 1;
      renderReader();
    }
  });

  els.aiShrinkBtn.addEventListener("click", () => applyAiSize("size-small"));
  els.aiGrowBtn.addEventListener("click", () => applyAiSize("size-large"));
  els.aiExpandBtn.addEventListener("click", () => {
    applyAiSize(state.aiSizeClass === "size-large" ? "size-normal" : "size-large");
  });

  els.aiToggleKeyBtn.addEventListener("click", () => {
    els.aiKeyBox.classList.toggle("hidden");
    if (!els.aiKeyBox.classList.contains("hidden")) {
      els.aiApiKeyInput.value = state.aiApiKey;
      els.aiApiKeyInput.focus();
    }
  });

  els.aiSaveKeyBtn.addEventListener("click", () => {
    state.aiApiKey = els.aiApiKeyInput.value.trim();
    saveAiApiKey(state.aiApiKey);
    els.aiKeyBox.classList.add("hidden");
    appendAiMessage(
      state.aiApiKey ? "API кілті сақталды." : "Каталог базасы режимі белсенді."
    );
  });

  els.aiForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const prompt = els.aiPromptInput.value.trim();
    if (!prompt) return;

    appendAiMessage(prompt, "user");
    els.aiPromptInput.value = "";
    const thinkingId = `ai-think-${Date.now()}`;
    const thinkEl = document.createElement("div");
    thinkEl.className = "ai-msg bot";
    thinkEl.id = thinkingId;
    thinkEl.textContent = "Талдау жүргізілуде…";
    els.aiMessages.appendChild(thinkEl);
    els.aiMessages.scrollTop = els.aiMessages.scrollHeight;

    const answer = await askGeminiFlash35(prompt);
    const removeThink = document.getElementById(thinkingId);
    if (removeThink) removeThink.remove();
    appendAiMessage(answer, "bot");
  });

  els.copyReceiptBtn.addEventListener("click", copyLastReceipt);

  els.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderCatalog();
  });

  els.genreSelect.addEventListener("change", (e) => {
    state.genre = e.target.value;
    renderCatalog();
  });

  els.langSelect.addEventListener("change", (e) => {
    state.language = e.target.value;
    renderCatalog();
  });

  els.sortSelect.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderCatalog();
  });

  function resetFilters() {
    state.search = "";
    state.genre = "all";
    state.language = "all";
    state.mood = "all";
    state.sortBy = "default";
    els.searchInput.value = "";
    els.genreSelect.value = "all";
    els.langSelect.value = "all";
    els.sortSelect.value = "default";
    syncMoodPills();
    renderCatalog();
  }

  els.resetFiltersBtn.addEventListener("click", resetFilters);
  els.emptyResetBtn.addEventListener("click", resetFilters);

  els.cartDeliverySelect.addEventListener("change", (e) => {
    syncDeliverySelects(e.target.value);
    if (state.route === "cart") renderCart();
  });

  els.deliveryMethod.addEventListener("change", (e) => {
    syncDeliverySelects(e.target.value);
    if (state.route === "checkout") renderCheckout();
  });

  els.checkoutForm.addEventListener("submit", onCheckoutSubmit);

  els.cancelModalBtn.addEventListener("click", closeModal);
  els.acceptModalBtn.addEventListener("click", () => {
    if (!state.pendingRemoveId) return;
    const removedId = state.pendingRemoveId;
    state.cart = state.cart.filter((x) => x.productId !== removedId);
    setCartNotice("");
    saveCart(state.cart);
    closeModal();
    updateBadge();
    updateCardStockDom(removedId);
    renderCart();
  });
}

function init() {
  injectExtraCardStyles();
  applyTheme(state.theme);
  applyWallpapers();
  renderAuthHeader();
  applyAiSize(state.aiSizeClass);
  populateReaderSelects();
  syncMoodPills();
  bindEvents();
  syncDeliverySelects(state.deliveryKey);
  appendAiMessage(
    "Сәлем! Мен KitapQor көмекшімін. Кітаптың бағасы, авторы немесе жанры бойынша сұрақ қойыңыз."
  );
  els.loadingState.classList.remove("hidden");
  setTimeout(async () => {
    await fetchReviewHighlights();
    els.loadingState.classList.add("hidden");
    updateWishlistBadge();
    renderHomeSummary();
    renderDailyBook();
    renderFeatured();
    renderCatalog();
    renderWishlist();
    renderProfile();
    renderReader();
    updateBadge();
    navigateTo("home");
  }, 150);
}

init();

function initCoverTilt() {
  document.addEventListener("mousemove", (e) => {
    const frame = e.target.closest(".cover-frame");
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateY = (px * 12).toFixed(2);
    const rotateX = (-py * 12).toFixed(2);
    frame.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
  });

  document.addEventListener("mouseout", (e) => {
    const frame = e.target.closest(".cover-frame");
    if (!frame) return;
    if (!frame.contains(e.relatedTarget)) {
      frame.style.transform = "";
    }
  });
}

function playBookOpenAnimation(bookId, onComplete) {
  const book = getProduct(bookId) || PRODUCTS[0];
  const readerMatch = READING_BOOKS.find((b) => b.id === book.id);
  const firstChapter = readerMatch?.chapters?.[0]?.kk;
  const quoteText =
    firstChapter?.highlightQuote ||
    `«${book.title}» — ${book.author} шығармасының парақтары ашылуда…`;

  let overlay = document.getElementById("bookUnfoldOverlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "bookUnfoldOverlay";
    overlay.className = "book-unfold-overlay";
    overlay.setAttribute("aria-hidden", "true");
    overlay.innerHTML = `
      <div class="book-unfold-stage">
        <div class="book-leaf-left" id="bookUnfoldLeft"></div>
        <div class="book-leaf-right" id="bookUnfoldRight"></div>
      </div>
    `;
    document.body.appendChild(overlay);
  }

  const pal = COVER_PALETTES[PRODUCTS.findIndex((p) => p.id === book.id) % COVER_PALETTES.length] || COVER_PALETTES[0];
  const leftEl = document.getElementById("bookUnfoldLeft");
  const rightEl = document.getElementById("bookUnfoldRight");

  if (leftEl) {
    leftEl.style.background = `linear-gradient(135deg, ${pal.bg1}, ${pal.bg2})`;
    leftEl.innerHTML = `
      <span style="font-size:0.78rem;letter-spacing:0.08em;text-transform:uppercase;color:${pal.accent};font-weight:700;">
        ${escapeXml(book.genre)} · ${escapeXml(book.language)}
      </span>
      <div>
        <h3 style="margin:0 0 8px;font-family:Georgia,serif;font-size:1.45rem;line-height:1.25;">${escapeXml(book.title)}</h3>
        <div style="font-size:0.92rem;opacity:0.9;">${escapeXml(book.author)}</div>
      </div>
      <div style="font-size:0.8rem;color:${pal.accent};">KitapQor · Бет ашылуда…</div>
    `;
  }

  if (rightEl) {
    rightEl.innerHTML = `
      <span style="font-size:0.74rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#7a5a3a;">
        Алғашқы бет · Таңдаулы ой
      </span>
      <p class="book-unfold-quote">${escapeXml(quoteText)}</p>
    `;
  }

  requestAnimationFrame(() => {
    overlay.classList.add("active");
  });

  setTimeout(() => {
    overlay.classList.remove("active");
    if (typeof onComplete === "function") onComplete();
  }, 680);
}

async function syncOrderToPostgresBackend(payload = {}) {
  try {
    const bodyText = document.body.innerText || "";

    const parsedName =
      bodyText.match(/Аты-жөні\s*:\s*([^\n]+)/i)?.[1]?.trim() || "";
    const parsedPhone =
      bodyText.match(/Телефон\s*:\s*([^\n]+)/i)?.[1]?.trim() || "";
    const parsedAddress =
      bodyText.match(/Мекенжай\s*:\s*([^\n]+)/i)?.[1]?.trim() || "";
    const parsedDelivery =
      bodyText.match(/Жеткізу\s*:\s*([^\n]+)/i)?.[1]?.trim() || "";

    const customer_name = String(payload.customer_name || parsedName || "").trim();
    const phone = String(payload.phone || parsedPhone || "").trim();
    const city = String(payload.city || parsedAddress || "Алматы").trim();

    if (!customer_name || !phone) {
      return null;
    }

    const delivery_method = /пошта|post/i.test(parsedDelivery + (payload.delivery_method || ""))
      ? "post"
      : /алып кету|pickup/i.test(parsedDelivery + (payload.delivery_method || ""))
      ? "pickup"
      : "courier";

    const rawCart =
      window.cart ||
      window.cartItems ||
      JSON.parse(localStorage.getItem("kitapqor_cart") || "[]") ||
      [];

    let items = [];
    if (Array.isArray(payload.items) && payload.items.length > 0) {
      items = payload.items;
    } else if (Array.isArray(rawCart) && rawCart.length > 0) {
      items = rawCart.map((entry, idx) => {
        const bookObj = entry.book || entry;
        const resolvedId = Number(entry.book_id || entry.id || bookObj?.id || idx + 1);
        const qty = Number(entry.qty || entry.quantity || entry.count || 1);
        return {
          book_id: resolvedId > 0 ? resolvedId : 1,
          qty: qty > 0 ? qty : 1
        };
      });
    }

    if (items.length === 0) {
      const booksRes = await fetch("/api/books");
      const booksData = booksRes.ok ? await booksRes.json() : { books: [] };
      const allBooks = Array.isArray(booksData.books) ? booksData.books : [];
      const matchedBook =
        allBooks.find((b) =>
          bodyText.toLowerCase().includes(String(b.title || "").toLowerCase())
        ) || allBooks[0];

      if (matchedBook) {
        items = [{ book_id: matchedBook.id, qty: 1 }];
      }
    }

    if (items.length === 0) return null;

    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customer_name,
        phone,
        city,
        delivery_method,
        items
      })
    });

    const data = await res.json();
    if (!res.ok) {
      console.warn("PostgreSQL /api/orders қатесі:", data.error || res.status);
      return null;
    }

    return data.order || null;
  } catch (err) {
    console.warn("PostgreSQL-ге тапсырыс жіберу қатесі:", err.message);
    return null;
  }
}

document.addEventListener("submit", (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;
  if (form.id === "kqReviewForm") return;

  const text = (form.innerText || "").toLowerCase();
  const isOrderForm =
    form.id?.toLowerCase().includes("order") ||
    form.id?.toLowerCase().includes("checkout") ||
    text.includes("тапсырыс") ||
    text.includes("жеткізу") ||
    text.includes("төлем");

  if (!isOrderForm) return;

  const inputs = Array.from(form.querySelectorAll("input, select, textarea"));
  const customer_name =
    inputs.find((el) => /name|аты|fio|customer/i.test(el.name || el.id || el.placeholder || ""))?.value ||
    inputs[0]?.value ||
    "";
  const phone =
    inputs.find((el) => /tel|phone|телефон|номер/i.test(el.type + el.name + el.id + el.placeholder))?.value ||
    "";
  const city =
    inputs.find((el) => /city|қала|адрес|address|мекенжай/i.test(el.name + el.id + el.placeholder))?.value ||
    "Алматы";
  const rawDelivery =
    inputs.find((el) => /delivery|жеткізу/i.test(el.name + el.id))?.value || "courier";
  const delivery_method = /post|пошта/i.test(rawDelivery)
    ? "post"
    : /pickup|алып кету/i.test(rawDelivery)
    ? "pickup"
    : "courier";

  syncOrderToPostgresBackend({
    customer_name,
    phone,
    city,
    delivery_method,
    summaryText: form.innerText || ""
  });
});

document.addEventListener("click", (event) => {
  const btn = event.target.closest("button, [role='button'], input[type='submit']");
  if (!btn) return;
  if (btn.closest("#kqReviewForm") || btn.closest(".kq-reviews")) return;

  const btnText = (btn.innerText || btn.value || "").toLowerCase();
  if (!/тапсырыс|рәсімдеу|сатып алу|оформить|заказать|распоряд|төлеу/i.test(btnText)) {
    return;
  }

  const container = btn.closest("form, section, .modal, .checkout, .cart") || document.body;
  const inputs = Array.from(container.querySelectorAll("input, select, textarea"));
  const customer_name =
    inputs.find((el) => /name|аты|fio|customer/i.test(el.name || el.id || el.placeholder || ""))?.value ||
    "";
  const phone =
    inputs.find((el) => /tel|phone|телефон|номер/i.test(el.type + el.name + el.id + el.placeholder))?.value ||
    "";
  const city =
    inputs.find((el) => /city|қала|адрес|address|мекенжай/i.test(el.name + el.id + el.placeholder))?.value ||
    "Алматы";

  setTimeout(() => {
    syncOrderToPostgresBackend({
      customer_name,
      phone,
      city,
      delivery_method: "courier",
      summaryText: document.body.innerText || ""
    });
  }, 150);
});