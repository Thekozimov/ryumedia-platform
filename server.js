const express = require('express');
const path = require('path');
const mysql = require('mysql2');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// 🌐 RAILWAY MYSQL BAZASIGA ULANISH
// Railway taqdim etadigan MYSQL_URL havolsi orqali ulanamiz, agar u bo'lmasa lokal tekshiramiz
const DB_URL = process.env.MYSQL_URL || "mysql://root:password@localhost:3306/ryumedia";

const pool = mysql.createPool(DB_URL);

// Baza ichida 'animelar' jadvali borligini tekshirish va yo'q bo'lsa avtomat yaratish
pool.query(`
  CREATE TABLE IF NOT EXISTS animelar (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    episodes INT DEFAULT 0,
    poster TEXT,
    video TEXT
  )
`, function (err) {
    if (err) {
        console.error("MySQL jadvalini yaratishda xatolik:", err.message);
    } else {
        console.log("MySQL 'animelar' jadvali muvaffaqiyatli tekshirildi/yaratildi!");
    }
});

// -------------------------------------------------------------------
// 📡 API ENDPOINTS (Railway MySQL Database Logic)
// -------------------------------------------------------------------

// 1. Yangi Anime Qo'shish Route
app.post('/api/admin/upload', function (req, res) {
    const title = req.body.title;
    const episodes = parseInt(req.body.episodes) || 0;
    const poster = req.body.poster;
    const video = req.body.video;

    const sql = "INSERT INTO animelar (title, episodes, poster, video) VALUES (?, ?, ?, ?)";
    pool.query(sql, [title, episodes, poster, video], function (err, result) {
        if (err) {
            console.error("Bazaga yozishda xatolik:", err.message);
            return res.status(500).send("Xatolik yuz berdi");
        }
        console.log("Yangi anime MySQL-ga qo'shildi:", title);
        res.redirect('/admin/index.html');
    });
});

// 2. Animeni Tahrirlash (Edit) Route
app.post('/api/admin/edit', function (req, res) {
    const animeId = req.body.animeId;
    const title = req.body.title;
    const episodes = parseInt(req.body.episodes) || 0;
    const poster = req.body.poster;
    const video = req.body.video;

    const sql = "UPDATE animelar SET title = ?, episodes = ?, poster = ?, video = ? WHERE id = ?";
    pool.query(sql, [title, episodes, poster, video, animeId], function (err, result) {
        if (err) return res.status(500).send("Tahrirlashda xatolik");
        console.log("Anime ma'lumotlari yangilandi. ID:", animeId);
        res.redirect('/admin/index.html');
    });
});

// 3. Animeni O'chirish (Delete) Route
app.post('/api/admin/delete/:id', function (req, res) {
    const animeId = req.params.id;

    const sql = "DELETE FROM animelar WHERE id = ?";
    pool.query(sql, [animeId], function (err, result) {
        if (err) return res.status(500).json({ success: false });
        res.status(200).json({ success: true, message: "Anime bazadan o'chirildi." });
    });
});

// 4. Barcha Animelar Ro'yxatini Olish (Frontend uchun)
app.get('/api/anime', function (req, res) {
    pool.query("SELECT * FROM animelar", function (err, rows) {
        if (err) return res.json([]);
        res.json(rows);
    });
});

// Serverni ishga tushirish
app.listen(PORT, function () {
    console.log(`RYUMEDIA serveri Railway muhitida muvaffaqiyatli ishga tushdi!`);
    console.log(`Manzil: http://localhost:${PORT}`);
});