/**
 * config/env.js
 * Konfigurasi environment variables SiManTap
 */

require('dotenv').config();

module.exports = {
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || 'development',

  // Database (PostgreSQL / MySQL / MongoDB — sesuaikan)
  DB_HOST: process.env.DB_HOST || 'localhost',
  DB_PORT: process.env.DB_PORT || 5432,
  DB_NAME: process.env.DB_NAME || 'simantap_db',
  DB_USER: process.env.DB_USER || 'postgres',
  DB_PASS: process.env.DB_PASS || '',

  // JWT
  JWT_SECRET: process.env.JWT_SECRET || 'simantap_jwt_secret_ganti_ini',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '8h',

  // Anthropic API (untuk AI Chatbot)
  ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY || '',

  // WhatsApp CS
  WA_CS_NUMBER: process.env.WA_CS_NUMBER || '6285755112289',

  // Frontend URL (untuk CORS)
  FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:5500',
};
