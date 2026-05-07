/**
 * SiManTap — Backend Server
 * Express.js REST API untuk Platform Manajemen Apartemen Cerdas
 *
 * Jalankan: node server.js  atau  npm run dev  (jika pakai nodemon)
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');

// ─── Config ───
const { PORT, NODE_ENV } = require('./config/env');

// ─── Routes ───
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const unitRoutes = require('./routes/unit.routes');
const towerRoutes = require('./routes/tower.routes');
const billingRoutes = require('./routes/billing.routes');
const ticketRoutes = require('./routes/ticket.routes');
const facilityRoutes = require('./routes/facility.routes');
const attendanceRoutes = require('./routes/attendance.routes');
const visitorRoutes = require('./routes/visitor.routes');
const announcementRoutes = require('./routes/announcement.routes');
const reportRoutes = require('./routes/report.routes');

// ─── Middleware ───
const { authMiddleware } = require('./middleware/auth.middleware');
const { errorHandler } = require('./middleware/error.middleware');
const { rateLimiter } = require('./middleware/rateLimiter.middleware');

const app = express();

// ─── Global Middleware ───
app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
app.use(morgan(NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(rateLimiter);

// ─── Static Frontend (opsional — jika serve frontend dari backend) ───
// app.use(express.static(path.join(__dirname, '../frontend')));

// ─── Health Check ───
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', app: 'SiManTap API', version: '1.0.0', timestamp: new Date() });
});

// ─── API Routes ───
app.use('/api/auth', authRoutes);
app.use('/api/users', authMiddleware, userRoutes);
app.use('/api/units', authMiddleware, unitRoutes);
app.use('/api/towers', authMiddleware, towerRoutes);
app.use('/api/billing', authMiddleware, billingRoutes);
app.use('/api/tickets', authMiddleware, ticketRoutes);
app.use('/api/facilities', authMiddleware, facilityRoutes);
app.use('/api/attendance', authMiddleware, attendanceRoutes);
app.use('/api/visitors', authMiddleware, visitorRoutes);
app.use('/api/announcements', authMiddleware, announcementRoutes);
app.use('/api/reports', authMiddleware, reportRoutes);

// ─── 404 Handler ───
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint tidak ditemukan' });
});

// ─── Global Error Handler ───
app.use(errorHandler);

// ─── Start Server ───
app.listen(PORT, () => {
  console.log(`🏢 SiManTap API berjalan di port ${PORT} [${NODE_ENV}]`);
});

module.exports = app;
