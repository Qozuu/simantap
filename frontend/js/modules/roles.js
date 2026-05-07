// ─── Role Config ───
const roles = {
  superadmin: {
    name: 'Budi Santoso', role: 'General Manager', avatar: 'BS',
    nav: [
      { section: 'Utama', items: [
        { id: 'sa-homepage', label: 'Homepage', icon: '🏠', badge: null },
        { id: 'sa-dashboard', label: 'Dashboard', icon: '⊞', badge: null },
      ]},
      { section: 'Properti', items: [
        { id: 'sa-tower', label: 'Data Tower / Gedung', icon: '🏢', badge: null },
        { id: 'sa-unit', label: 'Data Unit Apartemen', icon: '🚪', badge: null },
        { id: 'sa-fasilitas', label: 'Fasilitas', icon: '🏊', badge: null },
      ]},
      { section: 'Pengguna', items: [
        { id: 'sa-penghuni', label: 'Data Penghuni', icon: '👤', badge: null },
        { id: 'sa-admin-divisi', label: 'Data Admin Divisi', icon: '👥', badge: null },
        { id: 'sa-verif', label: 'Verifikasi Akun Baru', icon: '✅', badge: '3' },
      ]},
      { section: 'SDM', items: [
        { id: 'sa-absen', label: 'Absen Karyawan', icon: '🕐', badge: null },
      ]},
      { section: 'Laporan', items: [
        { id: 'sa-laporan', label: 'Laporan Keuangan', icon: '📊', badge: null },
        { id: 'sa-statistik', label: 'Grafik Monitoring', icon: '📈', badge: null },
        { id: 'sa-audit', label: 'Audit Log', icon: '📋', badge: null },
      ]},
      { section: 'Informasi', items: [
        { id: 'sa-pusat-info', label: 'Pusat Informasi', icon: '📰', badge: null },
      ]},
    ]
  },
  keuangan: {
    name: 'Rina Kurnia', role: 'Admin Keuangan', avatar: 'RK',
    nav: [{ section: 'Keuangan', items: [
      { id: 'keu-dashboard', label: 'Dashboard Keuangan', icon: '⊞', badge: null },
      { id: 'keu-tagihan', label: 'Tagihan (E-Billing)', icon: '🧾', badge: '12' },
      { id: 'keu-pembayaran', label: 'Rekonsiliasi Pembayaran', icon: '💳', badge: null },
      { id: 'keu-pengeluaran', label: 'Laporan Pengeluaran', icon: '💸', badge: null },
      { id: 'keu-laporan', label: 'Laporan Pendapatan', icon: '📊', badge: null },
      { id: 'keu-fasilitas', label: 'Pendapatan Fasilitas', icon: '🏊', badge: '3' },
      { id: 'keu-absen', label: 'Absensi Karyawan', icon: '📅', badge: null },
    ]}]
  },
  pemeliharaan: {
    name: 'Doni Prasetya', role: 'Admin Pemeliharaan', avatar: 'DP',
    nav: [{ section: 'Pemeliharaan', items: [
      { id: 'pem-dashboard', label: 'Dashboard Tiket', icon: '⊞', badge: null },
      { id: 'pem-tiket', label: 'Tiket Kerusakan', icon: '🔧', badge: '8' },
      { id: 'pem-riwayat', label: 'Riwayat Perbaikan', icon: '📋', badge: null },
      { id: 'pem-chat', label: 'CS Live Chat', icon: '💬', badge: '2' },
      { id: 'pem-absen', label: 'Absensi Teknisi', icon: '📅', badge: null },
    ]}]
  },
  keamanan: {
    name: 'Agus Wibowo', role: 'Admin Keamanan', avatar: 'AW',
    nav: [{ section: 'Keamanan', items: [
      { id: 'kea-dashboard', label: 'Dashboard Keamanan', icon: '⊞', badge: null },
      { id: 'kea-tamu', label: 'Log Tamu (QR Code)', icon: '🪪', badge: null },
      { id: 'kea-parkir', label: 'Log Parkir', icon: '🚗', badge: null },
      { id: 'kea-broadcast', label: 'Broadcast Pesan', icon: '📢', badge: null },
      { id: 'kea-absen', label: 'Absensi Satpam', icon: '📅', badge: null },
    ]}]
  },
  kebersihan: {
    name: 'Siti Rahayu', role: 'Admin Kebersihan', avatar: 'SR',
    nav: [{ section: 'Kebersihan', items: [
      { id: 'keb-jadwal', label: 'Jadwal Kebersihan', icon: '📅', badge: null },
      { id: 'keb-request', label: 'Permintaan Cleaning', icon: '🧹', badge: '5' },
      { id: 'keb-riwayat', label: 'Riwayat Pekerjaan', icon: '📋', badge: null },
      { id: 'keb-absen', label: 'Absensi Petugas', icon: '📅', badge: null },
    ]}]
  },
  fasilitas: {
    name: 'Reza Pratama', role: 'Admin Fasilitas', avatar: 'RP',
    nav: [{ section: 'Fasilitas', items: [
      { id: 'fas-dashboard', label: 'Dashboard Fasilitas', icon: '⊞', badge: null },
      { id: 'fas-reservasi', label: 'Reservasi Masuk', icon: '📋', badge: '2' },
      { id: 'fas-jadwal', label: 'Jadwal Fasilitas', icon: '📅', badge: null },
      { id: 'fas-fasilitas', label: 'Kelola Fasilitas', icon: '🏊', badge: null },
      { id: 'fas-tagihan', label: 'Tagihan Reservasi', icon: '💰', badge: '3' },
    ]}]
  },
  penghuni: {
    name: 'Hendra Gunawan', role: 'Penghuni — Unit 12A', avatar: 'HG',
    nav: [{ section: 'Menu', items: [
      { id: 'pgh-beranda', label: 'Beranda', icon: '🏠', badge: '2' },
      { id: 'pgh-tagihan', label: 'E-Billing', icon: '💰', badge: null },
      { id: 'pgh-laporan', label: 'Laporan Kerusakan', icon: '🔧', badge: null },
      { id: 'pgh-pengumuman', label: 'Pengumuman', icon: '📣', badge: '2' },
      { id: 'pgh-pusat-info', label: 'Pusat Informasi', icon: '📰', badge: null },
      { id: 'pgh-fasilitas', label: 'Fasilitas', icon: '🏊', badge: null },
      { id: 'pgh-chat', label: 'Customer Service', icon: '💬', badge: '1' },
      { id: 'pgh-profil', label: 'Profil', icon: '👤', badge: null },
    ]}]
  }
};

const pageTitles = {
  'sa-homepage': 'Homepage SiManTap',
  'sa-dashboard': 'Dashboard Utama', 'sa-tower': 'Data Tower / Gedung', 'sa-unit': 'Data Unit Apartemen',
  'sa-penghuni': 'Data Penghuni', 'sa-admin-divisi': 'Data Admin Divisi', 'sa-verif': 'Verifikasi Akun Baru',
  'sa-laporan': 'Laporan Keuangan', 'sa-statistik': 'Grafik Monitoring', 'sa-audit': 'Audit Log',
  'sa-fasilitas': 'Manajemen Fasilitas', 'sa-absen': 'Absen Karyawan', 'sa-pusat-info': 'Pusat Informasi',
  'keu-dashboard': 'Dashboard Keuangan', 'keu-fasilitas': 'Pendapatan Fasilitas', 'keu-tagihan': 'E-Billing — Manajemen Tagihan',
  'keu-pembayaran': 'Rekonsiliasi Pembayaran', 'keu-laporan': 'Laporan Pendapatan',
  'keu-pengeluaran': 'Laporan Pengeluaran', 'keu-absen': 'Absensi Karyawan Keuangan',
  'pem-dashboard': 'Dashboard Tiket', 'pem-tiket': 'Tiket Kerusakan', 'pem-riwayat': 'Riwayat Perbaikan', 'pem-chat': 'CS Live Chat', 'pem-absen': 'Absensi Teknisi Pemeliharaan',
  'kea-dashboard': 'Dashboard Keamanan', 'kea-tamu': 'Log Tamu (QR Code)', 'kea-parkir': 'Log Parkir', 'kea-broadcast': 'Broadcast Pesan Darurat', 'kea-absen': 'Absensi Satpam',
  'keb-jadwal': 'Jadwal Kebersihan', 'keb-request': 'Permintaan Cleaning Service', 'keb-riwayat': 'Riwayat Pekerjaan', 'keb-absen': 'Absensi Petugas Kebersihan',
  'pgh-beranda': 'Beranda', 'pgh-tagihan': 'E-Billing — Tagihan Saya', 'pgh-laporan': 'E-Reporting — Laporan Kerusakan',
  'pgh-pengumuman': 'Pengumuman', 'pgh-chat': 'Customer Service', 'pgh-profil': 'Profil Saya',
  'fas-dashboard':'Dashboard Fasilitas','fas-reservasi':'Reservasi Masuk','fas-jadwal':'Jadwal Fasilitas','fas-fasilitas':'Kelola Fasilitas','fas-tagihan':'Tagihan Reservasi','pgh-pusat-info': 'Pusat Informasi', 'pgh-fasilitas': 'Fasilitas Apartemen'
};

const defaultPage = {
  superadmin: 'sa-homepage', keuangan: 'keu-dashboard', pemeliharaan: 'pem-dashboard',
  keamanan: 'kea-dashboard', kebersihan: 'keb-jadwal', fasilitas: 'fas-dashboard', penghuni: 'pgh-beranda'
};