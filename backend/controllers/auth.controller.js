/**
 * controllers/auth.controller.js
 * Menangani autentikasi: login, logout, refresh token
 *
 * Akun demo SiManTap (dari frontend):
 *   budi.santoso / superadmin123   → superadmin
 *   rina.kurnia  / keuangan123     → keuangan
 *   doni.prasetya/ pemeliharaan123 → pemeliharaan
 *   agus.wibowo  / keamanan123     → keamanan
 *   siti.rahayu  / kebersihan123   → kebersihan
 *   reza.pratama / fasilitas123    → fasilitas
 *   hendra.gunawan / penghuni123   → penghuni
 */

const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { JWT_SECRET, JWT_EXPIRES_IN } = require('../config/env');

// TODO: Ganti dengan query database sesungguhnya
// Ini adalah data dummy sesuai frontend SiManTap v4
const DEMO_USERS = [
  { id: 1, username: 'budi.santoso',   password: 'superadmin123',   role: 'superadmin',   nama: 'Budi Santoso',    avatar: 'BS', divisi: 'General Manager' },
  { id: 2, username: 'rina.kurnia',    password: 'keuangan123',     role: 'keuangan',     nama: 'Rina Kurnia',     avatar: 'RK', divisi: 'Keuangan' },
  { id: 3, username: 'doni.prasetya',  password: 'pemeliharaan123', role: 'pemeliharaan', nama: 'Doni Prasetya',   avatar: 'DP', divisi: 'Pemeliharaan' },
  { id: 4, username: 'agus.wibowo',    password: 'keamanan123',     role: 'keamanan',     nama: 'Agus Wibowo',     avatar: 'AW', divisi: 'Keamanan' },
  { id: 5, username: 'siti.rahayu',    password: 'kebersihan123',   role: 'kebersihan',   nama: 'Siti Rahayu',     avatar: 'SR', divisi: 'Kebersihan' },
  { id: 6, username: 'reza.pratama',   password: 'fasilitas123',    role: 'fasilitas',    nama: 'Reza Pratama',    avatar: 'RP', divisi: 'Fasilitas' },
  { id: 7, username: 'hendra.gunawan', password: 'penghuni123',     role: 'penghuni',     nama: 'Hendra Gunawan',  avatar: 'HG', divisi: null, unit: '12A' },
];

/**
 * POST /api/auth/login
 * Body: { username, password }
 */
const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username dan password wajib diisi.' });
    }

    // TODO: Ganti dengan query DB + bcrypt.compare untuk password hash
    const user = DEMO_USERS.find(
      u => u.username === username && u.password === password
    );

    if (!user) {
      return res.status(401).json({ error: 'Username atau password salah.' });
    }

    const payload = {
      id:      user.id,
      username: user.username,
      role:    user.role,
      nama:    user.nama,
      avatar:  user.avatar,
      divisi:  user.divisi,
      unit:    user.unit || null,
    };

    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

    res.json({
      message: 'Login berhasil.',
      token,
      user: payload,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/auth/me
 * Mengembalikan info user yang sedang login (dari token)
 */
const me = (req, res) => {
  res.json({ user: req.user });
};

/**
 * POST /api/auth/logout
 * Frontend cukup hapus token dari localStorage.
 * Endpoint ini opsional (untuk audit log).
 */
const logout = (req, res) => {
  // TODO: Blacklist token jika diperlukan
  res.json({ message: 'Logout berhasil.' });
};

module.exports = { login, me, logout };
