/**
 * routes/user.routes.js
 * Endpoint manajemen penghuni & verifikasi akun
 */

const express = require('express');
const router = express.Router();
const c = require('../controllers/user.controller');
const { requireRole } = require('../middleware/auth.middleware');

// Penghuni
router.get('/penghuni',           requireRole('superadmin','keuangan'), c.getPenghuni);
router.get('/penghuni/:id',       c.getPenghuniById);
router.post('/penghuni',          requireRole('superadmin'), c.createPenghuni);
router.patch('/penghuni/:id',     c.updatePenghuni);

// Verifikasi akun baru
router.get('/verifikasi',                   requireRole('superadmin'), c.getVerifikasi);
router.patch('/verifikasi/:id/setujui',     requireRole('superadmin'), c.setujuiAkun);
router.patch('/verifikasi/:id/tolak',       requireRole('superadmin'), c.tolakAkun);

module.exports = router;
