/**
 * routes/ticket.routes.js
 * Endpoint Tiket Kerusakan / Pemeliharaan
 */

const express = require('express');
const router = express.Router();
const c = require('../controllers/ticket.controller');
const { requireRole } = require('../middleware/auth.middleware');

router.get('/',               c.getAll);
router.get('/:id',            c.getById);
router.post('/',              c.create);   // penghuni bisa buat tiket
router.patch('/:id/assign',   requireRole('superadmin','pemeliharaan'), c.assign);
router.patch('/:id/selesai',  requireRole('superadmin','pemeliharaan'), c.tandaiSelesai);

module.exports = router;
