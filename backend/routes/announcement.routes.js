/**
 * routes/announcement.routes.js  — Pengumuman & Pusat Informasi
 */
const express = require('express');
const router = express.Router();
const { requireRole } = require('../middleware/auth.middleware');
const STUB = (label) => (req, res) => res.json({ message: `${label} — TODO` });

router.get('/',              STUB('GET semua pengumuman'));     // semua role bisa baca
router.post('/',             requireRole('superadmin'), STUB('POST buat pengumuman'));
router.patch('/:id',         requireRole('superadmin'), STUB('PATCH edit pengumuman'));
router.delete('/:id',        requireRole('superadmin'), STUB('DELETE arsip pengumuman'));
router.post('/broadcast',    requireRole('superadmin','keamanan'), STUB('POST broadcast pesan darurat'));

module.exports = router;
