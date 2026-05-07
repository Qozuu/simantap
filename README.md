# 🏢 SiManTap — Platform Manajemen Apartemen Cerdas

Sistem informasi manajemen apartemen berbasis web untuk **Grand Surabaya Apartment**.  
Dibangun dengan HTML/CSS/JS vanilla (frontend) dan Node.js + Express (backend).

---

## 📁 Struktur Proyek

```
simantap/
├── frontend/
│   ├── index.html                  ← Entry point utama
│   ├── css/
│   │   └── styles.css              ← Semua styling (CSS Variables + komponen)
│   └── js/
│       ├── modules/
│       │   ├── auth.js             ← Login, absensi, logout
│       │   ├── roles.js            ← Konfigurasi role & navigasi
│       │   ├── actions.js          ← Modal UI + action handlers semua role
│       │   └── chatbot.js          ← AI Chatbot (WA float panel)
│       └── pages/
│           └── pages.js            ← Renderer semua halaman per role
│
└── backend/
    ├── server.js                   ← Entry point Express.js
    ├── package.json
    ├── .env.example                ← Salin ke .env
    ├── config/
    │   └── env.js                  ← Konfigurasi environment
    ├── middleware/
    │   ├── auth.middleware.js      ← JWT verify + RBAC
    │   ├── error.middleware.js     ← Global error handler
    │   └── rateLimiter.middleware.js
    ├── controllers/
    │   ├── auth.controller.js      ← Login, me, logout
    │   ├── user.controller.js      ← Penghuni + verifikasi akun
    │   ├── billing.controller.js   ← E-Billing / IPL
    │   └── ticket.controller.js    ← Tiket kerusakan
    └── routes/
        ├── auth.routes.js
        ├── user.routes.js
        ├── billing.routes.js
        ├── ticket.routes.js
        ├── unit.routes.js
        ├── tower.routes.js
        ├── facility.routes.js
        ├── attendance.routes.js
        ├── visitor.routes.js
        ├── announcement.routes.js
        └── report.routes.js
```

---

## 👥 Role & Akses

| Role          | Username          | Password          | Akses |
|---------------|-------------------|-------------------|-------|
| Super Admin   | budi.santoso      | superadmin123     | Semua menu |
| Keuangan      | rina.kurnia       | keuangan123       | Billing, laporan |
| Pemeliharaan  | doni.prasetya     | pemeliharaan123   | Tiket kerusakan |
| Keamanan      | agus.wibowo       | keamanan123       | Log tamu, parkir |
| Kebersihan    | siti.rahayu       | kebersihan123     | Jadwal cleaning |
| Fasilitas     | reza.pratama      | fasilitas123      | Reservasi fasilitas |
| Penghuni      | hendra.gunawan    | penghuni123       | Tagihan, laporan sendiri |

---

## 🚀 Cara Menjalankan

### Frontend (Static HTML)
Buka `frontend/index.html` di browser.  
Atau gunakan **Live Server** di VSCode (klik kanan → Open with Live Server).

### Backend (Node.js)
```bash
cd backend
cp .env.example .env          # Isi nilai .env
npm install
npm run dev                   # Development (nodemon)
# atau
npm start                     # Production
```

API berjalan di: `http://localhost:3000`

---

## 🔌 API Endpoints Utama

| Method | Endpoint                          | Role               | Keterangan |
|--------|-----------------------------------|--------------------|------------|
| POST   | /api/auth/login                   | Semua              | Login, dapat JWT token |
| GET    | /api/auth/me                      | Semua              | Info user aktif |
| GET    | /api/billing                      | Admin + Penghuni   | Daftar tagihan IPL |
| PATCH  | /api/billing/:id/konfirmasi       | Superadmin, KEU    | Konfirmasi pembayaran |
| POST   | /api/billing/generate             | Superadmin, KEU    | Generate tagihan bulanan |
| GET    | /api/tickets                      | Admin + Penghuni   | Daftar tiket kerusakan |
| POST   | /api/tickets                      | Penghuni           | Buat laporan kerusakan |
| PATCH  | /api/tickets/:id/assign           | Superadmin, PEM    | Assign teknisi |
| PATCH  | /api/tickets/:id/selesai          | Superadmin, PEM    | Tandai selesai |
| GET    | /api/users/penghuni               | Superadmin, KEU    | Data penghuni |
| GET    | /api/users/verifikasi             | Superadmin         | Antrian verifikasi |
| PATCH  | /api/users/verifikasi/:id/setujui | Superadmin         | Setujui akun baru |

---

## 🤖 AI Chatbot

Chatbot menggunakan **Anthropic Claude API** secara langsung dari browser.  
Set API key di `frontend/js/modules/chatbot.js`:
```javascript
window.ANTHROPIC_API_KEY = 'sk-ant-...';
```
> ⚠️ **Untuk produksi:** Proxying API key melalui backend lebih aman.

---

## 🛠️ Tech Stack

| Layer     | Teknologi |
|-----------|-----------|
| Frontend  | HTML5, CSS3 (vanilla), JavaScript ES6+ |
| Backend   | Node.js, Express.js |
| Auth      | JWT (jsonwebtoken) |
| Security  | Helmet, CORS, Rate Limiting |
| AI        | Anthropic Claude API |
| DB (TODO) | PostgreSQL / MySQL (belum diimplementasikan) |

---

## 📋 TODO / Pengembangan Lanjutan

- [ ] Integrasi database (PostgreSQL / MySQL + Prisma/Sequelize)
- [ ] Hash password dengan bcrypt
- [ ] Implementasi controller: unit, tower, facility, attendance, visitor
- [ ] Upload foto/dokumen (multer + cloud storage)
- [ ] Notifikasi real-time (Socket.io atau WebSocket)
- [ ] Payment gateway Midtrans untuk pembayaran online
- [ ] Export Excel/PDF laporan
- [ ] Push notification WhatsApp (WAHA / Twilio)
- [ ] Unit test (Jest + Supertest)
- [ ] Docker deployment
