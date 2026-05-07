/**
 * middleware/rateLimiter.middleware.js
 * Rate limiting untuk mencegah abuse / brute-force
 */

const rateLimit = require('express-rate-limit');

const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 menit
  max: 200,                  // maks 200 request per window per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Terlalu banyak request. Coba lagi beberapa saat.' },
});

// Rate limiter ketat khusus untuk login endpoint
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 menit
  max: 10,                   // maks 10 percobaan login
  message: { error: 'Terlalu banyak percobaan login. Coba lagi dalam 15 menit.' },
});

module.exports = { rateLimiter, loginLimiter };
