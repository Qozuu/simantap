/**
 * middleware/auth.middleware.js
 * Verifikasi JWT token & role-based access control (RBAC)
 *
 * Role yang tersedia di SiManTap:
 *   superadmin | keuangan | pemeliharaan | keamanan | kebersihan | fasilitas | penghuni
 */

const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/env');

/**
 * authMiddleware
 * Memverifikasi Bearer token dari header Authorization.
 * Menyimpan payload user ke req.user.
 */
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token tidak ditemukan. Silakan login terlebih dahulu.' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // { id, username, role, nama, unit }
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Sesi telah berakhir. Silakan login kembali.' });
    }
    return res.status(401).json({ error: 'Token tidak valid.' });
  }
};

/**
 * requireRole(...roles)
 * Middleware factory untuk membatasi akses berdasarkan role.
 *
 * Contoh penggunaan:
 *   router.get('/laporan', authMiddleware, requireRole('superadmin','keuangan'), handler)
 */
const requireRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Tidak terautentikasi.' });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        error: `Akses ditolak. Hanya role [${allowedRoles.join(', ')}] yang diizinkan.`,
      });
    }
    next();
  };
};

/**
 * requireSelf
 * Pastikan user hanya bisa mengakses data miliknya sendiri
 * (kecuali superadmin bisa akses semua).
 *
 * Ekspektasi: req.params.userId ada di route
 */
const requireSelf = (req, res, next) => {
  if (req.user.role === 'superadmin') return next();
  if (String(req.user.id) !== String(req.params.userId)) {
    return res.status(403).json({ error: 'Anda tidak memiliki akses ke data ini.' });
  }
  next();
};

module.exports = { authMiddleware, requireRole, requireSelf };
