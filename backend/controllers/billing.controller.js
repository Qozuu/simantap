/**
 * controllers/billing.controller.js
 * Menangani E-Billing / IPL (Iuran Pengelolaan Lingkungan)
 *
 * Role yang diizinkan:
 *   - superadmin  : semua akses
 *   - keuangan    : kelola & konfirmasi tagihan
 *   - penghuni    : lihat tagihan sendiri
 */

// TODO: Ganti dengan query database
// Data dummy sesuai frontend SiManTap v4
const billingData = [
  { id: 1, unit: '12A', nama: 'Hendra Gunawan', tower: 'A', ipl: 770000, parkir: 150000, lainnya: 0,     total: 920000,  status: 'Lunas',    tglBayar: '2026-04-15', bulan: '2026-04' },
  { id: 2, unit: '05B', nama: 'Maya Sari',       tower: 'A', ipl: 770000, parkir: 0,      lainnya: 50000, total: 820000,  status: 'Menunggu',  tglBayar: null,         bulan: '2026-04' },
  { id: 3, unit: '18C', nama: 'Rudi Hartono',    tower: 'B', ipl: 770000, parkir: 150000, lainnya: 0,     total: 920000,  status: 'Terlambat', tglBayar: null,         bulan: '2026-04' },
  { id: 4, unit: '07A', nama: 'Dewi Lestari',    tower: 'A', ipl: 770000, parkir: 0,      lainnya: 0,     total: 770000,  status: 'Lunas',    tglBayar: '2026-04-12', bulan: '2026-04' },
  { id: 5, unit: '22B', nama: 'Fajar Nugraha',   tower: 'B', ipl: 770000, parkir: 150000, lainnya: 25000, total: 945000,  status: 'Menunggu',  tglBayar: null,         bulan: '2026-04' },
  { id: 6, unit: '11B', nama: 'Anita Kusuma',    tower: 'B', ipl: 770000, parkir: 0,      lainnya: 0,     total: 770000,  status: 'Terlambat', tglBayar: null,         bulan: '2026-04' },
  { id: 7, unit: '09C', nama: 'Bima Rahardjo',   tower: 'C', ipl: 770000, parkir: 150000, lainnya: 0,     total: 920000,  status: 'Menunggu',  tglBayar: null,         bulan: '2026-04' },
];

/**
 * GET /api/billing
 * Query params: bulan, status, tower, unit
 */
const getAll = (req, res) => {
  let data = [...billingData];

  const { bulan, status, tower, unit } = req.query;

  // Penghuni hanya bisa lihat tagihan unit sendiri
  if (req.user.role === 'penghuni') {
    data = data.filter(b => b.unit === req.user.unit);
  } else {
    if (bulan)  data = data.filter(b => b.bulan === bulan);
    if (status) data = data.filter(b => b.status === status);
    if (tower)  data = data.filter(b => b.tower === tower);
    if (unit)   data = data.filter(b => b.unit === unit);
  }

  const summary = {
    total:    data.length,
    lunas:    data.filter(b => b.status === 'Lunas').length,
    menunggu: data.filter(b => b.status === 'Menunggu').length,
    terlambat:data.filter(b => b.status === 'Terlambat').length,
    totalPendapatan: data.filter(b => b.status === 'Lunas').reduce((s, b) => s + b.total, 0),
  };

  res.json({ summary, data });
};

/**
 * GET /api/billing/:id
 */
const getById = (req, res) => {
  const bill = billingData.find(b => b.id === Number(req.params.id));
  if (!bill) return res.status(404).json({ error: 'Tagihan tidak ditemukan.' });

  // Penghuni hanya bisa lihat miliknya
  if (req.user.role === 'penghuni' && bill.unit !== req.user.unit) {
    return res.status(403).json({ error: 'Akses ditolak.' });
  }

  res.json(bill);
};

/**
 * PATCH /api/billing/:id/konfirmasi
 * Body: { metodeBayar, catatan }
 * Role: superadmin, keuangan
 */
const konfirmasi = (req, res) => {
  const bill = billingData.find(b => b.id === Number(req.params.id));
  if (!bill) return res.status(404).json({ error: 'Tagihan tidak ditemukan.' });

  bill.status = 'Lunas';
  bill.tglBayar = new Date().toISOString().split('T')[0];
  bill.metodeBayar = req.body.metodeBayar || 'Transfer Manual';

  res.json({ message: `Tagihan unit ${bill.unit} dikonfirmasi lunas.`, data: bill });
};

/**
 * POST /api/billing/generate
 * Generate tagihan bulanan baru untuk semua unit
 * Role: superadmin, keuangan
 */
const generateBulanan = (req, res) => {
  const { bulan } = req.body;
  if (!bulan) return res.status(400).json({ error: 'Bulan wajib diisi (format: YYYY-MM).' });

  // TODO: Insert ke database untuk semua unit aktif
  res.json({
    message: `Tagihan bulan ${bulan} berhasil digenerate untuk 440 unit.`,
    bulan,
    totalUnit: 440,
  });
};

module.exports = { getAll, getById, konfirmasi, generateBulanan };
