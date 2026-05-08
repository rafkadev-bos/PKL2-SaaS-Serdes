const express = require('express'); // import express framework buat bikin server
const cors = require('cors'); // import cors buat ngizinin request dari domain lain, biar frontend bisa akses backend
const db = require('./db'); // import db yang udah kita buat di db.js, buat koneksi ke database MySQL
const app = express(); // buat inisialisasi aplikasi express, yang nantinya kita pake buat bikin route dan handle request

app.use(cors()); // menggunakan middleware cors, biar server kita bisa nerima request dari domain lain (misalnya frontend yang jalan di localhost:3000)
app.use(express.json()); // membaca data dari express.json

// endpooint get /siswa
app.get('/siswa', (req, res) => {
    const sql = `
    SELECT
    siswa.nama,
    perusahaan.nama_perusahaan,
    pembimbing.nama_pembimbing
    
    FROM siswa
    
    JOIN perusahaan
    ON siswa.perusahaan_id = perusahaan.id

    JOIN pembimbing
    ON siswa.pembimbing_id = pembimbing.id
    `;

    // menjalankan query ke database
    db.query(sql, (error, result) => {
        if(error) {
            return res.json(error);
        }

        res.json(result); // kalau berhasil. kirim datanya ke frontend/postman
        });
});

// jalanin servernya di port 3000
app.listen(3000, () => {
    console.log('Server running di http://localhost:3000');
});
