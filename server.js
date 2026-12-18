require("dotenv").config();
const express = require("express");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");
const { Pool } = require("pg");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const ROOT_DIR = __dirname;
const ENV_FILE = path.join(ROOT_DIR, ".env");

function loadEnvFallback(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqPos = line.indexOf("=");
    if (eqPos === -1) continue;
    const key = line.slice(0, eqPos).trim();
    let val = line.slice(eqPos + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadEnvFallback(ENV_FILE);

const PORT = Number(process.env.PORT) || 3000;
const JWT_SECRET = String(process.env.JWT_SECRET || "dev_kitapqor_secret_key").trim();
const ADMIN_TOKEN_KEY = String(process.env.ADMIN_KEY || "SU2025").trim();
const GEMINI_KEY = String(process.env.AI_API_KEY || "").trim();
const GEMINI_MODEL = String(process.env.AI_MODEL || "gemini-3.5-flash-lite").trim();

const ORDER_STATUSES = ["Жаңа", "Жинақталуда", "Жеткізілуде", "Аяқталды"];

const app = express();
app.use(express.json({ limit: "1mb" }));

app.get("/app.js", (req, res) => {
  const srcApp = path.join(ROOT_DIR, "src", "app.js");
  const pubApp = path.join(ROOT_DIR, "public", "app.js");
  if (fs.existsSync(srcApp)) return res.sendFile(srcApp);
  if (fs.existsSync(pubApp)) return res.sendFile(pubApp);
  return res.status(404).send("app.js табылмады");
});

app.use((req, res, next) => {
  const p = req.path.toLowerCase();
  if (p === "/admin.html" || p === "/admin/index.html") {
    return res.status(404).send("Not found");
  }
  return next();
});

app.use(express.static(path.join(ROOT_DIR, "public"), { index: false }));
app.use("/src", express.static(path.join(ROOT_DIR, "src")));
app.use(express.static(ROOT_DIR, { index: false }));

const pool = new Pool({
  host: String(process.env.DB_HOST || "localhost").trim(),
  port: Number(process.env.DB_PORT) || 5432,
  database: String(process.env.DB_NAME || "kitapqor_db").trim(),
  user: String(process.env.DB_USER || "postgres").trim(),
  password: String(process.env.DB_PASSWORD ?? ""),
});

const SEED_BOOKS = [
  ["Абай жолы (I–II том)", "Мұхтар Әуезов", "Классика", "Қазақша", "Қатты мұқаба", 6800, 6],
  ["Қара сөздер", "Абай Құнанбайұлы", "Классика", "Қазақша", "Қатты мұқаба", 4200, 8],
  ["Қан мен тер", "Әбдіжәміл Нұрпейісов", "Классика", "Қазақша", "Қатты мұқаба", 5600, 5],
  ["Көшпенділер", "Ілияс Есенберлин", "Тарих", "Қазақша", "Қатты мұқаба", 6400, 4],
  ["Менің атым Қожа", "Бердібек Соқпақбаев", "Классика", "Қазақша", "Жұмсақ мұқаба", 3200, 9],
  ["1984", "George Orwell", "Фантастика", "Ағылшынша", "Қатты мұқаба", 4500, 7],
  ["Dune", "Frank Herbert", "Фантастика", "Орысша", "Қатты мұқаба", 5400, 2],
  ["Atomic Habits", "James Clear", "Психология", "Ағылшынша", "Қатты мұқаба", 5200, 8],
  ["Sapiens: A Brief History of Humankind", "Yuval Noah Harari", "Тарих", "Ағылшынша", "Қатты мұқаба", 6200, 5],
  ["The Alchemist", "Paulo Coelho", "Психология", "Ағылшынша", "Жұмсақ мұқаба", 3500, 8],
  ["Meditations", "Marcus Aurelius", "Классика", "Ағылшынша", "Қатты мұқаба", 4300, 6],
  ["Ұшқан ұя", "Бауыржан Момышұлы", "Тарих", "Қазақша", "Қатты мұқаба", 3900, 7],
  ["Махаббат, қызық мол жылдар", "Әзілхан Нұршайықов", "Классика", "Қазақша", "Жұмсақ мұқаба", 3600, 6],
  ["Алтын орда", "Ілияс Есенберлин", "Тарих", "Қазақша", "Қатты мұқаба", 5900, 5],
  ["Ақбілек", "Жүсіпбек Аймауытов", "Классика", "Қазақша", "Жұмсақ мұқаба", 3400, 8],
  ["Шыңырау", "Әбіш Кекілбаев", "Классика", "Қазақша", "Қатты мұқаба", 4100, 6],
  ["Қалың елім, қазағым", "Міржақып Дулатұлы", "Тарих", "Қазақша", "Қатты мұқаба", 3700, 7],
  ["Fahrenheit 451", "Ray Bradbury", "Фантастика", "Ағылшынша", "Жұмсақ мұқаба", 4400, 6],
  ["Brave New World", "Aldous Huxley", "Фантастика", "Ағылшынша", "Қатты мұқаба", 4800, 5],
  ["The Master and Margarita", "Михаил Булгаков", "Классика", "Орысша", "Қатты мұқаба", 5100, 4],
  ["Crime and Punishment", "Фёдор Достоевский", "Классика", "Орысша", "Қатты мұқаба", 4900, 6],
  ["Thinking, Fast and Slow", "Daniel Kahneman", "Психология", "Ағылшынша", "Қатты мұқаба", 6100, 4],
  ["Man's Search for Meaning", "Viktor Frankl", "Психология", "Ағылшынша", "Жұмсақ мұқаба", 3800, 9],
  ["Deep Work", "Cal Newport", "Психология", "Ағылшынша", "Қатты мұқаба", 5000, 5],
  ["Homo Deus", "Yuval Noah Harari", "Тарих", "Ағылшынша", "Қатты мұқаба", 6300, 4],
  ["A Brief History of Time", "Stephen Hawking", "Ғылым", "Ағылшынша", "Қатты мұқаба", 4700, 6],
  ["Cosmos", "Carl Sagan", "Ғылым", "Ағылшынша", "Қатты мұқаба", 5500, 5],
  ["The Little Prince", "Antoine de Saint-Exupéry", "Классика", "Қазақша", "Жұмсақ мұқаба", 2900, 10]
];

async function initDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      full_name VARCHAR(120) NOT NULL,
      contact VARCHAR(120) UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role VARCHAR(20) NOT NULL DEFAULT 'user',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await pool.query(`
    ALTER TABLE users
    ADD COLUMN IF NOT EXISTS role VARCHAR(20) NOT NULL DEFAULT 'user';
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS books (
      id SERIAL PRIMARY KEY,
      title VARCHAR(200) NOT NULL,
      author VARCHAR(150) NOT NULL,
      genre VARCHAR(80) NOT NULL,
      language VARCHAR(50) NOT NULL,
      binding VARCHAR(80) NOT NULL,
      price INTEGER NOT NULL,
      stock INTEGER NOT NULL DEFAULT 0
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS orders (
      id SERIAL PRIMARY KEY,
      order_code VARCHAR(50) UNIQUE NOT NULL,
      user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
      customer_name VARCHAR(120) NOT NULL,
      phone VARCHAR(60) NOT NULL,
      city VARCHAR(100) NOT NULL,
      delivery_method VARCHAR(60) NOT NULL,
      delivery_fee INTEGER NOT NULL DEFAULT 0,
      items_json JSONB NOT NULL,
      total_amount INTEGER NOT NULL,
      status VARCHAR(40) NOT NULL DEFAULT 'Жаңа',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await pool.query(`
    ALTER TABLE orders
    ADD COLUMN IF NOT EXISTS status VARCHAR(40) NOT NULL DEFAULT 'Жаңа';
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS reviews (
      id SERIAL PRIMARY KEY,
      book_id INTEGER NOT NULL REFERENCES books(id) ON DELETE CASCADE,
      user_name VARCHAR(120) NOT NULL,
      rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
      comment TEXT NOT NULL,
      likes INTEGER NOT NULL DEFAULT 0,
      dislikes INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS review_reactions (
      id SERIAL PRIMARY KEY,
      review_id INTEGER NOT NULL REFERENCES reviews(id) ON DELETE CASCADE,
      voter_key VARCHAR(128) NOT NULL,
      reaction VARCHAR(10) NOT NULL CHECK (reaction IN ('like', 'dislike')),
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      UNIQUE (review_id, voter_key)
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS bookmarks (
      id SERIAL PRIMARY KEY,
      owner_key VARCHAR(128) NOT NULL,
      user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
      book_id INTEGER REFERENCES books(id) ON DELETE SET NULL,
      book_title VARCHAR(200) NOT NULL,
      chapter_heading VARCHAR(200) NOT NULL DEFAULT '',
      lang VARCHAR(10) NOT NULL DEFAULT 'kk',
      quote_text TEXT NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);

  for (const b of SEED_BOOKS) {
    const exists = await pool.query(
      "SELECT id FROM books WHERE title = $1 AND author = $2 LIMIT 1;",
      [b[0], b[1]]
    );
    if (exists.rowCount === 0) {
      await pool.query(
        `INSERT INTO books (title, author, genre, language, binding, price, stock)
         VALUES ($1, $2, $3, $4, $5, $6, $7);`,
        b
      );
    }
  }
}

function parseCookies(req) {
  const header = req.headers.cookie || "";
  if (!header) return {};
  return header.split(";").reduce((acc, part) => {
    const idx = part.indexOf("=");
    if (idx === -1) return acc;
    const key = part.slice(0, idx).trim();
    const rawVal = part.slice(idx + 1).trim();
    try {
      acc[key] = decodeURIComponent(rawVal);
    } catch {
      acc[key] = rawVal;
    }
    return acc;
  }, {});
}

function extractToken(req) {
  const authHeader = req.headers.authorization || "";
  if (authHeader.startsWith("Bearer ")) {
    const bearer = authHeader.slice(7).trim();
    if (bearer) return bearer;
  }
  const cookies = parseCookies(req);
  return cookies.kq_token ? String(cookies.kq_token).trim() : "";
}

function getOptionalUser(req) {
  const token = extractToken(req);
  if (!token) return null;
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
}

function getVoterKey(req) {
  const decoded = getOptionalUser(req);
  if (decoded?.id) return `user:${decoded.id}`;

  const headerKey = String(req.headers["x-voter-key"] || "").trim();
  if (headerKey) return `anon:${headerKey.slice(0, 64)}`;
  const ip = (req.headers["x-forwarded-for"] || req.ip || "local")
    .toString()
    .split(",")[0]
    .trim();
  return `ip:${ip}`;
}

function requireAuth(req, res, next) {
  const token = extractToken(req);
  if (!token) {
    return res.status(401).json({ error: "Авторизация токені (Bearer JWT) қажет." });
  }
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    return next();
  } catch {
    return res.status(401).json({ error: "JWT токен жарамсыз немесе мерзімі өткен." });
  }
}

function setAuthCookie(res, token) {
  res.cookie("kq_token", token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

function clearAuthCookie(res) {
  res.clearCookie("kq_token", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
}

function isValidAdminKey(req) {
  const adminKey = String(req.headers["x-admin-key"] || "").trim();
  if (!adminKey || adminKey.length !== ADMIN_TOKEN_KEY.length) return false;
  return crypto.timingSafeEqual(Buffer.from(adminKey), Buffer.from(ADMIN_TOKEN_KEY));
}

function requireAdminApi(req, res, next) {
  if (isValidAdminKey(req)) {
    req.adminAuth = "key";
    return next();
  }
  const user = getOptionalUser(req);
  if (user && user.role === "admin") {
    req.user = user;
    req.adminAuth = "jwt";
    return next();
  }
  return res.status(403).json({ error: "Админ құқығы қажет." });
}

app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1;");
    res.json({ status: "ok", database: "connected", port: PORT });
  } catch (err) {
    res.status(500).json({ status: "error", database: "disconnected", message: err.message });
  }
});

app.get("/api/books", async (req, res) => {
  try {
    const q = String(req.query.q || "").trim().toLowerCase();
    const genre = String(req.query.genre || "all").trim();
    const language = String(req.query.language || "all").trim();
    const minPrice = req.query.minPrice !== undefined ? Number(req.query.minPrice) : null;
    const maxPrice = req.query.maxPrice !== undefined ? Number(req.query.maxPrice) : null;
    const inStock = String(req.query.inStock || "").trim() === "true";
    const sort = String(req.query.sort || "default").trim();

    const conditions = [];
    const params = [];

    if (q) {
      params.push(`%${q}%`);
      conditions.push(`(LOWER(title) LIKE $${params.length} OR LOWER(author) LIKE $${params.length})`);
    }
    if (genre && genre !== "all") {
      params.push(genre);
      conditions.push(`genre = $${params.length}`);
    }
    if (language && language !== "all") {
      params.push(language);
      conditions.push(`language = $${params.length}`);
    }
    if (minPrice !== null && Number.isFinite(minPrice) && minPrice >= 0) {
      params.push(minPrice);
      conditions.push(`price >= $${params.length}`);
    }
    if (maxPrice !== null && Number.isFinite(maxPrice) && maxPrice >= 0) {
      params.push(maxPrice);
      conditions.push(`price <= $${params.length}`);
    }
    if (inStock) {
      conditions.push("stock > 0");
    }

    let orderBy = "ORDER BY id ASC";
    if (sort === "price-asc") orderBy = "ORDER BY price ASC, id ASC";
    if (sort === "price-desc") orderBy = "ORDER BY price DESC, id ASC";
    if (sort === "stock-desc") orderBy = "ORDER BY stock DESC, id ASC";

    const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
    const { rows } = await pool.query(
      `SELECT * FROM books ${whereClause} ${orderBy};`,
      params
    );
    res.json({ count: rows.length, books: rows });
  } catch (err) {
    res.status(500).json({ error: `Кітаптарды алу қатесі: ${err.message}` });
  }
});

// Әр кітап үшін лайк/дизлайк айырмасы ең жоғары үздік пікір
app.get("/api/books/highlights", async (_req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT DISTINCT ON (r.book_id)
        r.book_id,
        r.id AS review_id,
        r.user_name,
        r.rating,
        r.comment,
        r.likes,
        r.dislikes,
        (r.likes - r.dislikes) AS score
      FROM reviews r
      ORDER BY r.book_id, (r.likes - r.dislikes) DESC, r.likes DESC, r.id DESC;
    `);
    res.json({ highlights: rows });
  } catch (err) {
    res.status(500).json({ error: `Үздік пікірлерді алу қатесі: ${err.message}` });
  }
});

app.get("/api/books/:id/reviews", async (req, res) => {
  const bookId = Number(req.params.id);
  if (!Number.isInteger(bookId) || bookId <= 0) {
    return res.status(400).json({ error: "Қате book_id" });
  }
  const voterKey = getVoterKey(req);

  try {
    const reviewsRes = await pool.query(
      `SELECT r.id, r.book_id, r.user_name, r.rating, r.comment,
              r.likes, r.dislikes, r.created_at, rr.reaction AS my_reaction
       FROM reviews r
       LEFT JOIN review_reactions rr
         ON rr.review_id = r.id AND rr.voter_key = $2
       WHERE r.book_id = $1
       ORDER BY r.created_at DESC, r.id DESC;`,
      [bookId, voterKey]
    );

    const statsRes = await pool.query(
      `SELECT COUNT(*)::int AS total,
              COALESCE(ROUND(AVG(rating)::numeric, 1), 0) AS avg_rating
       FROM reviews
       WHERE book_id = $1;`,
      [bookId]
    );

    res.json({ reviews: reviewsRes.rows, stats: statsRes.rows[0] });
  } catch (err) {
    res.status(500).json({ error: `Пікірлерді алу қатесі: ${err.message}` });
  }
});

app.post("/api/books/:id/reviews", async (req, res) => {
  const bookId = Number(req.params.id);
  const userName = String(req.body.user_name || "").trim();
  const rating = Number(req.body.rating);
  const comment = String(req.body.comment || "").trim();

  if (!Number.isInteger(bookId) || bookId <= 0) {
    return res.status(400).json({ error: "Қате book_id" });
  }
  if (!userName || !comment || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return res.status(400).json({ error: "Есім, баға (1-5) және пікір міндетті" });
  }

  try {
    const bookCheck = await pool.query("SELECT id FROM books WHERE id = $1;", [bookId]);
    if (!bookCheck.rows.length) {
      return res.status(404).json({ error: "Кітап табылмады" });
    }

    const { rows } = await pool.query(
      `INSERT INTO reviews (book_id, user_name, rating, comment)
       VALUES ($1, $2, $3, $4)
       RETURNING id, book_id, user_name, rating, comment, likes, dislikes, created_at;`,
      [bookId, userName, rating, comment]
    );

    res.status(201).json({ review: { ...rows[0], my_reaction: null } });
  } catch (err) {
    res.status(500).json({ error: `Пікір сақтау қатесі: ${err.message}` });
  }
});

app.patch("/api/reviews/:reviewId/react", async (req, res) => {
  const reviewId = Number(req.params.reviewId);
  const type = req.body.type;
  const voterKey = getVoterKey(req);

  if (!Number.isInteger(reviewId) || reviewId <= 0) {
    return res.status(400).json({ error: "Қате reviewId" });
  }
  if (type !== "like" && type !== "dislike") {
    return res.status(400).json({ error: "type тек 'like' немесе 'dislike' болуы керек" });
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const revRes = await client.query("SELECT id FROM reviews WHERE id = $1;", [reviewId]);
    if (!revRes.rows.length) {
      await client.query("ROLLBACK");
      return res.status(404).json({ error: "Пікір табылмады" });
    }

    const existing = await client.query(
      "SELECT id, reaction FROM review_reactions WHERE review_id = $1 AND voter_key = $2;",
      [reviewId, voterKey]
    );

    let myReaction = null;

    if (!existing.rows.length) {
      await client.query(
        "INSERT INTO review_reactions (review_id, voter_key, reaction) VALUES ($1, $2, $3);",
        [reviewId, voterKey, type]
      );
      myReaction = type;
    } else if (existing.rows[0].reaction === type) {
      await client.query("DELETE FROM review_reactions WHERE id = $1;", [existing.rows[0].id]);
      myReaction = null;
    } else {
      await client.query(
        "UPDATE review_reactions SET reaction = $1, created_at = NOW() WHERE id = $2;",
        [type, existing.rows[0].id]
      );
      myReaction = type;
    }

    const counts = await client.query(
      `SELECT
         COUNT(*) FILTER (WHERE reaction = 'like')::int AS likes,
         COUNT(*) FILTER (WHERE reaction = 'dislike')::int AS dislikes
       FROM review_reactions
       WHERE review_id = $1;`,
      [reviewId]
    );

    const updated = await client.query(
      `UPDATE reviews
       SET likes = $1, dislikes = $2
       WHERE id = $3
       RETURNING id, book_id, user_name, rating, comment, likes, dislikes, created_at;`,
      [counts.rows[0].likes, counts.rows[0].dislikes, reviewId]
    );

    await client.query("COMMIT");
    res.json({ review: { ...updated.rows[0], my_reaction: myReaction } });
  } catch (err) {
    await client.query("ROLLBACK");
    res.status(500).json({ error: `Реакция жаңарту қатесі: ${err.message}` });
  } finally {
    client.release();
  }
});

app.get("/api/bookmarks", async (req, res) => {
  try {
    const ownerKey = getVoterKey(req);
    const user = getOptionalUser(req);
    const { rows } = await pool.query(
      `SELECT * FROM bookmarks
       WHERE owner_key = $1 OR ($2::int IS NOT NULL AND user_id = $2)
       ORDER BY created_at DESC, id DESC;`,
      [ownerKey, user?.id || null]
    );
    res.json({ count: rows.length, bookmarks: rows });
  } catch (err) {
    res.status(500).json({ error: `Бетбелгілерді алу қатесі: ${err.message}` });
  }
});

app.post("/api/bookmarks", async (req, res) => {
  try {
    const ownerKey = getVoterKey(req);
    const user = getOptionalUser(req);
    const bookId = req.body.book_id ? Number(req.body.book_id) : null;
    const bookTitle = String(req.body.book_title || "").trim();
    const chapterHeading = String(req.body.chapter_heading || "").trim();
    const lang = String(req.body.lang || "kk").trim();
    const quoteText = String(req.body.quote_text || "").trim();

    if (!bookTitle || !quoteText) {
      return res.status(400).json({ error: "Кітап атауы мен дәйексөз міндетті." });
    }

    const { rows } = await pool.query(
      `INSERT INTO bookmarks (owner_key, user_id, book_id, book_title, chapter_heading, lang, quote_text)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *;`,
      [ownerKey, user?.id || null, Number.isInteger(bookId) ? bookId : null, bookTitle, chapterHeading, lang, quoteText]
    );

    res.status(201).json({ bookmark: rows[0] });
  } catch (err) {
    res.status(500).json({ error: `Бетбелгіні сақтау қатесі: ${err.message}` });
  }
});

app.delete("/api/bookmarks/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "Қате bookmark id" });
    }
    const ownerKey = getVoterKey(req);
    const user = getOptionalUser(req);

    const deleted = await pool.query(
      `DELETE FROM bookmarks
       WHERE id = $1 AND (owner_key = $2 OR ($3::int IS NOT NULL AND user_id = $3))
       RETURNING id;`,
      [id, ownerKey, user?.id || null]
    );
    if (!deleted.rowCount) {
      return res.status(404).json({ error: "Бетбелгі табылмады" });
    }
    res.json({ deletedId: id });
  } catch (err) {
    res.status(500).json({ error: `Бетбелгіні өшіру қатесі: ${err.message}` });
  }
});

app.post("/api/auth/register", async (req, res) => {
  try {
    const fullName = String(req.body.full_name || "").trim();
    const contact = String(req.body.contact || "").trim().toLowerCase();
    const password = String(req.body.password || "");

    if (fullName.split(/\s+/).filter(Boolean).length < 2) {
      return res.status(400).json({ error: "Толық аты-жөні кемінде 2 сөзден тұруы керек." });
    }
    if (!contact || contact.length < 5) {
      return res.status(400).json({ error: "Email немесе телефон нөмірін дұрыс енгізіңіз." });
    }
    if (password.length < 8) {
      return res.status(400).json({ error: "Құпиясөз кемінде 8 таңбадан тұруы керек." });
    }

    const existing = await pool.query("SELECT id FROM users WHERE LOWER(contact) = $1;", [contact]);
    if (existing.rows.length > 0) {
      return res.status(409).json({ error: "Бұл байланыс дерегімен аккаунт тіркелген." });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const { rows } = await pool.query(
      `INSERT INTO users (full_name, contact, password_hash, role)
       VALUES ($1, $2, $3, 'user')
       RETURNING id, full_name, contact, role, created_at;`,
      [fullName, contact, passwordHash]
    );

    const user = rows[0];
    const token = jwt.sign(
      { id: user.id, contact: user.contact, role: user.role },
      JWT_SECRET,
      { expiresIn: "7d" }
    );
    setAuthCookie(res, token);

    res.status(201).json({ message: "Тіркелу сәтті өтті", token, user });
  } catch (err) {
    res.status(500).json({ error: `Тіркелу қатесі: ${err.message}` });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const contact = String(req.body.contact || "").trim().toLowerCase();
    const password = String(req.body.password || "");

    if (!contact || !password) {
      return res.status(400).json({ error: "Байланыс дерегі мен құпиясөзді толтырыңыз." });
    }

    const { rows } = await pool.query("SELECT * FROM users WHERE LOWER(contact) = $1;", [contact]);
    const user = rows[0];
    if (!user) {
      return res.status(401).json({ error: "Пайдаланушы табылмады." });
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ error: "Құпиясөз қате." });
    }

    const role = user.role || "user";
    const token = jwt.sign(
      { id: user.id, contact: user.contact, role },
      JWT_SECRET,
      { expiresIn: "7d" }
    );
    setAuthCookie(res, token);

    res.json({
      message: "Жүйеге сәтті кірдіңіз",
      token,
      user: { id: user.id, full_name: user.full_name, contact: user.contact, role }
    });
  } catch (err) {
    res.status(500).json({ error: `Кіру қатесі: ${err.message}` });
  }
});

app.post("/api/auth/logout", (_req, res) => {
  clearAuthCookie(res);
  res.json({ message: "Шықтыңыз" });
});

app.post("/api/orders", async (req, res) => {
  const client = await pool.connect();
  try {
    const user = getOptionalUser(req);
    const customerName = String(req.body.customer_name || "").trim();
    const phone = String(req.body.phone || "").trim();
    const city = String(req.body.city || "").trim();
    const deliveryMethod = String(req.body.delivery_method || "courier").trim();
    const items = Array.isArray(req.body.items) ? req.body.items : [];

    if (!customerName || !phone || !city || items.length === 0) {
      return res.status(400).json({ error: "Тапсырыс деректері немесе себет бос." });
    }

    await client.query("BEGIN");

    let subtotal = 0;
    const normalizedItems = [];

    for (const item of items) {
      const bookId = Number(item.book_id);
      const qty = Number(item.qty);
      if (!bookId || qty <= 0) {
        await client.query("ROLLBACK");
        return res.status(400).json({ error: "Кітап ID немесе саны дұрыс емес." });
      }

      const bookRes = await client.query(
        "SELECT id, title, price, stock FROM books WHERE id = $1 FOR UPDATE;",
        [bookId]
      );
      const book = bookRes.rows[0];
      if (!book) {
        await client.query("ROLLBACK");
        return res.status(404).json({ error: `Кітап табылмады (id=${bookId}).` });
      }
      if (book.stock < qty) {
        await client.query("ROLLBACK");
        return res.status(400).json({
          error: `«${book.title}» кітабынан қоймада тек ${book.stock} дана қалды.`
        });
      }

      await client.query("UPDATE books SET stock = stock - $1 WHERE id = $2;", [qty, bookId]);
      const lineTotal = book.price * qty;
      subtotal += lineTotal;
      normalizedItems.push({
        book_id: book.id,
        title: book.title,
        price: book.price,
        qty,
        line_total: lineTotal
      });
    }

    const deliveryFee =
      deliveryMethod === "courier" ? 1000 : deliveryMethod === "post" ? 1200 : 0;
    const totalAmount = subtotal + deliveryFee;
    const orderCode = `KQ-${new Date().getFullYear()}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

    const insertRes = await client.query(
      `INSERT INTO orders
        (order_code, user_id, customer_name, phone, city, delivery_method, delivery_fee, items_json, total_amount, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8::jsonb, $9, 'Жаңа')
       RETURNING *;`,
      [
        orderCode,
        user?.id || null,
        customerName,
        phone,
        city,
        deliveryMethod,
        deliveryFee,
        JSON.stringify(normalizedItems),
        totalAmount
      ]
    );

    await client.query("COMMIT");
    res.status(201).json({ message: "Тапсырыс сәтті рәсімделді", order: insertRes.rows[0] });
  } catch (err) {
    await client.query("ROLLBACK");
    res.status(500).json({ error: `Тапсырыс қатесі: ${err.message}` });
  } finally {
    client.release();
  }
});

app.get("/api/orders", requireAdminApi, async (req, res) => {
  try {
    const { rows } = await pool.query("SELECT * FROM orders ORDER BY id DESC;");
    res.json({ count: rows.length, orders: rows });
  } catch (err) {
    res.status(500).json({ error: `Тапсырыстарды алу қатесі: ${err.message}` });
  }
});

app.get("/api/orders/my", requireAuth, async (req, res) => {
  try {
    const phoneQuery = String(req.query.phone || "").trim();
    const { rows } = await pool.query(
      `SELECT * FROM orders
       WHERE user_id = $1
          OR LOWER(phone) = LOWER($2)
          OR ($3 <> '' AND phone = $3)
       ORDER BY id DESC;`,
      [req.user.id, req.user.contact, phoneQuery]
    );
    res.json({ count: rows.length, orders: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch("/api/orders/:id/status", requireAdminApi, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const status = String(req.body.status || "").trim();
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "Қате order id" });
    }
    if (!ORDER_STATUSES.includes(status)) {
      return res.status(400).json({
        error: `Мәртебе мыналардың бірі болуы керек: ${ORDER_STATUSES.join(", ")}`
      });
    }
    const { rows } = await pool.query(
      "UPDATE orders SET status = $1 WHERE id = $2 RETURNING *;",
      [status, id]
    );
    if (!rows.length) return res.status(404).json({ error: "Тапсырыс табылмады" });
    res.json({ order: rows[0] });
  } catch (err) {
    res.status(500).json({ error: `Мәртебе жаңарту қатесі: ${err.message}` });
  }
});

app.get("/admin", (req, res) => {
  res.setHeader("X-Robots-Tag", "noindex, nofollow");

  const hasKey = isValidAdminKey(req);
  const user = getOptionalUser(req);
  const isAdminJwt = Boolean(user && user.role === "admin");

  if (!hasKey && !isAdminJwt) {
    return res.status(401).type("html").send(`<!doctype html>
<html lang="kk">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <meta name="robots" content="noindex, nofollow" />
  <title>KitapQor — Админ кілті</title>
  <style>
    body{font-family:Arial,sans-serif;margin:0;background:#f5efe6;color:#2b1d14;display:flex;min-height:100vh;align-items:center;justify-content:center;padding:16px}
    .box{width:100%;max-width:400px;background:#fffdf9;border:1px solid #dfd0bc;border-radius:16px;padding:24px;box-shadow:0 8px 24px rgba(43,29,20,.08)}
    h1{margin:0 0 8px;font-family:Georgia,serif;font-size:22px}
    p{margin:0 0 16px;color:#6b5344;font-size:14px}
    input{width:100%;box-sizing:border-box;padding:11px 12px;border-radius:10px;border:1px solid #cbb7a0;font-size:15px;margin-bottom:12px}
    .row{display:flex;gap:8px}
    button{flex:1;padding:11px 14px;border-radius:10px;border:none;background:#5c3a21;color:#fff;font-weight:700;cursor:pointer}
    button.sec{flex:0 0 auto;background:#eadcca;color:#2b1d14;border:1px solid #cbb7a0}
    .err{margin-top:10px;color:#8f2d2d;font-weight:600;font-size:13px;min-height:18px}
  </style>
</head>
<body>
  <form class="box" id="keyForm">
    <h1>Админ-панельге кіру</h1>
    <p>Жалғастыру үшін құпия Admin кілтін енгізіңіз.</p>
    <div class="row">
      <input id="keyInput" type="password" placeholder="Admin кілті (мысалы: SU2025)" autocomplete="off" required />
      <button type="button" class="sec" onclick="toggleVis()">Көру</button>
    </div>
    <button type="submit">Кіру</button>
    <div class="err" id="errMsg"></div>
  </form>
  <script>
    const keyInput = document.getElementById("keyInput");
    const errMsg = document.getElementById("errMsg");
    function toggleVis() {
      keyInput.type = keyInput.type === "password" ? "text" : "password";
    }
    document.getElementById("keyForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const key = keyInput.value.trim();
      errMsg.textContent = "";
      const res = await fetch("/admin", { headers: { "x-admin-key": key } });
      if (!res.ok) {
        errMsg.textContent = "Кілт қате.";
        return;
      }
      const html = await res.text();
      sessionStorage.setItem("kq_admin_key", key);
      document.open();
      document.write(html);
      document.close();
    });
  </script>
</body>
</html>`);
  }

  res.type("html").send(`<!doctype html>
<html lang="kk">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <meta name="robots" content="noindex, nofollow" />
  <title>KitapQor — Админ-панель</title>
  <style>
    body{font-family:Arial,sans-serif;margin:0;background:#f5efe6;color:#2b1d14}
    .wrap{max-width:1120px;margin:24px auto;padding:0 16px}
    .top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:20px}
    .card{background:#fffdf9;border:1px solid #dfd0bc;border-radius:14px;padding:18px;margin-bottom:18px}
    h1,h2{margin:0 0 12px;font-family:Georgia,serif}
    .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px}
    input,select,button{padding:9px 12px;border-radius:9px;border:1px solid #cbb7a0;font-size:14px}
    button{background:#5c3a21;color:#fff;border:none;cursor:pointer;font-weight:600}
    button.sec{background:#eadcca;color:#2b1d14;border:1px solid #cbb7a0}
    button.del{background:#8f2d2d}
    table{width:100%;border-collapse:collapse;font-size:14px}
    th,td{padding:9px;border-bottom:1px solid #eadcca;text-align:left;vertical-align:middle}
    .msg{margin-left:10px;font-weight:600;color:#5c3a21}
  </style>
</head>
<body>
  <div class="wrap">
    <div class="top">
      <h1>KitapQor Админ-панель</h1>
      <div>
        <input id="adminKey" type="password" placeholder="Admin кілтін енгізіңіз" autocomplete="off" />
        <button type="button" class="sec" onclick="toggleAdminKeyVis()">Көрсету</button>
        <button type="button" class="sec" onclick="clearAdminKey()">Тазалау</button>
        <button type="button" class="del" onclick="logoutAdmin()">Шығу</button>
        <a href="/" style="margin-left:10px;color:#5c3a21;font-weight:700">Сайтқа оралу</a>
      </div>
    </div>

    <div class="card">
      <h2>Жаңа кітап қосу</h2>
      <form id="addBookForm" class="grid">
        <input name="title" placeholder="Атауы" required />
        <input name="author" placeholder="Авторы" required />
        <select name="genre">
          <option>Классика</option><option>Тарих</option><option>Фантастика</option>
          <option>Психология</option><option>Ғылым</option>
        </select>
        <select name="language">
          <option>Қазақша</option><option>Орысша</option><option>Ағылшынша</option>
        </select>
        <input name="binding" placeholder="Мұқаба" value="Қатты мұқаба" required />
        <input name="price" type="number" placeholder="Бағасы (₸)" min="0" required />
        <input name="stock" type="number" placeholder="Қойма (дана)" min="0" required />
        <button type="submit">Қосу</button>
      </form>
      <span class="msg" id="bookMsg"></span>
    </div>

    <div class="card">
      <h2>Кітаптар қоймасы</h2>
      <table>
        <thead><tr><th>ID</th><th>Атауы</th><th>Автор</th><th>Баға</th><th>Қойма</th><th>Әрекет</th></tr></thead>
        <tbody id="booksBody"></tbody>
      </table>
    </div>

    <div class="card">
      <h2>Тапсырыстар мен мәртебесі</h2>
      <table>
        <thead><tr><th>Код</th><th>Клиент</th><th>Телефон</th><th>Сома</th><th>Мәртебе</th></tr></thead>
        <tbody id="ordersBody"></tbody>
      </table>
    </div>

    <div class="card">
      <h2>Соңғы пікірлер (модерация)</h2>
      <table>
        <thead><tr><th>ID</th><th>Кітап ID</th><th>Автор</th><th>Баға</th><th>Пікір</th><th>Өшіру</th></tr></thead>
        <tbody id="reviewsBody"></tbody>
      </table>
    </div>
  </div>
  <script>
const adminKeyEl = document.getElementById("adminKey");
const savedAdminKey = sessionStorage.getItem("kq_admin_key") || "";
if (savedAdminKey) adminKeyEl.value = savedAdminKey;

const headers = () => {
  const h = { "Content-Type": "application/json" };
  const key = adminKeyEl.value.trim();
  if (key) h["x-admin-key"] = key;
  return h;
};

let adminReloadTimer = null;
adminKeyEl.addEventListener("input", () => {
  const val = adminKeyEl.value.trim();
  if (val) {
    sessionStorage.setItem("kq_admin_key", val);
  } else {
    sessionStorage.removeItem("kq_admin_key");
  }
  clearTimeout(adminReloadTimer);
  adminReloadTimer = setTimeout(() => {
    loadAll();
  }, 250);
});

function toggleAdminKeyVis() {
  adminKeyEl.type = adminKeyEl.type === "password" ? "text" : "password";
}

function clearAdminKey() {
  adminKeyEl.value = "";
  sessionStorage.removeItem("kq_admin_key");
  loadAll();
}

async function logoutAdmin() {
  clearAdminKey();
  await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
  window.location.href = "/";
}

async function loadAll() {
  const [bRes, oRes, rRes] = await Promise.all([
    fetch("/api/books"),
    fetch("/api/orders", { headers: headers() }),
    fetch("/api/admin/reviews", { headers: headers() })
  ]);
  const bData = await bRes.json();

  document.getElementById("booksBody").innerHTML = (bData.books || []).map(b => \`
    <tr data-id="\${b.id}">
      <td>\${b.id}</td>
      <td>\${b.title}</td>
      <td>\${b.author}</td>
      <td><input class="p-in" type="number" value="\${b.price}" style="width:90px" /></td>
      <td><input class="s-in" type="number" value="\${b.stock}" style="width:70px" /></td>
      <td>
        <button class="sec" onclick="saveBook(\${b.id}, this)">Сақтау</button>
        <button class="del" onclick="delBook(\${b.id})">Өшіру</button>
      </td>
    </tr>
  \`).join("");

  if (oRes.ok) {
    const oData = await oRes.json();
    document.getElementById("ordersBody").innerHTML = (oData.orders || []).map(o => \`
      <tr>
        <td>\${o.order_code}</td>
        <td>\${o.customer_name}</td>
        <td>\${o.phone}</td>
        <td>\${o.total_amount} ₸</td>
        <td>
          <select onchange="setStatus(\${o.id}, this.value)">
            \${["Жаңа","Жинақталуда","Жеткізілуде","Аяқталды"].map(st =>
              \`<option \${o.status===st?"selected":""}>\${st}</option>\`
            ).join("")}
          </select>
        </td>
      </tr>
    \`).join("");
  } else {
    document.getElementById("ordersBody").innerHTML =
      \`<tr><td colspan="5">Тапсырыстарды көру үшін Admin кілті немесе админ аккаунты қажет.</td></tr>\`;
  }

  if (rRes.ok) {
    const rData = await rRes.json();
    document.getElementById("reviewsBody").innerHTML = (rData.reviews || []).map(r => \`
      <tr>
        <td>\${r.id}</td>
        <td>\${r.book_id}</td>
        <td>\${r.user_name}</td>
        <td>★\${r.rating}</td>
        <td>\${r.comment}</td>
        <td><button class="del" onclick="delReview(\${r.id})">Өшіру</button></td>
      </tr>
    \`).join("");
  } else {
    document.getElementById("reviewsBody").innerHTML =
      \`<tr><td colspan="6">Пікірлерді модерациялау үшін Admin кілті қажет.</td></tr>\`;
  }
}

async function saveBook(id, btn) {
  const tr = btn.closest("tr");
  const price = Number(tr.querySelector(".p-in").value);
  const stock = Number(tr.querySelector(".s-in").value);
  await fetch("/api/admin/books/" + id, {
    method: "PATCH", headers: headers(), body: JSON.stringify({ price, stock })
  });
  loadAll();
}

async function delBook(id) {
  await fetch("/api/admin/books/" + id, { method: "DELETE", headers: headers() });
  loadAll();
}

async function setStatus(id, status) {
  await fetch("/api/orders/" + id + "/status", {
    method: "PATCH", headers: headers(), body: JSON.stringify({ status })
  });
}

async function delReview(id) {
  await fetch("/api/admin/reviews/" + id, { method: "DELETE", headers: headers() });
  loadAll();
}

document.getElementById("addBookForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const body = Object.fromEntries(fd.entries());
  body.price = Number(body.price);
  body.stock = Number(body.stock);
  const res = await fetch("/api/admin/books", { method: "POST", headers: headers(), body: JSON.stringify(body) });
  const data = await res.json();
  document.getElementById("bookMsg").textContent = res.ok ? "Қосылды!" : (data.error || "Қате");
  if (res.ok) { e.target.reset(); loadAll(); }
});

loadAll();
  </script>
</body>
</html>`);
});

app.post("/api/admin/books", requireAdminApi, async (req, res) => {
  try {
    const title = String(req.body.title || "").trim();
    const author = String(req.body.author || "").trim();
    const genre = String(req.body.genre || "Классика").trim();
    const language = String(req.body.language || "Қазақша").trim();
    const binding = String(req.body.binding || "Қатты мұқаба").trim();
    const price = Number(req.body.price);
    const stock = Number(req.body.stock ?? 0);

    if (!title || !author || !Number.isFinite(price) || price < 0 || !Number.isFinite(stock) || stock < 0) {
      return res.status(400).json({ error: "Кітап өрістері дұрыс емес." });
    }

    const { rows } = await pool.query(
      `INSERT INTO books (title, author, genre, language, binding, price, stock)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *;`,
      [title, author, genre, language, binding, Math.round(price), Math.round(stock)]
    );
    res.status(201).json({ book: rows[0] });
  } catch (err) {
    res.status(500).json({ error: `Кітап қосу қатесі: ${err.message}` });
  }
});

app.patch("/api/admin/books/:id", requireAdminApi, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: "Қате book id" });

    const fields = [];
    const params = [];
    for (const key of ["title", "author", "genre", "language", "binding"]) {
      if (req.body[key] !== undefined) {
        params.push(String(req.body[key]).trim());
        fields.push(`${key} = $${params.length}`);
      }
    }
    if (req.body.price !== undefined) {
      params.push(Math.max(0, Math.round(Number(req.body.price))));
      fields.push(`price = $${params.length}`);
    }
    if (req.body.stock !== undefined) {
      params.push(Math.max(0, Math.round(Number(req.body.stock))));
      fields.push(`stock = $${params.length}`);
    }
    if (!fields.length) return res.status(400).json({ error: "Жаңартылатын өріс жоқ" });

    params.push(id);
    const { rows } = await pool.query(
      `UPDATE books SET ${fields.join(", ")} WHERE id = $${params.length} RETURNING *;`,
      params
    );
    if (!rows.length) return res.status(404).json({ error: "Кітап табылмады" });
    res.json({ book: rows[0] });
  } catch (err) {
    res.status(500).json({ error: `Кітап жаңарту қатесі: ${err.message}` });
  }
});

app.delete("/api/admin/books/:id", requireAdminApi, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: "Қате book id" });
    const deleted = await pool.query("DELETE FROM books WHERE id = $1 RETURNING id;", [id]);
    if (!deleted.rowCount) return res.status(404).json({ error: "Кітап табылмады" });
    res.json({ deletedId: id });
  } catch (err) {
    res.status(500).json({ error: `Кітап өшіру қатесі: ${err.message}` });
  }
});

app.get("/api/admin/reviews", requireAdminApi, async (_req, res) => {
  try {
    const { rows } = await pool.query("SELECT * FROM reviews ORDER BY created_at DESC, id DESC LIMIT 100;");
    res.json({ reviews: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/admin/reviews/:id", requireAdminApi, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: "Қате review id" });
    const deleted = await pool.query("DELETE FROM reviews WHERE id = $1 RETURNING id;", [id]);
    if (!deleted.rowCount) return res.status(404).json({ error: "Пікір табылмады" });
    res.json({ deletedId: id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/gemini", async (req, res) => {
  if (!GEMINI_KEY) {
    return res.status(500).json({ error: ".env файлында AI_API_KEY көрсетілмеген." });
  }

  try {
    const prompt = String(req.body?.prompt || "").trim();
    const requestedModel = String(req.body?.model || "").trim() || GEMINI_MODEL;

    if (!prompt) {
      return res.status(400).json({ error: "Сұрақ бос болмауы керек." });
    }

    const modelQueue = [requestedModel, GEMINI_MODEL, "gemini-2.5-flash"].filter(
      (v, idx, arr) => v && arr.indexOf(v) === idx
    );

    for (const modelName of modelQueue) {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        modelName
      )}:generateContent?key=${encodeURIComponent(GEMINI_KEY)}`;

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `Сен KitapQor онлайн кітап дүкенінің көмекшісісің. Қазақша нақты әрі қысқа жауап бер.\n\nСұрақ: ${prompt}`
                }
              ]
            }
          ]
        })
      });

      if (!response.ok) continue;
      const json = await response.json();
      const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text && text.trim()) {
        return res.json({ reply: text.trim(), model: modelName });
      }
    }

    return res.status(502).json({
      error: "Gemini API жауап қайтармады. API кілтін немесе модель атауын тексеріңіз."
    });
  } catch (err) {
    return res.status(500).json({ error: `Сервер қатесі: ${err.message}` });
  }
});

app.use((req, res) => {
  const indexCandidates = [
    path.join(ROOT_DIR, "public", "index.html"),
    path.join(ROOT_DIR, "index.html")
  ];
  for (const candidate of indexCandidates) {
    if (fs.existsSync(candidate)) {
      return res.sendFile(candidate);
    }
  }
  return res.status(404).send("index.html табылмады");
});

initDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`KitapQor (Express + PostgreSQL) іске қосылды -> http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("PostgreSQL инициализация қатесі:", err.message);
    process.exit(1);
  });