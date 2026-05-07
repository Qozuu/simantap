/**
 * routes/report.routes.js  — Laporan Keuangan & Statistik
 */
const express = require('express');
const router = express.Router();
const { requireRole } = require('../middleware/auth.middleware');
const STUB = (label) => (req, res) => res.json({ message: `${label} — TODO` });

router.get('/keuangan',    requireRole('superadmin','keuangan'), STUB('GET laporan keuangan'));
router.get('/pengeluaran', requireRole('superadmin','keuangan'), STUB('GET laporan pengeluaran'));
router.get('/statistik',   requireRole('superadmin'), STUB('GET data grafik monitoring'));
router.get('/audit-log',   requireRole('superadmin'), STUB('GET audit log aktivitas admin'));
router.get('/export',      requireRole('superadmin','keuangan'), STUB('GET export Excel/PDF'));

module.exports = router;
