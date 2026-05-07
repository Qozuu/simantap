/**
 * controllers/ticket.controller.js
 * Tiket Kerusakan / Pemeliharaan (E-Reporting)
 *
 * Role:
 *   - superadmin   : semua akses
 *   - pemeliharaan : kelola tiket, assign teknisi, tandai selesai
 *   - penghuni     : buat & lihat tiket miliknya
 */

let ticketDB = [
  { id: 'TK-0088', unit: '12A', nama: 'Hendra Gunawan', kategori: 'AC & Pendingin', judul: 'AC bocor air', deskripsi: 'AC kamar utama menetes air ke lantai', prioritas: 'urgent', status: 'Proses', teknisi: 'Pak Roni', tglLapor: '2026-04-20', tglUpdate: '2026-04-21' },
  { id: 'TK-0087', unit: '05B', nama: 'Maya Sari',       kategori: 'Listrik',        judul: 'Stop kontak konslet', deskripsi: 'Stop kontak di dapur mengeluarkan percikan', prioritas: 'urgent', status: 'Menunggu', teknisi: null, tglLapor: '2026-04-20', tglUpdate: '2026-04-20' },
  { id: 'TK-0086', unit: '18C', nama: 'Rudi Hartono',    kategori: 'Plumbing',       judul: 'Wastafel tersumbat', deskripsi: 'Air di wastafel kamar mandi tidak mengalir', prioritas: 'normal', status: 'Proses', teknisi: 'Pak Heri', tglLapor: '2026-04-19', tglUpdate: '2026-04-20' },
  { id: 'TK-0085', unit: '07A', nama: 'Dewi Lestari',    kategori: 'Pintu & Kunci',  judul: 'Kunci pintu rusak', deskripsi: 'Kunci pintu utama sulit dibuka', prioritas: 'normal', status: 'Selesai', teknisi: 'Pak Agus', tglLapor: '2026-04-18', tglUpdate: '2026-04-19' },
];

let ticketCounter = 89;

/**
 * GET /api/tickets
 * Query: status, prioritas, unit, teknisi
 */
const getAll = (req, res) => {
  let data = [...ticketDB];
  const { status, prioritas, unit } = req.query;

  // Penghuni hanya lihat tiket miliknya
  if (req.user.role === 'penghuni') {
    data = data.filter(t => t.unit === req.user.unit);
  } else {
    if (status)   data = data.filter(t => t.status === status);
    if (prioritas) data = data.filter(t => t.prioritas === prioritas);
    if (unit)     data = data.filter(t => t.unit === unit);
  }

  const summary = {
    total:    data.length,
    menunggu: data.filter(t => t.status === 'Menunggu').length,
    proses:   data.filter(t => t.status === 'Proses').length,
    selesai:  data.filter(t => t.status === 'Selesai').length,
    urgent:   data.filter(t => t.prioritas === 'urgent').length,
  };

  res.json({ summary, data });
};

/**
 * GET /api/tickets/:id
 */
const getById = (req, res) => {
  const ticket = ticketDB.find(t => t.id === req.params.id);
  if (!ticket) return res.status(404).json({ error: 'Tiket tidak ditemukan.' });

  if (req.user.role === 'penghuni' && ticket.unit !== req.user.unit) {
    return res.status(403).json({ error: 'Akses ditolak.' });
  }

  res.json(ticket);
};

/**
 * POST /api/tickets
 * Body: { kategori, judul, deskripsi, prioritas? }
 * Role: penghuni, superadmin, pemeliharaan
 */
const create = (req, res) => {
  const { kategori, judul, deskripsi, prioritas = 'normal' } = req.body;

  if (!kategori || !judul || !deskripsi) {
    return res.status(400).json({ error: 'Kategori, judul, dan deskripsi wajib diisi.' });
  }

  const id = `TK-${String(ticketCounter++).padStart(4, '0')}`;
  const newTicket = {
    id,
    unit:      req.user.unit || req.body.unit || '-',
    nama:      req.user.nama,
    kategori, judul, deskripsi, prioritas,
    status:    'Menunggu',
    teknisi:   null,
    tglLapor:  new Date().toISOString().split('T')[0],
    tglUpdate: new Date().toISOString().split('T')[0],
  };

  ticketDB.unshift(newTicket);
  res.status(201).json({ message: `Tiket ${id} berhasil dibuat.`, data: newTicket });
};

/**
 * PATCH /api/tickets/:id/assign
 * Body: { teknisi, estimasi, catatan }
 * Role: superadmin, pemeliharaan
 */
const assign = (req, res) => {
  const ticket = ticketDB.find(t => t.id === req.params.id);
  if (!ticket) return res.status(404).json({ error: 'Tiket tidak ditemukan.' });

  const { teknisi, estimasi, catatan } = req.body;
  if (!teknisi) return res.status(400).json({ error: 'Nama teknisi wajib diisi.' });

  ticket.teknisi   = teknisi;
  ticket.estimasi  = estimasi;
  ticket.catatan   = catatan;
  ticket.status    = 'Proses';
  ticket.tglUpdate = new Date().toISOString().split('T')[0];

  res.json({ message: `Teknisi ${teknisi} berhasil di-assign ke ${ticket.id}.`, data: ticket });
};

/**
 * PATCH /api/tickets/:id/selesai
 * Body: { catatan }
 * Role: superadmin, pemeliharaan
 */
const tandaiSelesai = (req, res) => {
  const ticket = ticketDB.find(t => t.id === req.params.id);
  if (!ticket) return res.status(404).json({ error: 'Tiket tidak ditemukan.' });

  ticket.status    = 'Selesai';
  ticket.tglUpdate = new Date().toISOString().split('T')[0];
  if (req.body.catatan) ticket.catatanSelesai = req.body.catatan;

  res.json({ message: `Tiket ${ticket.id} ditandai selesai.`, data: ticket });
};

module.exports = { getAll, getById, create, assign, tandaiSelesai };
