/**
 * routes/facility.routes.js  — Fasilitas Apartemen & Reservasi
 * Role: superadmin, fasilitas (kelola), penghuni (reservasi)
 */
const express = require('express');
const router = express.Router();
const { requireRole } = require('../middleware/auth.middleware');

// TODO: Buat controllers/facility.controller.js
const STUB = (label) => (req, res) => res.json({ message: `${label} — TODO implementasi` });

router.get('/',                    STUB('GET daftar fasilitas'));
router.post('/',                   requireRole('superadmin','fasilitas'), STUB('POST tambah fasilitas'));
router.patch('/:id',               requireRole('superadmin','fasilitas'), STUB('PATCH edit fasilitas'));
router.post('/:id/reservasi',      STUB('POST buat reservasi'));             // penghuni bisa
router.get('/reservasi',           requireRole('superadmin','fasilitas','keuangan'), STUB('GET semua reservasi'));
router.patch('/reservasi/:id/konfirmasi', requireRole('superadmin','fasilitas'), STUB('PATCH konfirmasi reservasi'));

module.exports = router;
