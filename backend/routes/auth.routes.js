/**
 * routes/auth.routes.js
 * Endpoint autentikasi SiManTap
 */

const express = require('express');
const router = express.Router();
const { login, me, logout } = require('../controllers/auth.controller');
const { authMiddleware } = require('../middleware/auth.middleware');
const { loginLimiter } = require('../middleware/rateLimiter.middleware');

// POST /api/auth/login  — tidak perlu auth, ada rate limiter khusus
router.post('/login', loginLimiter, login);

// GET  /api/auth/me     — perlu token
router.get('/me', authMiddleware, me);

// POST /api/auth/logout — perlu token (untuk audit log)
router.post('/logout', authMiddleware, logout);

module.exports = router;
