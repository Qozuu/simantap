/**
 * routes/visitor.routes.js  — Log Tamu & QR Code
 */
const express = require('express');
const router = express.Router();
const { requireRole } = require('../middleware/auth.middleware');
const STUB = (label) => (req, res) => res.json({ message: `${label} — TODO` });

router.get('/',          requireRole('superadmin','keamanan'), STUB('GET log tamu'));
router.post('/',         requireRole('superadmin','keamanan'), STUB('POST daftarkan tamu baru'));
router.get('/:qrCode',   requireRole('superadmin','keamanan'), STUB('GET verifikasi QR Code'));
router.patch('/:id/exit',requireRole('superadmin','keamanan'), STUB('PATCH tandai tamu keluar'));

module.exports = router;
