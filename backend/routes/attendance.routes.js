/**
 * routes/attendance.routes.js  — Absensi Karyawan
 * Role: semua role karyawan (check-in/out sendiri), superadmin & manager (lihat semua)
 */
const express = require('express');
const router = express.Router();
const { requireRole } = require('../middleware/auth.middleware');

const STUB = (label) => (req, res) => res.json({ message: `${label} — TODO implementasi` });

router.get('/',               requireRole('superadmin','keuangan','pemeliharaan','keamanan','kebersihan','fasilitas'), STUB('GET daftar absensi'));
router.post('/checkin',       STUB('POST check-in (simpan jam masuk)'));
router.post('/checkout',      STUB('POST check-out (simpan jam keluar)'));
router.get('/rekap',          requireRole('superadmin'), STUB('GET rekapitulasi bulanan'));
router.post('/manual',        requireRole('superadmin'), STUB('POST input absen manual'));

module.exports = router;
