/**
 * routes/tower.routes.js  — Data Tower/Gedung
 */
const express = require('express');
const router = express.Router();
const { requireRole } = require('../middleware/auth.middleware');

// TODO: Buat controllers/tower.controller.js
router.get('/',       (req, res) => res.json({ data: [
  { id: 'A', nama: 'Tower A', lantai: 20, totalUnit: 160, unitTerisi: 152 },
  { id: 'B', nama: 'Tower B', lantai: 18, totalUnit: 144, unitTerisi: 137 },
  { id: 'C', nama: 'Tower C', lantai: 17, totalUnit: 136, unitTerisi: 123 },
]}));
router.post('/',      requireRole('superadmin'), (req, res) => res.json({ message: 'POST tower — TODO' }));
router.patch('/:id',  requireRole('superadmin'), (req, res) => res.json({ message: 'PATCH tower — TODO' }));

module.exports = router;
