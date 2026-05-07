/**
 * routes/billing.routes.js
 * Endpoint E-Billing / IPL
 */

const express = require('express');
const router = express.Router();
const c = require('../controllers/billing.controller');
const { requireRole } = require('../middleware/auth.middleware');

// Semua role yang diizinkan bisa lihat (filter di controller)
router.get('/',                         c.getAll);
router.get('/:id',                      c.getById);
router.patch('/:id/konfirmasi',         requireRole('superadmin','keuangan'), c.konfirmasi);
router.post('/generate',                requireRole('superadmin','keuangan'), c.generateBulanan);

module.exports = router;
