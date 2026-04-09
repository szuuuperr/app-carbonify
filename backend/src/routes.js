const express = require("express");
const multer = require("multer");
const { body, validationResult } = require("express-validator");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("./db");
const { cloudinary, isCloudinaryConfigured } = require("./cloudinary");
const config = require("./config");

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

function toBool(v) {
  return Number(v) === 1;
}

function jsonOrNull(value) {
  if (!value) return null;
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

function createAccessToken(user) {
  return jwt.sign(
    {
      userId: user.id,
      email: user.email,
      role: user.role,
    },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn }
  );
}

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : null;
  if (!token) return res.status(401).json({ message: "Access token required" });

  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    req.user = decoded;
    next();
  } catch (err) {
    if (err instanceof jwt.TokenExpiredError) {
      return res.status(401).json({ message: "Token expired", code: "TOKEN_EXPIRED" });
    }
    if (err instanceof jwt.JsonWebTokenError) {
      return res.status(403).json({ message: "Invalid token", code: "TOKEN_INVALID" });
    }
    return res.status(500).json({ message: "Token verification failed" });
  }
}

router.get("/health", (_req, res) => {
  res.json({ ok: true, db: "sqlite" });
});

router.post(
  "/auth/register",
  [
    body("name").isString().notEmpty(),
    body("email").isEmail(),
    body("password").isString().isLength({ min: 8 }),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });

    const { name, email, password, businessName, businessType, location } = req.body;
    const normalizedEmail = email.toLowerCase();
    const exists = db.prepare("SELECT id FROM users WHERE email = ?").get(normalizedEmail);
    if (exists) return res.status(409).json({ message: "Email already used" });

    const passwordHash = await bcrypt.hash(password, 10);
    const result = db
      .prepare(
        `INSERT INTO users(name,email,password_hash,business_name,business_type,location)
         VALUES(?,?,?,?,?,?)`
      )
      .run(
        name,
        normalizedEmail,
        passwordHash,
        businessName || null,
        businessType || null,
        location || null
      );

    const user = db
      .prepare(
        "SELECT id,name,email,avatar_url,role,business_name,business_type,location,created_at,updated_at FROM users WHERE id = ?"
      )
      .get(result.lastInsertRowid);

    const accessToken = createAccessToken(user);
    res.status(201).json({ user, accessToken, tokenType: "Bearer" });
  }
);

router.post(
  "/auth/login",
  [body("email").isEmail(), body("password").isString().notEmpty()],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });

    const { email, password } = req.body;
    const user = db
      .prepare(
        `SELECT id,name,email,password_hash,avatar_url,role,business_name,business_type,location,created_at,updated_at
         FROM users
         WHERE email = ?`
      )
      .get(email.toLowerCase());
    if (!user || !user.password_hash) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const matched = await bcrypt.compare(password, user.password_hash);
    if (!matched) return res.status(401).json({ message: "Invalid credentials" });

    const accessToken = createAccessToken(user);
    delete user.password_hash;
    res.json({ user, accessToken, tokenType: "Bearer" });
  }
);

router.get("/auth/me", authMiddleware, (req, res) => {
  const user = db
    .prepare(
      `SELECT id,name,email,avatar_url,role,business_name,business_type,location,created_at,updated_at
       FROM users WHERE id = ?`
    )
    .get(req.user.userId);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});

router.post(
  "/users",
  [body("name").isString().notEmpty(), body("email").isEmail()],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });
    const { name, email, passwordHash, avatarUrl, businessName, businessType, location } =
      req.body;
    try {
      const result = db
        .prepare(
          `INSERT INTO users(name,email,password_hash,avatar_url,business_name,business_type,location)
           VALUES(?,?,?,?,?,?,?)`
        )
        .run(
          name,
          email.toLowerCase(),
          passwordHash || null,
          avatarUrl || "",
          businessName || null,
          businessType || null,
          location || null
        );
      const user = db.prepare("SELECT * FROM users WHERE id = ?").get(result.lastInsertRowid);
      res.status(201).json(user);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
);

router.get("/users/:id", (req, res) => {
  const user = db.prepare("SELECT * FROM users WHERE id = ?").get(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});

router.post(
  "/emission-records",
  [
    body("userId").isInt(),
    body("source").isIn(["scan", "manual"]),
    body("category").isString().notEmpty(),
    body("amount").isNumeric(),
    body("unit").isString().notEmpty(),
    body("co2eKg").isNumeric(),
    body("type").isIn(["saved", "produced"]),
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });

    const {
      userId,
      source,
      category,
      amount,
      unit,
      co2eKg,
      type,
      description,
      scanImageUrl,
      scanRawData,
      recordedAt,
    } = req.body;

    const result = db
      .prepare(
        `INSERT INTO emission_records(user_id,source,category,amount,unit,co2e_kg,type,description,scan_image_url,scan_raw_data,recorded_at)
         VALUES(?,?,?,?,?,?,?,?,?,?,?)`
      )
      .run(
        userId,
        source,
        category,
        amount,
        unit,
        co2eKg,
        type,
        description || null,
        scanImageUrl || null,
        scanRawData ? JSON.stringify(scanRawData) : null,
        recordedAt || new Date().toISOString()
      );

    const created = db
      .prepare("SELECT * FROM emission_records WHERE id = ?")
      .get(result.lastInsertRowid);
    created.scan_raw_data = jsonOrNull(created.scan_raw_data);
    res.status(201).json(created);
  }
);

router.get("/emission-records", (req, res) => {
  const { userId, limit = 50 } = req.query;
  if (!userId) return res.status(400).json({ message: "userId is required" });
  const rows = db
    .prepare(
      `SELECT * FROM emission_records
       WHERE user_id = ?
       ORDER BY recorded_at DESC
       LIMIT ?`
    )
    .all(userId, Number(limit));
  rows.forEach((r) => {
    r.scan_raw_data = jsonOrNull(r.scan_raw_data);
  });
  res.json(rows);
});

router.get("/analytics/monthly-summary", (req, res) => {
  const { userId, year, month } = req.query;
  if (!userId || !year || !month) {
    return res.status(400).json({ message: "userId, year, month wajib diisi" });
  }

  const start = new Date(Number(year), Number(month) - 1, 1).toISOString();
  const end = new Date(Number(year), Number(month), 0, 23, 59, 59).toISOString();

  const row = db
    .prepare(
      `SELECT
         COALESCE(SUM(co2e_kg),0) AS totalCo2e,
         COALESCE(SUM(CASE WHEN type='saved' THEN co2e_kg ELSE 0 END),0) AS totalSaved,
         COALESCE(SUM(CASE WHEN type='produced' THEN co2e_kg ELSE 0 END),0) AS totalProduced
       FROM emission_records
       WHERE user_id = ? AND recorded_at >= ? AND recorded_at <= ?`
    )
    .get(userId, start, end);

  res.json(row);
});

router.get("/analytics/by-category", (req, res) => {
  const { userId, year, month } = req.query;
  if (!userId || !year || !month) {
    return res.status(400).json({ message: "userId, year, month wajib diisi" });
  }
  const start = new Date(Number(year), Number(month) - 1, 1).toISOString();
  const rows = db
    .prepare(
      `SELECT category, COALESCE(SUM(co2e_kg),0) as totalKg
       FROM emission_records
       WHERE user_id = ? AND recorded_at >= ?
       GROUP BY category
       ORDER BY totalKg DESC`
    )
    .all(userId, start);
  res.json(rows);
});

router.get("/user-target/current", (req, res) => {
  const { userId, year, month } = req.query;
  if (!userId || !year || !month) {
    return res.status(400).json({ message: "userId, year, month wajib diisi" });
  }
  const target = db
    .prepare(
      `SELECT * FROM user_targets
       WHERE user_id = ? AND year = ? AND month = ?
       LIMIT 1`
    )
    .get(userId, year, month);
  if (!target) return res.json(null);
  res.json(target);
});

router.get("/community-posts", (req, res) => {
  const rows = db
    .prepare(
      `SELECT p.*, u.name as author_name, u.avatar_url as author_avatar
       FROM community_posts p
       JOIN users u ON p.author_id = u.id
       WHERE p.visibility = 'public'
       ORDER BY p.created_at DESC`
    )
    .all();
  rows.forEach((r) => {
    r.is_featured = toBool(r.is_featured);
    r.tags = jsonOrNull(r.tags) || [];
  });
  res.json(rows);
});

router.post(
  "/community-posts",
  authMiddleware,
  [body("content").isString().notEmpty()],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });
    const { content, imageUrl, visibility = "public", tags = [] } = req.body;
    const authorId = req.user.userId;
    const result = db
      .prepare(
        `INSERT INTO community_posts(author_id,content,image_url,visibility,tags)
         VALUES(?,?,?,?,?)`
      )
      .run(authorId, content, imageUrl || null, visibility, JSON.stringify(tags));
    const created = db
      .prepare("SELECT * FROM community_posts WHERE id = ?")
      .get(result.lastInsertRowid);
    const user = db.prepare("SELECT name, avatar_url FROM users WHERE id = ?").get(authorId);
    created.author_name = user?.name || 'Unknown';
    created.author_avatar = user?.avatar_url || '';
    created.is_featured = toBool(created.is_featured);
    created.tags = jsonOrNull(created.tags) || [];
    res.status(201).json(created);
  }
);

router.get("/articles", (_req, res) => {
  const rows = db
    .prepare("SELECT * FROM articles WHERE is_published = 1 ORDER BY published_at DESC, created_at DESC")
    .all();
  rows.forEach((r) => (r.is_published = toBool(r.is_published)));
  res.json(rows);
});

router.get("/videos", (_req, res) => {
  const rows = db
    .prepare("SELECT * FROM videos WHERE is_published = 1 ORDER BY published_at DESC, created_at DESC")
    .all();
  rows.forEach((r) => (r.is_published = toBool(r.is_published)));
  res.json(rows);
});

router.get("/news", (_req, res) => {
  const rows = db
    .prepare("SELECT * FROM news WHERE is_published = 1 ORDER BY published_at DESC, created_at DESC")
    .all();
  rows.forEach((r) => (r.is_published = toBool(r.is_published)));
  res.json(rows);
});

router.get("/emission-factors", (req, res) => {
  const { q, category } = req.query;
  if (q) {
    const rows = db
      .prepare(
        `SELECT * FROM emission_factors WHERE name LIKE ? ORDER BY name ASC LIMIT 100`
      )
      .all(`%${q}%`);
    return res.json(rows);
  }
  if (category) {
    const rows = db
      .prepare(`SELECT * FROM emission_factors WHERE category = ? ORDER BY name ASC`)
      .all(category);
    return res.json(rows);
  }
  return res.json(db.prepare("SELECT * FROM emission_factors ORDER BY name ASC").all());
});

router.get("/notifications", (req, res) => {
  const { userId } = req.query;
  if (!userId) return res.status(400).json({ message: "userId is required" });
  const rows = db
    .prepare(
      `SELECT * FROM notifications WHERE user_id = ? ORDER BY is_read ASC, created_at DESC`
    )
    .all(userId);
  rows.forEach((r) => {
    r.is_read = toBool(r.is_read);
    r.metadata = jsonOrNull(r.metadata);
  });
  res.json(rows);
});

router.patch("/notifications/read-all", [body("userId").isInt()], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });
  const { userId } = req.body;
  db.prepare("UPDATE notifications SET is_read = 1 WHERE user_id = ?").run(userId);
  res.json({ success: true });
});

router.get("/green-tips/active", (_req, res) => {
  const tip = db
    .prepare(
      `SELECT gt.*, a.title as article_title
       FROM green_tips gt
       LEFT JOIN articles a ON gt.linked_article_id = a.id
       WHERE gt.is_active = 1
       ORDER BY gt.updated_at DESC
       LIMIT 1`
    )
    .get();
  if (!tip) return res.json(null);
  tip.is_active = toBool(tip.is_active);
  res.json(tip);
});

router.get("/facts/active", (_req, res) => {
  const facts = db.prepare("SELECT * FROM facts WHERE is_active = 1 ORDER BY updated_at DESC").all();
  facts.forEach((f) => (f.is_active = toBool(f.is_active)));
  res.json(facts);
});

router.post("/upload/image", upload.single("image"), async (req, res) => {
  if (!req.file) return res.status(400).json({ message: "image file is required" });
  if (!isCloudinaryConfigured()) {
    return res.status(500).json({
      message: "Cloudinary belum dikonfigurasi. Isi CLOUDINARY_CLOUD_NAME/API_KEY/API_SECRET",
    });
  }
  try {
    const dataUri = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;
    const result = await cloudinary.uploader.upload(dataUri, {
      folder: "carbonify",
      resource_type: "image",
    });
    res.json({
      url: result.secure_url,
      publicId: result.public_id,
      width: result.width,
      height: result.height,
      format: result.format,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
