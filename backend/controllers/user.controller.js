/**
 * controllers/user.controller.js
 * Manajemen pengguna: penghuni, admin divisi, verifikasi akun
 *
 * Role:
 *   - superadmin : CRUD semua user
 *   - penghuni   : lihat & update profil sendiri
 */

let penghuniDB = [
  { id: 1, username: 'hendra.gunawan', nama: 'Hendra Gunawan', unit: '12A', tower: 'A', telp: '0889-7528-5486', email: 'hendra@email.com', tglMasuk: '2023-01-15', status: 'Aktif',    verified: true  },
  { id: 2, username: 'maya.sari',       nama: 'Maya Sari',       unit: '05B', tower: 'A', telp: '0812-3456-7890', email: 'maya@email.com',   tglMasuk: '2022-06-01', status: 'Aktif',    verified: true  },
  { id: 3, username: 'rudi.hartono',    nama: 'Rudi Hartono',    unit: '18C', tower: 'B', telp: '0856-1234-5678', email: 'rudi@email.com',   tglMasuk: '2021-11-20', status: 'Aktif',    verified: true  },
  { id: 4, username: 'dewi.lestari',    nama: 'Dewi Lestari',    unit: '07A', tower: 'A', telp: '0878-9012-3456', email: 'dewi@email.com',   tglMasuk: '2023-03-10', status: 'Aktif',    verified: true  },
  { id: 5, username: 'fajar.nugraha',   nama: 'Fajar Nugraha',   unit: '22B', tower: 'B', telp: '0821-5678-9012', email: 'fajar@email.com',  tglMasuk: '2024-01-05', status: 'Non-Aktif',verified: false },
];

let verifQueue = [
  { id: 101, nama: 'Sinta Amalia',   unit: '15A', telp: '0899-8888-0001', email: 'sinta@email.com',  tglDaftar: '2026-04-20', status: 'pending', dokumen: 'KTP_SintaAmalia.jpg' },
  { id: 102, nama: 'Bambang Susilo', unit: '03C', telp: '0877-7777-0002', email: 'bambang@email.com', tglDaftar: '2026-04-19', status: 'pending', dokumen: 'KTP_BambangSusilo.jpg' },
  { id: 103, nama: 'Lia Andriani',   unit: '28B', telp: '0855-6666-0003', email: 'lia@email.com',    tglDaftar: '2026-04-18', status: 'pending', dokumen: 'KTP_LiaAndriani.jpg' },
];

/**
 * GET /api/users/penghuni
 * Query: status, tower, search
 */
const getPenghuni = (req, res) => {
  let data = [...penghuniDB];
  const { status, tower, search } = req.query;

  if (status) data = data.filter(u => u.status === status);
  if (tower)  data = data.filter(u => u.tower === tower);
  if (search) {
    const q = search.toLowerCase();
    data = data.filter(u => u.nama.toLowerCase().includes(q) || u.unit.toLowerCase().includes(q));
  }

  res.json({ total: data.length, data });
};

/**
 * GET /api/users/penghuni/:id
 */
const getPenghuniById = (req, res) => {
  const user = penghuniDB.find(u => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ error: 'Penghuni tidak ditemukan.' });

  // Penghuni hanya bisa lihat dirinya
  if (req.user.role === 'penghuni' && req.user.id !== user.id) {
    return res.status(403).json({ error: 'Akses ditolak.' });
  }

  res.json(user);
};

/**
 * POST /api/users/penghuni
 * Tambah penghuni baru
 * Role: superadmin
 */
const createPenghuni = (req, res) => {
  const { nama, unit, telp, email, tglMasuk } = req.body;
  if (!nama || !unit || !telp || !email) {
    return res.status(400).json({ error: 'Nama, unit, telepon, dan email wajib diisi.' });
  }

  const newUser = {
    id: penghuniDB.length + 1,
    username: nama.toLowerCase().replace(/ /g, '.'),
    nama, unit, telp, email,
    tglMasuk: tglMasuk || new Date().toISOString().split('T')[0],
    tower: unit.slice(-1), // Ambil huruf tower dari no. unit
    status: 'Aktif',
    verified: false,
  };

  penghuniDB.push(newUser);
  res.status(201).json({ message: `Penghuni ${nama} berhasil ditambahkan.`, data: newUser });
};

/**
 * PATCH /api/users/penghuni/:id
 * Update data penghuni
 * Role: superadmin, atau penghuni sendiri
 */
const updatePenghuni = (req, res) => {
  const user = penghuniDB.find(u => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ error: 'Penghuni tidak ditemukan.' });

  if (req.user.role === 'penghuni' && req.user.id !== user.id) {
    return res.status(403).json({ error: 'Akses ditolak.' });
  }

  const allowed = ['nama', 'telp', 'email', 'status'];
  allowed.forEach(key => { if (req.body[key] !== undefined) user[key] = req.body[key]; });

  res.json({ message: 'Data penghuni diupdate.', data: user });
};

/**
 * GET /api/users/verifikasi
 * Antrian akun baru yang perlu disetujui
 * Role: superadmin
 */
const getVerifikasi = (req, res) => {
  res.json({ total: verifQueue.filter(v => v.status === 'pending').length, data: verifQueue });
};

/**
 * PATCH /api/users/verifikasi/:id/setujui
 * Role: superadmin
 */
const setujuiAkun = (req, res) => {
  const req_verif = verifQueue.find(v => v.id === Number(req.params.id));
  if (!req_verif) return res.status(404).json({ error: 'Data verifikasi tidak ditemukan.' });
  if (req_verif.status !== 'pending') return res.status(400).json({ error: `Akun sudah ${req_verif.status}.` });

  req_verif.status = 'disetujui';
  req_verif.tglDisetujui = new Date().toISOString();
  req_verif.disetujuiOleh = req.user.nama;

  res.json({ message: `Akun ${req_verif.nama} berhasil disetujui.`, data: req_verif });
};

/**
 * PATCH /api/users/verifikasi/:id/tolak
 * Body: { alasan }
 * Role: superadmin
 */
const tolakAkun = (req, res) => {
  const req_verif = verifQueue.find(v => v.id === Number(req.params.id));
  if (!req_verif) return res.status(404).json({ error: 'Data verifikasi tidak ditemukan.' });

  req_verif.status = 'ditolak';
  req_verif.alasanTolak = req.body.alasan || 'Tidak memenuhi persyaratan.';

  res.json({ message: `Akun ${req_verif.nama} ditolak.`, data: req_verif });
};

module.exports = { getPenghuni, getPenghuniById, createPenghuni, updatePenghuni, getVerifikasi, setujuiAkun, tolakAkun };
