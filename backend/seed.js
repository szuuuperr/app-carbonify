require("dotenv").config();
const bcrypt = require("bcryptjs");
const db = require("./src/db");

async function runSeed() {
  // Use current time for fresh timestamps
  const now = new Date();
  const nowStr = now.toISOString();
  // 2 hours ago for recent posts
  const recentDate = new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString();
  // 5 hours ago
  const olderDate = new Date(now.getTime() - 5 * 60 * 60 * 1000).toISOString();
  // 1 day ago
  const yesterdayDate = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();
  
  const defaultHash = await bcrypt.hash("Password123!", 10);

  const users = [
    {
      name: "M. Rizal",
      email: "rizal@carbonify.id",
      avatar: "https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg",
      businessName: "Kopi Rizal",
      businessType: "Kedai Kopi",
      location: "Bandung",
    },
    {
      name: "Siti Nur",
      email: "siti@carbonify.id",
      avatar: "https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg",
      businessName: "Warung Hijau",
      businessType: "Kuliner",
      location: "Yogyakarta",
    },
    {
      name: "Andi Pratama",
      email: "andi@carbonify.id",
      avatar: "https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg",
      businessName: "Butik Eco-Chic",
      businessType: "Fashion",
      location: "Jakarta",
    },
  ];

  const insertUser = db.prepare(`
    INSERT OR IGNORE INTO users
    (name, email, password_hash, avatar_url, business_name, business_type, location, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  users.forEach((u) => {
    insertUser.run(
      u.name,
      u.email,
      defaultHash,
      u.avatar,
      u.businessName,
      u.businessType,
      u.location,
      nowStr,
      nowStr
    );
  });

  const allUsers = db.prepare("SELECT id, email FROM users WHERE email IN (?, ?, ?)").all(
    users[0].email,
    users[1].email,
    users[2].email
  );

  const userMap = Object.fromEntries(allUsers.map((u) => [u.email, u.id]));
  const rizalId = userMap["rizal@carbonify.id"];
  const sitiId = userMap["siti@carbonify.id"];
  const andiId = userMap["andi@carbonify.id"];

  const clearSql = `
    DELETE FROM post_likes;
    DELETE FROM post_comments;
    DELETE FROM community_posts;
    DELETE FROM notifications;
    DELETE FROM emission_records;
    DELETE FROM user_targets;
    DELETE FROM green_tips;
    DELETE FROM facts;
    DELETE FROM articles;
    DELETE FROM videos;
    DELETE FROM news;
    DELETE FROM emission_factors;
  `;
  db.exec(clearSql);

  const insertTarget = db.prepare(`
    INSERT INTO user_targets
    (user_id, month, year, target_co2e_kg, reduction_percent, status, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  insertTarget.run(rizalId, 4, 2026, 140, 10, "active", nowStr, nowStr);
  insertTarget.run(sitiId, 4, 2026, 110, 12, "active", nowStr, nowStr);
  insertTarget.run(andiId, 4, 2026, 95, 8, "active", nowStr, nowStr);

  const insertEmission = db.prepare(`
    INSERT INTO emission_records
    (user_id, source, category, amount, unit, co2e_kg, type, description, scan_image_url, scan_raw_data, recorded_at, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const rizalEmissions = [
    ["manual", "listrik", 48, "kWh", 39.2, "produced", "Pemakaian listrik harian kedai", null, null, "2026-04-07T10:00:00.000Z"],
    ["manual", "sampah", 6, "kg", 5.7, "produced", "Sampah campuran operasional", null, null, "2026-04-08T10:00:00.000Z"],
    ["scan", "bahan_bakar", 12, "liter", 27.7, "produced", "Isi bensin motor operasional", "https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg", JSON.stringify({ transactionType: "Bensin", transactionDetail: "SPBU", estimation: "12 liter" }), "2026-04-09T10:00:00.000Z"],
    ["manual", "transportasi", 1, "trip", 2.1, "saved", "Naik KRL untuk distribusi", null, null, "2026-04-10T10:00:00.000Z"],
  ];

  rizalEmissions.forEach((e) =>
    insertEmission.run(
      rizalId,
      e[0],
      e[1],
      e[2],
      e[3],
      e[4],
      e[5],
      e[6],
      e[7],
      e[8],
      e[9],
      nowStr,
      nowStr
    )
  );

  const insertPost = db.prepare(`
    INSERT INTO community_posts
    (author_id, content, image_url, visibility, like_count, comment_count, is_featured, tags, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const p1 = insertPost.run(
    rizalId,
    "Hari ini mulai pilah sampah organik di kedai. Ternyata lebih gampang dari yang dibayangkan!",
    "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=1200&auto=format&fit=crop",
    "public",
    4,
    2,
    1,
    JSON.stringify(["#Sampah", "#UMKMHijau"]),
    nowStr,
    nowStr
  ).lastInsertRowid;

  const p2 = insertPost.run(
    sitiId,
    "Ganti lampu ke LED di warung, tagihan listrik turun lumayan.",
    null,
    "public",
    3,
    1,
    0,
    JSON.stringify(["#HematEnergi"]),
    recentDate,
    recentDate
  ).lastInsertRowid;

  const p3 = insertPost.run(
    andiId,
    "Baru saja panen tomat organik dari rooftop. Hasilnya memuaskan! Siapa yang mau mencoba farming di rooftop juga?",
    "https://images.unsplash.com/photo-1592921870789-04563d55041c?q=80&w=1200&auto=format&fit=crop",
    "public",
    8,
    3,
    0,
    JSON.stringify(["#UrbanFarming", "#Organik"]),
    olderDate,
    olderDate
  ).lastInsertRowid;

  const p4 = insertPost.run(
    sitiId,
    "Minggu lalu mencoba composter sederhana dari ember. Sekarang sudah penuh, siap jadi pupuk untuk tanaman di depan toko.",
    null,
    "public",
    5,
    1,
    0,
    JSON.stringify(["#Komposting", "#ZeroWaste"]),
    yesterdayDate,
    yesterdayDate
  ).lastInsertRowid;

  db.prepare(
    `INSERT INTO post_likes(post_id, user_id, created_at) VALUES (?, ?, ?)`
  ).run(Number(p1), sitiId, nowStr);
  db.prepare(
    `INSERT INTO post_likes(post_id, user_id, created_at) VALUES (?, ?, ?)`
  ).run(Number(p1), andiId, nowStr);
  db.prepare(
    `INSERT INTO post_comments(post_id, user_id, content, created_at, updated_at) VALUES (?, ?, ?, ?, ?)`
  ).run(Number(p1), andiId, "Keren, mau coba juga di toko saya.", nowStr, nowStr);
  db.prepare(
    `INSERT INTO post_comments(post_id, user_id, content, created_at, updated_at) VALUES (?, ?, ?, ?, ?)`
  ).run(Number(p2), rizalId, "Setuju, LED sangat ngaruh.", nowStr, nowStr);

  const insertArticle = db.prepare(`
    INSERT INTO articles
    (title, category, category_color, image_url, content, read_time_minutes, author_name, is_published, published_at, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const a1 = insertArticle.run(
    "10 Cara Mengurangi Limbah di Kantor Mikro",
    "Tips Kantor",
    "#006B0A",
    "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop",
    "Mulai dari pemilahan sampah, pembelian bahan baku seperlunya, hingga audit limbah mingguan.",
    4,
    "Admin Carbonify",
    1,
    nowStr,
    nowStr,
    nowStr
  ).lastInsertRowid;

  insertArticle.run(
    "Peluang Bisnis dari Olahan Sampah Plastik",
    "Ekonomi Sirkular",
    "#2E7D32",
    "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?q=80&w=1200&auto=format&fit=crop",
    "UMKM bisa menghasilkan produk baru dari limbah plastik dengan modal yang terjangkau.",
    5,
    "Admin Carbonify",
    1,
    nowStr,
    nowStr,
    nowStr
  );

  const insertVideo = db.prepare(`
    INSERT INTO videos
    (title, category, duration, thumbnail_url, video_url, channel_name, channel_avatar_url, description, view_count, like_count, dislike_count, is_published, published_at, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insertVideo.run(
    "Cara Mengelola Limbah Plastik Menjadi Produk Bernilai",
    "Edukasi",
    "10:45",
    "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=1200&auto=format&fit=crop",
    "https://example.com/videos/limbah-plastik",
    "Carbonify Academy",
    "https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg",
    "Panduan praktis untuk UMKM memulai pengelolaan limbah plastik.",
    12000,
    680,
    20,
    1,
    nowStr,
    nowStr,
    nowStr
  );

  insertVideo.run(
    "Transformasi Energi Hijau untuk UMKM",
    "Bisnis",
    "08:20",
    "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1200&auto=format&fit=crop",
    "https://example.com/videos/energi-hijau",
    "Carbonify Academy",
    "https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg",
    "Strategi efisiensi energi yang mudah diterapkan.",
    8500,
    510,
    15,
    1,
    nowStr,
    nowStr,
    nowStr
  );

  const insertNews = db.prepare(`
    INSERT INTO news
    (title, category, image_url, content, read_time_minutes, source_url, source_name, is_published, published_at, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insertNews.run(
    "KLHK Rilis Target Penurunan Emisi Gas Rumah Kaca Terbaru",
    "Kebijakan",
    "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1200&auto=format&fit=crop",
    "Pemerintah memperbarui target emisi nasional dengan fokus sektor energi dan transportasi.",
    3,
    "https://example.com/news/klhk-target",
    "KLHK",
    1,
    nowStr,
    nowStr,
    nowStr
  );

  insertNews.run(
    "5 Cara Mudah Mengurangi Jejak Karbon dari Makanan",
    "Gaya Hidup",
    "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200&auto=format&fit=crop",
    "Langkah sederhana dari memilih bahan lokal hingga mengurangi food waste.",
    4,
    "https://example.com/news/makanan",
    "Eco Media",
    1,
    nowStr,
    nowStr,
    nowStr
  );

  const insertFactor = db.prepare(`
    INSERT INTO emission_factors
    (name, category, sector, icon, value, unit, source_unit, source, source_url, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insertFactor.run(
    "Bensin (Gasoline)",
    "bahan_bakar",
    "Sektor Transportasi",
    "local_gas_station",
    2.31,
    "kg CO2e / LITER",
    "LITER",
    "KLHK",
    "https://example.com/klhk/faktor-emisi",
    nowStr,
    nowStr
  );
  insertFactor.run(
    "Listrik PLN",
    "energi_gas",
    "Sektor Energi",
    "bolt",
    0.82,
    "kg CO2e / kWh",
    "kWh",
    "KLHK",
    "https://example.com/klhk/faktor-emisi",
    nowStr,
    nowStr
  );
  insertFactor.run(
    "Limbah Organik",
    "limbah",
    "Sektor Limbah",
    "delete",
    0.95,
    "kg CO2e / kg",
    "kg",
    "KLHK",
    "https://example.com/klhk/faktor-emisi",
    nowStr,
    nowStr
  );

  const insertNotif = db.prepare(`
    INSERT INTO notifications
    (user_id, type, title, description, icon, icon_color, is_read, metadata, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insertNotif.run(
    rizalId,
    "achievement",
    "Sukses Mengurangi Karbon!",
    "Kamu telah menghemat 2kg CO2e dengan transportasi umum.",
    "directions_bus",
    "#2E7D32",
    0,
    JSON.stringify({ recordId: 1 }),
    nowStr
  );
  insertNotif.run(
    rizalId,
    "social",
    "Post Anda Disukai",
    "Siti dan Andi menyukai post komunitasmu.",
    "favorite",
    "#C62828",
    1,
    JSON.stringify({ postId: Number(p1) }),
    nowStr
  );

  db.prepare(
    `INSERT INTO green_tips
     (title, description, icon, linked_article_id, is_active, start_date, end_date, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    "Ubah Ampas Kopi Jadi Cuan & Pupuk",
    "Ampas kopi bisa dijadikan kompos atau media tanam untuk urban farming.",
    "eco",
    Number(a1),
    1,
    "2026-04-01T00:00:00.000Z",
    "2026-04-30T23:59:59.000Z",
    nowStr,
    nowStr
  );

  const insertFact = db.prepare(`
    INSERT INTO facts
    (icon, bg_icon, value, description, background_color, text_color, is_active, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  insertFact.run(
    "eco",
    "park",
    "22kg",
    "1 pohon dewasa menyerap sekitar 22kg CO2 per tahun.",
    "#E7F9E7",
    "#0B3D0B",
    1,
    nowStr,
    nowStr
  );
  insertFact.run(
    "bolt",
    "lightbulb",
    "30%",
    "Efisiensi energi bisa menurunkan biaya operasional UMKM hingga 30%.",
    "#FFF5E6",
    "#663C00",
    1,
    nowStr,
    nowStr
  );

  console.log("Seed selesai.");
  console.log(`Users: ${allUsers.length} (target 3)`);
  console.log("Password default semua user: Password123!");
  console.log("Data utama berhasil diisi.");
}

runSeed();
