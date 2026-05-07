/**
 * routes/unit.routes.js  — Data Unit Apartemen
 * Role: superadmin (CRUD), penghuni (GET unit sendiri)
 */
const express = require('express');
const router = express.Router();
const { requireRole } = require('../middleware/auth.middleware');

// TODO: Buat controllers/unit.controller.js
router.get('/',         (req, res) => res.json({ message: 'GET semua unit — TODO implementasi' }));
router.get('/:id',      (req, res) => res.json({ message: `GET unit ${req.params.id} — TODO` }));
router.post('/',        requireRole('superadmin'), (req, res) => res.json({ message: 'POST unit — TODO' }));
router.patch('/:id',    requireRole('superadmin'), (req, res) => res.json({ message: 'PATCH unit — TODO' }));
router.delete('/:id',   requireRole('superadmin'), (req, res) => res.json({ message: 'DELETE unit — TODO' }));

module.exports = router;
