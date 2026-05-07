// ─── Page Renderers ───
const pages = {};

pages['sa-homepage'] = () => `
<div class="homepage-hero">
  <div class="hero-text">
    <h2>🏢 Selamat Datang di SiManTap</h2>
    <p>Platform Manajemen Apartemen Cerdas berbasis Cloud — Grand Surabaya Apartment. Kelola seluruh operasional dalam satu dashboard terintegrasi secara real-time.</p>
    <div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap">
      <button class="btn" style="background:rgba(255,255,255,0.2);color:#fff;border-color:rgba(255,255,255,0.3)" onclick="navigateTo('sa-dashboard')">Buka Dashboard →</button>
      <button class="btn" style="background:rgba(255,255,255,0.15);color:#fff;border-color:rgba(255,255,255,0.3)" onclick="navigateTo('sa-statistik')">📊 Grafik Monitoring</button>
      <button class="btn" style="background:rgba(255,255,255,0.15);color:#fff;border-color:rgba(255,255,255,0.3)" onclick="navigateTo('sa-pusat-info')">📰 Pusat Informasi</button>
    </div>
  </div>
  <div class="hero-stats">
    <div class="hero-stat"><div class="hero-stat-val">440</div><div class="hero-stat-label">Total Unit</div></div>
    <div class="hero-stat"><div class="hero-stat-val">412</div><div class="hero-stat-label">Penghuni Aktif</div></div>
    <div class="hero-stat"><div class="hero-stat-val">3</div><div class="hero-stat-label">Tower</div></div>
    <div class="hero-stat"><div class="hero-stat-val">38</div><div class="hero-stat-label">Karyawan</div></div>
  </div>
</div>
<div class="stat-grid stat-grid-4">
  <div class="stat-card stat-accent" style="cursor:pointer" onclick="navigateTo('sa-laporan')">
    <div class="stat-label">💰 Pendapatan Bulan Ini</div>
    <div class="stat-value">Rp 296 Jt</div>
    <div class="stat-trend trend-up">▲ 11% vs bulan lalu</div>
  </div>
  <div class="stat-card stat-accent-red" style="cursor:pointer" onclick="navigateTo('keu-pengeluaran')">
    <div class="stat-label">💸 Pengeluaran Bulan Ini</div>
    <div class="stat-value">Rp 142 Jt</div>
    <div class="stat-trend trend-neutral">Operasional + Perbaikan</div>
  </div>
  <div class="stat-card stat-accent-green" style="cursor:pointer" onclick="navigateTo('pem-tiket')">
    <div class="stat-label">🔧 Tiket Aktif</div>
    <div class="stat-value">18</div>
    <div class="stat-trend trend-down">▼ 2 urgent ditangani</div>
  </div>
  <div class="stat-card stat-accent-amber" style="cursor:pointer" onclick="navigateTo('sa-absen')">
    <div class="stat-label">🕐 Kehadiran Hari Ini</div>
    <div class="stat-value">34/38</div>
    <div class="stat-trend trend-up">▲ 89.5% hadir</div>
  </div>
</div>
<div class="grid-2">
  <div class="card">
    <div class="card-header"><div class="card-title">📣 Pengumuman Terkini</div><button class="btn btn-sm" onclick="navigateTo('sa-pusat-info')">Kelola →</button></div>
    <div class="announce-item"><div class="announce-top"><span class="pill pill-red">Darurat</span><span style="font-size:11px;color:var(--text-tertiary)">Hari ini</span></div><div class="announce-title">Pemadaman Listrik Tower B — Pukul 09:00-12:00</div><div class="announce-body">Pemadaman terjadwal untuk perbaikan panel utama lantai B2.</div></div>
    <div class="announce-item"><div class="announce-top"><span class="pill pill-blue">Info</span><span style="font-size:11px;color:var(--text-tertiary)">Kemarin</span></div><div class="announce-title">Kolam Renang Dibuka Kembali</div><div class="announce-body">Setelah perawatan rutin, kolam renang kembali beroperasi normal mulai hari ini.</div></div>
    <div class="announce-item"><div class="announce-top"><span class="pill pill-amber">Promo</span><span style="font-size:11px;color:var(--text-tertiary)">3 hari lalu</span></div><div class="announce-title">Promo Sewa Ruang Serbaguna</div><div class="announce-body">Diskon 30% untuk pemesanan Ruang Serbaguna bulan April 2026.</div></div>
  </div>
  <div class="card">
    <div class="card-header"><div class="card-title">⚡ Akses Cepat Menu Utama</div></div>
    <div class="stat-grid stat-grid-2" style="gap:8px">
      ${[
        {icon:'📊',label:'Grafik Monitoring',page:'sa-statistik',color:'var(--blue-light)',tc:'var(--blue)'},
        {icon:'🧾',label:'E-Billing',page:'keu-tagihan',color:'var(--green-light)',tc:'var(--green)'},
        {icon:'🔧',label:'Tiket Kerusakan',page:'pem-tiket',color:'var(--amber-light)',tc:'var(--amber)'},
        {icon:'🏊',label:'Kelola Fasilitas',page:'sa-fasilitas',color:'var(--purple-light)',tc:'var(--purple)'},
        {icon:'👤',label:'Data Penghuni',page:'sa-penghuni',color:'var(--blue-light)',tc:'var(--blue)'},
        {icon:'🕐',label:'Absen Karyawan',page:'sa-absen',color:'var(--teal-light)',tc:'var(--teal)'},
      ].map(a=>`<div onclick="navigateTo('${a.page}')" style="background:${a.color};border-radius:10px;padding:12px;cursor:pointer;transition:opacity 0.15s;display:flex;align-items:center;gap:10px" onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'">
        <span style="font-size:20px">${a.icon}</span>
        <span style="font-size:12px;font-weight:600;color:${a.tc}">${a.label}</span>
      </div>`).join('')}
    </div>
  </div>
</div>`;

// ══ SA DASHBOARD ══
pages['sa-dashboard'] = () => `
<div class="stat-grid stat-grid-4">
  <div class="stat-card stat-accent"><div class="stat-label">Total Pendapatan IPL</div><div class="stat-value">Rp 248 Jt</div><div class="stat-trend trend-up">▲ 12% vs bulan lalu</div></div>
  <div class="stat-card stat-accent-red"><div class="stat-label">Total Pengeluaran</div><div class="stat-value">Rp 142 Jt</div><div class="stat-trend trend-neutral">Bulan April 2026</div></div>
  <div class="stat-card stat-accent-green"><div class="stat-label">Penghuni Aktif</div><div class="stat-value">412</div><div class="stat-sub">dari 440 unit</div></div>
  <div class="stat-card stat-accent-amber"><div class="stat-label">Tiket Belum Selesai</div><div class="stat-value">18</div><div class="stat-trend trend-down">▼ 2 urgent</div></div>
</div>
<div class="grid-2">
  <div class="card">
    <div class="card-header">
      <div><div class="card-title">Pendapatan & Pengeluaran 6 Bulan</div><div class="card-sub">IPL + Parkir + Fasilitas vs Operasional</div></div>
      <select class="filter-select"><option>2026</option><option>2024</option></select>
    </div>
    <div style="display:flex;gap:16px;font-size:11px;margin-bottom:8px">
      <span style="display:flex;align-items:center;gap:4px"><span style="width:10px;height:10px;background:var(--blue-mid);border-radius:2px;display:inline-block"></span>Pendapatan</span>
      <span style="display:flex;align-items:center;gap:4px"><span style="width:10px;height:10px;background:var(--red);border-radius:2px;display:inline-block"></span>Pengeluaran</span>
    </div>
    <div style="display:flex;align-items:flex-end;gap:6px;height:80px;padding:4px 0">
      ${[{p:42,e:22},{p:55,e:28},{p:48,e:25},{p:61,e:30},{p:57,e:32},{p:74,e:38}].map((b,i)=>`
      <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;height:100%;justify-content:flex-end">
        <div style="width:40%;height:${b.e}%;background:${i===5?'var(--red)':'var(--red-light)'};border-radius:3px 3px 0 0;"></div>
        <div style="width:40%;height:${b.p}%;background:${i===5?'var(--blue-mid)':'var(--blue-light)'};border-radius:3px 3px 0 0;"></div>
      </div>`).join('')}
    </div>
    <div class="chart-labels">${['Okt','Nov','Des','Jan','Feb','Mar'].map(m=>`<span>${m}</span>`).join('')}</div>
  </div>
  <div class="card">
    <div class="card-header"><div class="card-title">Status Pembayaran IPL</div></div>
    <div class="progress-wrap" style="margin-bottom:16px">
      <div class="progress-ring-wrap">
        <svg class="progress-ring-svg" width="80" height="80" viewBox="0 0 80 80">
          <circle class="progress-ring-bg" cx="40" cy="40" r="36"/>
          <circle class="progress-ring-fill" cx="40" cy="40" r="36" stroke="var(--teal-mid)" stroke-dasharray="226" stroke-dashoffset="50"/>
        </svg>
        <div class="progress-center"><div class="progress-pct">78%</div><div class="progress-pct-label">Lunas</div></div>
      </div>
      <div style="flex:1">
        <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px"><span style="color:var(--text-secondary)">Lunas</span><span style="font-weight:500">322 unit</span></div>
        <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px"><span style="color:var(--text-secondary)">Belum Bayar</span><span style="font-weight:500">58 unit</span></div>
        <div style="display:flex;justify-content:space-between;font-size:12px"><span style="color:var(--text-secondary)">Tunggakan</span><span style="font-weight:500">32 unit</span></div>
      </div>
    </div>
    <div class="divider-label">Absensi Karyawan Hari Ini</div>
    <div class="bar-container">
      <div class="bar-row"><div class="bar-label">Hadir</div><div class="bar-track"><div class="bar-fill" style="width:89%;background:var(--teal-mid)"></div></div><div class="bar-val">34 org</div></div>
      <div class="bar-row"><div class="bar-label">Izin/Sakit</div><div class="bar-track"><div class="bar-fill" style="width:11%;background:var(--amber-mid)"></div></div><div class="bar-val">4 org</div></div>
    </div>
  </div>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">Aktivitas Admin Terkini</div><button class="btn btn-sm" onclick="navigateTo('sa-audit')">Lihat Audit Log →</button></div>
  <table class="table">
    <thead><tr><th>Timestamp</th><th>Admin</th><th>Divisi</th><th>Aktivitas</th><th>Status</th></tr></thead>
    <tbody>
      <tr><td>09:42</td><td>Rina K.</td><td><span class="pill pill-blue">Keuangan</span></td><td>Generate tagihan IPL April 2026 (440 unit)</td><td><span class="pill pill-teal">Selesai</span></td></tr>
      <tr><td>09:15</td><td>Doni P.</td><td><span class="pill pill-amber">Pemeliharaan</span></td><td>Assign teknisi Roni ke tiket #TK-0088</td><td><span class="pill pill-blue">Proses</span></td></tr>
      <tr><td>08:55</td><td>Agus W.</td><td><span class="pill pill-red">Keamanan</span></td><td>Broadcast pesan darurat — Lift Tower B</td><td><span class="pill pill-teal">Terkirim</span></td></tr>
      <tr><td>08:30</td><td>Sistem</td><td><span class="pill pill-gray">Otomatis</span></td><td>Auto-rekonsiliasi payment gateway Midtrans</td><td><span class="pill pill-teal">Sukses</span></td></tr>
    </tbody>
  </table>
</div>`;

// ══ ABSEN KARYAWAN ══
pages['sa-absen'] = () => `
<div class="filter-row">
  <select class="filter-select"><option>April 2026</option><option>Maret 2026</option></select>
  <select class="filter-select"><option>Semua Divisi</option><option>Keuangan</option><option>Pemeliharaan</option><option>Keamanan</option><option>Kebersihan</option></select>
  <button class="btn btn-sm" onclick="doExport('Rekapitulasi Absen.xlsx')">📥 Export Rekapitulasi</button>
</div>
<div class="stat-grid stat-grid-4">
  <div class="stat-card stat-accent-green"><div class="stat-label">Hadir Hari Ini</div><div class="stat-value">34</div><div class="stat-sub">dari 38 karyawan</div></div>
  <div class="stat-card stat-accent-amber"><div class="stat-label">Izin / Sakit</div><div class="stat-value">3</div><div class="stat-sub">2 izin, 1 sakit</div></div>
  <div class="stat-card stat-accent-red"><div class="stat-label">Tidak Hadir</div><div class="stat-value">1</div><div class="stat-sub">Tanpa keterangan</div></div>
  <div class="stat-card stat-accent"><div class="stat-label">Rata-rata Kehadiran</div><div class="stat-value">91.4%</div><div class="stat-sub">Bulan April 2026</div></div>
</div>
<div class="card">
  <div class="card-header">
    <div><div class="card-title">Daftar Absensi — ${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}</div></div>
    <button class="btn btn-primary" onclick="inputAbsenManual()">+ Input Absen Manual</button>
  </div>
  <table class="table">
    <thead><tr><th>No</th><th>Nama Karyawan</th><th>Divisi</th><th>Jam Masuk</th><th>Jam Keluar</th><th>Status</th><th>Keterangan</th></tr></thead>
    <tbody>
      ${[
        {no:1,nama:'Rina Kurnia',div:'Keuangan',divPill:'pill-blue',masuk:'08:02',keluar:'17:05',status:'Hadir',sP:'pill-teal'},
        {no:2,nama:'Doni Prasetya',div:'Pemeliharaan',divPill:'pill-amber',masuk:'07:55',keluar:'17:00',status:'Hadir',sP:'pill-teal'},
        {no:3,nama:'Agus Wibowo',div:'Keamanan',divPill:'pill-red',masuk:'08:10',keluar:'-',status:'Hadir',sP:'pill-teal'},
        {no:4,nama:'Siti Rahayu',div:'Kebersihan',divPill:'pill-teal',masuk:'06:00',keluar:'14:00',status:'Hadir',sP:'pill-teal'},
        {no:5,nama:'Pak Heri',div:'Pemeliharaan',divPill:'pill-amber',masuk:'-',keluar:'-',status:'Izin',sP:'pill-amber'},
        {no:6,nama:'Pak Roni',div:'Pemeliharaan',divPill:'pill-amber',masuk:'08:30',keluar:'-',status:'Hadir',sP:'pill-teal'},
        {no:7,nama:'Budi Santoso',div:'Management',divPill:'pill-purple',masuk:'09:00',keluar:'-',status:'Hadir',sP:'pill-teal'},
        {no:8,nama:'Dewi Puspita',div:'Kebersihan',divPill:'pill-teal',masuk:'-',keluar:'-',status:'Sakit',sP:'pill-red'},
      ].map(k=>`<tr>
        <td>${k.no}</td>
        <td><strong>${k.nama}</strong></td>
        <td><span class="pill ${k.divPill}">${k.div}</span></td>
        <td style="font-family:monospace">${k.masuk}</td>
        <td style="font-family:monospace">${k.keluar}</td>
        <td><span class="pill ${k.sP}">${k.status}</span></td>
        <td><button class="btn btn-sm" onclick="detailAbsen(k.nama)">Detail</button></td>
      </tr>`).join('')}
    </tbody>
  </table>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">Rekapitulasi Kehadiran — April 2026</div></div>
  <div class="bar-container">
    ${['Keuangan','Pemeliharaan','Keamanan','Kebersihan','Management'].map((d,i)=>{
      const pct = [95,88,92,85,100][i];
      return `<div class="bar-row"><div class="bar-label">${d}</div><div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${pct>=90?'var(--teal-mid)':pct>=85?'var(--amber-mid)':'var(--red)'}"></div></div><div class="bar-val">${pct}%</div></div>`;
    }).join('')}
  </div>
</div>`;

// ══ PUSAT INFORMASI (ADMIN) ══
pages['sa-pusat-info'] = () => `
<div class="filter-row">
  <select class="filter-select"><option>Semua Kategori</option><option>Pengumuman</option><option>Peraturan</option><option>Promo</option><option>Pemeliharaan</option></select>
  <button class="btn btn-primary" onclick="buatInfoBaru()">+ Buat Informasi Baru</button>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">Manajemen Informasi & Pengumuman</div></div>
  <table class="table">
    <thead><tr><th>Judul</th><th>Kategori</th><th>Target</th><th>Tanggal</th><th>Status</th><th>Aksi</th></tr></thead>
    <tbody>
      <tr><td><strong>Pemadaman Listrik Tower B</strong></td><td><span class="pill pill-red">Darurat</span></td><td>Semua</td><td>21 Apr 2026</td><td><span class="pill pill-teal">Tayang</span></td><td><button class="btn btn-sm" onclick="editInfo('Pemadaman Listrik Tower B')">Edit</button></td></tr>
      <tr><td><strong>Kolam Renang Dibuka Kembali</strong></td><td><span class="pill pill-blue">Info</span></td><td>Semua</td><td>20 Apr 2026</td><td><span class="pill pill-teal">Tayang</span></td><td><button class="btn btn-sm" onclick="editInfo('Kolam Renang Dibuka Kembali')">Edit</button></td></tr>
      <tr><td><strong>Promo Sewa Ruang Serbaguna</strong></td><td><span class="pill pill-amber">Promo</span></td><td>Semua</td><td>15 Apr 2026</td><td><span class="pill pill-teal">Tayang</span></td><td><button class="btn btn-sm" onclick="editInfo('Promo Sewa Ruang Serbaguna')">Edit</button></td></tr>
      <tr><td><strong>Peraturan Parkir Baru</strong></td><td><span class="pill pill-gray">Peraturan</span></td><td>Semua</td><td>10 Apr 2026</td><td><span class="pill pill-teal">Tayang</span></td><td><button class="btn btn-sm" onclick="editInfo('Peraturan Parkir Baru')">Edit</button></td></tr>
      <tr><td><strong>Jadwal Pemeliharaan Lift</strong></td><td><span class="pill pill-purple">Pemeliharaan</span></td><td>Tower A</td><td>05 Apr 2026</td><td><span class="pill pill-gray">Selesai</span></td><td><button class="btn btn-sm" onclick="arsipInfo()">Arsip</button></td></tr>
    </tbody>
  </table>
</div>`;

// ══ FASILITAS ADMIN ══
pages['sa-fasilitas'] = () => `
<div class="filter-row"><button class="btn btn-primary" onclick="tambahFasilitas()">+ Tambah Fasilitas</button></div>
<div class="facility-grid">
  ${[
    {icon:'🏊',name:'Kolam Renang',loc:'Lantai G Tower A',jam:'06:00–21:00',status:'Buka',cap:'50 orang',color:'#E6F1FB'},
    {icon:'🏋️',name:'Fitness Center',loc:'Lantai 2 Tower A',jam:'05:00–22:00',status:'Buka',cap:'30 orang',color:'#E1F5EE'},
    {icon:'🎾',name:'Lapangan Tenis',loc:'Rooftop Tower B',jam:'07:00–20:00',status:'Buka',cap:'8 orang',color:'#FAEEDA'},
    {icon:'🎮',name:'Game Room',loc:'Lantai 3 Tower B',jam:'10:00–22:00',status:'Buka',cap:'20 orang',color:'#EEEDFE'},
    {icon:'🏟️',name:'Ruang Serbaguna',loc:'Lantai 1 Tower C',jam:'08:00–22:00',status:'Buka',cap:'200 orang',color:'#EAF3DE'},
    {icon:'🧘',name:'Yoga Studio',loc:'Lantai 4 Tower A',jam:'06:00–21:00',status:'Maintenance',cap:'15 orang',color:'#FCEBEB'},
  ].map(f=>`
  <div class="facility-card">
    <div class="facility-img" style="background:${f.color}">${f.icon}</div>
    <div class="facility-body">
      <div class="facility-name">${f.name}</div>
      <div class="facility-meta">📍 ${f.loc} · ⏰ ${f.jam} · 👥 Maks. ${f.cap}</div>
      ${slotInfo(f.name)}
      <div class="${f.status==='Buka'?'facility-status-open':'facility-status-closed'}">● ${f.status}</div>
      <div style="margin-top:8px;display:flex;gap:6px">
        <button class="btn btn-sm" onclick="editFasilitas('${f.name}')">✏️ Edit</button>
        <button class="btn btn-sm btn-danger" onclick="tutupFasilitas('${f.name}')">🔒 Tutup</button>
      </div>
    </div>
  </div>`).join('')}
</div>`;

// ══ GRAFIK MONITORING (unified) ══
pages['sa-statistik'] = () => {
  setTimeout(() => { drawAllCharts(); }, 80);
  return `
<div class="filter-row">
  <select class="filter-select" onchange="drawAllCharts()"><option>6 Bulan Terakhir</option><option>Q1 2026</option><option>Q4 2025</option></select>
  <button class="btn btn-sm" onclick="doExport('Grafik Monitoring.pdf')">📥 Export PDF</button>
</div>
<div class="stat-grid stat-grid-5" style="margin-bottom:16px">
  <div class="stat-card stat-accent"><div class="stat-label">💰 Total Pendapatan</div><div class="stat-value" style="font-size:17px">Rp 842 Jt</div><div class="stat-trend trend-up">▲ 9.4%</div></div>
  <div class="stat-card stat-accent-red"><div class="stat-label">💸 Total Pengeluaran</div><div class="stat-value" style="font-size:17px">Rp 410 Jt</div><div class="stat-trend trend-neutral">▶ Stabil</div></div>
  <div class="stat-card stat-accent-green"><div class="stat-label">📈 Laba Bersih</div><div class="stat-value" style="font-size:17px">Rp 432 Jt</div><div class="stat-trend trend-up">▲ 15.2%</div></div>
  <div class="stat-card stat-accent-amber"><div class="stat-label">🔧 Total Tiket</div><div class="stat-value" style="font-size:17px">195</div><div class="stat-trend trend-down">▼ 8%</div></div>
  <div class="stat-card stat-accent-purple"><div class="stat-label">🕐 Rata-rata Kehadiran</div><div class="stat-value" style="font-size:17px">91.4%</div><div class="stat-trend trend-up">▲ Baik</div></div>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">📊 Grafik Monitoring Keseluruhan — Semua Data Terintegrasi</div>
      <div class="card-sub">Pendapatan · Pengeluaran · Laba Bersih · Tiket Kerusakan · Kehadiran Karyawan dalam satu tampilan</div>
    </div>
    <div style="display:flex;gap:12px;font-size:11px;align-items:center;flex-wrap:wrap">
      <span style="display:flex;align-items:center;gap:4px"><span style="width:14px;height:3px;background:#378ADD;display:inline-block;border-radius:2px"></span>Pendapatan</span>
      <span style="display:flex;align-items:center;gap:4px"><span style="width:14px;height:3px;background:#A32D2D;display:inline-block;border-radius:2px"></span>Pengeluaran</span>
      <span style="display:flex;align-items:center;gap:4px"><span style="width:14px;height:3px;background:#1D9E75;display:inline-block;border-radius:2px"></span>Laba Bersih</span>
      <span style="display:flex;align-items:center;gap:4px"><span style="width:10px;height:10px;background:#EF9F27;border-radius:2px;display:inline-block"></span>Tiket</span>
      <span style="display:flex;align-items:center;gap:4px"><span style="width:14px;height:3px;background:#1D9E75;display:inline-block;border-radius:2px;border-top:1px dashed #1D9E75"></span>Kehadiran %</span>
    </div>
  </div>
  <canvas id="mainChart" style="width:100%;height:220px;max-height:220px;display:block"></canvas>
  <canvas id="tiketBarChart" style="width:100%;height:80px;max-height:80px;display:block;margin-top:4px"></canvas>
  <div style="display:flex;justify-content:space-around;margin-top:6px;padding-top:6px;border-top:1px solid var(--border-light)">
    ${['Okt','Nov','Des','Jan','Feb','Mar'].map(m=>`<span style="font-size:10px;color:var(--text-tertiary);text-align:center;flex:1">${m}</span>`).join('')}
  </div>
</div>

<div class="grid-2">
  <div class="card">
    <div class="card-header"><div class="card-title">🍩 Komposisi Pengeluaran Bulan Ini</div></div>
    <div style="display:flex;align-items:center;gap:16px">
      <canvas id="donutChart" width="140" height="140" style="flex-shrink:0"></canvas>
      <div style="flex:1;font-size:12px">
        <div style="display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid var(--border-light)"><span style="display:flex;align-items:center;gap:6px"><span style="width:10px;height:10px;background:#185FA5;border-radius:2px;display:inline-block"></span>SDM / Gaji</span><strong>Rp 68 Jt</strong></div>
        <div style="display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid var(--border-light)"><span style="display:flex;align-items:center;gap:6px"><span style="width:10px;height:10px;background:#EF9F27;border-radius:2px;display:inline-block"></span>Operasional</span><strong>Rp 42 Jt</strong></div>
        <div style="display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid var(--border-light)"><span style="display:flex;align-items:center;gap:6px"><span style="width:10px;height:10px;background:#A32D2D;border-radius:2px;display:inline-block"></span>Perbaikan</span><strong>Rp 32 Jt</strong></div>
        <div style="display:flex;justify-content:space-between;padding:6px 0 0"><span style="font-weight:600">Total</span><strong style="color:var(--red)">Rp 142 Jt</strong></div>
      </div>
    </div>
  </div>
  <div class="card">
    <div class="card-header"><div class="card-title">📈 Pendapatan per Sumber & Tower</div></div>
    <div class="divider-label">Per Sumber Pendapatan</div>
    <div class="bar-container">
      <div class="bar-row"><div class="bar-label">IPL</div><div class="bar-track"><div class="bar-fill" style="width:72%;background:var(--blue-mid)"></div></div><div class="bar-val">Rp 605 Jt</div></div>
      <div class="bar-row"><div class="bar-label">Parkir</div><div class="bar-track"><div class="bar-fill" style="width:18%;background:var(--teal-mid)"></div></div><div class="bar-val">Rp 150 Jt</div></div>
      <div class="bar-row"><div class="bar-label">Fasilitas</div><div class="bar-track"><div class="bar-fill" style="width:10%;background:var(--amber-mid)"></div></div><div class="bar-val">Rp 87 Jt</div></div>
    </div>
    <div class="divider-label" style="margin-top:10px">Per Tower</div>
    <div class="bar-container">
      <div class="bar-row"><div class="bar-label">Tower A</div><div class="bar-track"><div class="bar-fill" style="width:80%;background:var(--blue-mid)"></div></div><div class="bar-val">Rp 336 Jt</div></div>
      <div class="bar-row"><div class="bar-label">Tower B</div><div class="bar-track"><div class="bar-fill" style="width:62%;background:var(--teal-mid)"></div></div><div class="bar-val">Rp 260 Jt</div></div>
      <div class="bar-row"><div class="bar-label">Tower C</div><div class="bar-track"><div class="bar-fill" style="width:46%;background:var(--amber-mid)"></div></div><div class="bar-val">Rp 196 Jt</div></div>
    </div>
  </div>
</div>

<div class="grid-2">
  <div class="card">
    <div class="card-header"><div class="card-title">🕐 Kehadiran Karyawan per Divisi</div></div>
    <div class="bar-container">
      ${['Keuangan','Pemeliharaan','Keamanan','Kebersihan','Management'].map((d,i)=>{
        const pct = [95,88,92,85,100][i];
        return `<div class="bar-row"><div class="bar-label" style="font-size:11px">${d}</div><div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${pct>=90?'var(--teal-mid)':pct>=85?'var(--amber-mid)':'var(--red)'}"></div></div><div class="bar-val">${pct}%</div></div>`;
      }).join('')}
    </div>
  </div>
  <div class="card">
    <div class="card-header"><div class="card-title">🔧 Tren Kerusakan Fasilitas</div></div>
    <div class="alert alert-warning" style="margin-bottom:12px"><span class="alert-icon">⚠️</span><div><strong>Rekomendasi:</strong> AC/Pendingin naik 34% — pertimbangkan perawatan massal Tower A.</div></div>
    <div class="bar-container">
      <div class="bar-row"><div class="bar-label" style="font-size:11px">AC / Pendingin</div><div class="bar-track"><div class="bar-fill" style="width:72%;background:var(--red)"></div></div><div class="bar-val">47 tiket</div></div>
      <div class="bar-row"><div class="bar-label" style="font-size:11px">Pipa / Air</div><div class="bar-track"><div class="bar-fill" style="width:45%;background:var(--amber-mid)"></div></div><div class="bar-val">29 tiket</div></div>
      <div class="bar-row"><div class="bar-label" style="font-size:11px">Listrik</div><div class="bar-track"><div class="bar-fill" style="width:28%;background:var(--blue-mid)"></div></div><div class="bar-val">18 tiket</div></div>
      <div class="bar-row"><div class="bar-label" style="font-size:11px">Lift</div><div class="bar-track"><div class="bar-fill" style="width:18%;background:var(--purple)"></div></div><div class="bar-val">12 tiket</div></div>
    </div>
  </div>
</div>`;
};

// ══ LAPORAN KEUANGAN (pendapatan + pengeluaran) ══
pages['sa-laporan'] = () => `
<div class="filter-row">
  <select class="filter-select"><option>Q1 2026 (Jan-Mar)</option><option>Q4 2024</option></select>
  <button class="btn btn-sm" onclick="doExport('Laporan.pdf')">📥 Export PDF</button><button class="btn btn-sm" onclick="doExport('Laporan.xlsx')">📥 Export Excel</button>
</div>
<div class="stat-grid stat-grid-3">
  <div class="stat-card stat-accent"><div class="stat-label">Total Pendapatan Q1</div><div class="stat-value">Rp 842 Jt</div><div class="stat-trend trend-up">▲ 9.4% vs Q4 2024</div></div>
  <div class="stat-card stat-accent-red"><div class="stat-label">Total Pengeluaran Q1</div><div class="stat-value">Rp 410 Jt</div><div class="stat-sub">Operasional + Perbaikan + SDM</div></div>
  <div class="stat-card stat-accent-green"><div class="stat-label">Laba Bersih Q1</div><div class="stat-value">Rp 432 Jt</div><div class="stat-trend trend-up">▲ 15.2%</div></div>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">Laporan Pendapatan per Bulan — Q1 2026</div></div>
  <table class="table">
    <thead><tr><th>Bulan</th><th>Target IPL</th><th>Realisasi IPL</th><th>Parkir</th><th>Fasilitas</th><th>Total Pendapatan</th><th>%</th></tr></thead>
    <tbody>
      <tr><td>Januari 2026</td><td>Rp 286 Jt</td><td>Rp 252 Jt</td><td>Rp 30 Jt</td><td>Rp 12 Jt</td><td><strong>Rp 294 Jt</strong></td><td>88.1%</td></tr>
      <tr><td>Februari 2026</td><td>Rp 286 Jt</td><td>Rp 258 Jt</td><td>Rp 31 Jt</td><td>Rp 13 Jt</td><td><strong>Rp 302 Jt</strong></td><td>90.2%</td></tr>
      <tr><td>Maret 2026</td><td>Rp 286 Jt</td><td>Rp 246 Jt</td><td>Rp 33 Jt</td><td>Rp 14 Jt</td><td><strong>Rp 293 Jt</strong></td><td>86.0%</td></tr>
    </tbody>
  </table>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">Laporan Pengeluaran per Bulan — Q1 2026</div></div>
  <table class="table">
    <thead><tr><th>Bulan</th><th>SDM / Gaji</th><th>Operasional</th><th>Perbaikan</th><th>Kebersihan</th><th>Total Pengeluaran</th></tr></thead>
    <tbody>
      <tr><td>Januari 2026</td><td>Rp 68 Jt</td><td>Rp 22 Jt</td><td>Rp 18 Jt</td><td>Rp 12 Jt</td><td><strong style="color:var(--red)">Rp 120 Jt</strong></td></tr>
      <tr><td>Februari 2026</td><td>Rp 68 Jt</td><td>Rp 24 Jt</td><td>Rp 21 Jt</td><td>Rp 12 Jt</td><td><strong style="color:var(--red)">Rp 125 Jt</strong></td></tr>
      <tr><td>Maret 2026</td><td>Rp 68 Jt</td><td>Rp 25 Jt</td><td>Rp 26 Jt</td><td>Rp 13 Jt</td><td><strong style="color:var(--red)">Rp 132 Jt</strong></td></tr>
    </tbody>
  </table>
</div>`;

// ══ E-BILLING KEUANGAN (semua user dalam 1 halaman + print) ══
pages['keu-tagihan'] = () => `
<div class="filter-row">
  <select class="filter-select"><option>April 2026</option><option>Maret 2026</option></select>
  <select class="filter-select" id="filterStatusTagihan" onchange="filterTagihan()"><option value="">Semua Status</option><option value="Lunas">Lunas</option><option value="Menunggu">Menunggu</option><option value="Terlambat">Terlambat</option></select>
  <div class="search-bar"><span class="search-icon">🔍</span><input class="form-input" id="searchTagihan" placeholder="Cari unit / nama..." oninput="filterTagihan()"/></div>
  <button class="btn btn-primary" onclick="showGenerateModal()">+ Generate Tagihan Otomatis</button>
</div>
<div class="stat-grid stat-grid-4" style="margin-bottom:14px">
  <div class="stat-card stat-accent"><div class="stat-label">Total Tagihan</div><div class="stat-value">440</div><div class="stat-sub">unit · Apr 2026</div></div>
  <div class="stat-card stat-accent-green"><div class="stat-label">Sudah Lunas</div><div class="stat-value" id="countLunas">322</div><div class="stat-sub">Rp 248 Jt terkumpul</div></div>
  <div class="stat-card stat-accent-amber"><div class="stat-label">Menunggu</div><div class="stat-value">58</div><div class="stat-sub">Rp 44.6 Jt pending</div></div>
  <div class="stat-card stat-accent-red"><div class="stat-label">Terlambat</div><div class="stat-value">60</div><div class="stat-sub">Rp 46.2 Jt tunggakan</div></div>
</div>
<div class="card">
  <div class="card-header">
    <div><div class="card-title">Daftar E-Billing Seluruh Penghuni</div><div class="card-sub">Rata-rata IPL: <strong>Rp 770.000/unit/bulan</strong></div></div>
    <button class="btn btn-sm" onclick="doExport('E-Billing April 2026.xlsx')">📥 Export</button>
  </div>
  <table class="table" id="billingTable">
    <thead><tr><th>Unit</th><th>Nama Penghuni</th><th>Tower</th><th>IPL</th><th>Parkir</th><th>Lainnya</th><th>Total</th><th>Status</th><th>Tgl Bayar</th><th>Aksi</th></tr></thead>
    <tbody>
      ${[
        {unit:'12A',nama:'Hendra Gunawan',tower:'A',ipl:'770.000',parkir:'150.000',lain:'0',total:'920.000',status:'Lunas',sP:'pill-teal',tgl:'15 Apr 2026'},
        {unit:'05B',nama:'Maya Sari',tower:'A',ipl:'770.000',parkir:'0',lain:'50.000',total:'820.000',status:'Menunggu',sP:'pill-amber',tgl:'-'},
        {unit:'18C',nama:'Rudi Hartono',tower:'B',ipl:'770.000',parkir:'150.000',lain:'0',total:'920.000',status:'Terlambat',sP:'pill-red',tgl:'-'},
        {unit:'07A',nama:'Dewi Lestari',tower:'A',ipl:'770.000',parkir:'0',lain:'0',total:'770.000',status:'Lunas',sP:'pill-teal',tgl:'12 Apr 2026'},
        {unit:'22B',nama:'Fajar Nugraha',tower:'B',ipl:'770.000',parkir:'150.000',lain:'25.000',total:'945.000',status:'Menunggu',sP:'pill-amber',tgl:'-'},
        {unit:'11B',nama:'Anita Kusuma',tower:'B',ipl:'770.000',parkir:'0',lain:'0',total:'770.000',status:'Terlambat',sP:'pill-red',tgl:'-'},
        {unit:'09C',nama:'Bima Rahardjo',tower:'C',ipl:'770.000',parkir:'150.000',lain:'0',total:'920.000',status:'Menunggu',sP:'pill-amber',tgl:'-'},
      ].map((t,i)=>`<tr id="billingRow_${t.unit}" data-status="${t.status}" data-nama="${t.nama}">
        <td style="font-family:monospace;font-weight:600">${t.unit}</td>
        <td><strong>${t.nama}</strong></td>
        <td>Tower ${t.tower}</td>
        <td>Rp ${t.ipl}</td>
        <td>Rp ${t.parkir}</td>
        <td>Rp ${t.lain}</td>
        <td><strong>Rp ${t.total}</strong></td>
        <td id="status_${t.unit}"><span class="pill ${t.sP}">${t.status}</span></td>
        <td id="tgl_${t.unit}" style="font-size:12px;color:var(--text-secondary)">${t.tgl}</td>
        <td style="display:flex;gap:4px">
          <button class="btn btn-sm" onclick="showInvoice('${t.unit}','${t.nama}','${t.total}')">🖨 Print</button>
          ${t.status !== 'Lunas' ? `<button class="btn btn-sm btn-success" id="konfBtn_${t.unit}" onclick="konfirmasiBayar('${t.unit}','${t.nama}','${t.total}')">✓ Konfirmasi</button>` : '<span style="font-size:11px;color:var(--teal);padding:4px">✓ Lunas</span>'}
        </td>
      </tr>`).join('')}
    </tbody>
  </table>
  <div style="padding:10px 0 4px;font-size:12px;color:var(--text-secondary);border-top:1px solid var(--border-light);margin-top:8px">
    💡 <strong>Rata-rata tagihan IPL:</strong> Rp 770.000/unit/bulan · Parkir: Rp 150.000/kendaraan
  </div>
</div>`;

// ══ LAPORAN PENGELUARAN KEUANGAN ══
pages['keu-pengeluaran'] = () => `
<div class="filter-row">
  <select class="filter-select"><option>April 2026</option><option>Maret 2026</option><option>Q1 2026</option></select>
  <button class="btn btn-primary" onclick="inputPengeluaran()">+ Input Pengeluaran</button>
  <button class="btn btn-sm" onclick="doExport('Data.xlsx')">📥 Export</button>
</div>
<div class="stat-grid stat-grid-4">
  <div class="stat-card stat-accent-red"><div class="stat-label">Total Pengeluaran</div><div class="stat-value">Rp 142 Jt</div><div class="stat-sub">April 2026</div></div>
  <div class="stat-card stat-accent"><div class="stat-label">SDM & Gaji</div><div class="stat-value">Rp 68 Jt</div><div class="stat-sub">47.9% dari total</div></div>
  <div class="stat-card stat-accent-amber"><div class="stat-label">Operasional</div><div class="stat-value">Rp 42 Jt</div><div class="stat-sub">29.6% dari total</div></div>
  <div class="stat-card stat-accent-green"><div class="stat-label">Perbaikan Fasilitas</div><div class="stat-value">Rp 32 Jt</div><div class="stat-sub">22.5% dari total</div></div>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">Detail Pengeluaran — April 2026</div></div>
  <table class="table">
    <thead><tr><th>Tanggal</th><th>Kategori</th><th>Keterangan</th><th>Divisi</th><th>Nominal</th><th>Status</th></tr></thead>
    <tbody>
      ${[
        {tgl:'01 Apr',kat:'SDM/Gaji',ket:'Gaji karyawan bulanan',div:'Semua Divisi',nom:'Rp 68.000.000',sP:'pill-teal'},
        {tgl:'05 Apr',kat:'Operasional',ket:'Listrik & Air Gedung',div:'Keamanan',nom:'Rp 18.500.000',sP:'pill-teal'},
        {tgl:'08 Apr',kat:'Perbaikan',ket:'Ganti pompa air Tower B',div:'Pemeliharaan',nom:'Rp 12.000.000',sP:'pill-teal'},
        {tgl:'10 Apr',kat:'Operasional',ket:'Pengadaan alat kebersihan',div:'Kebersihan',nom:'Rp 3.200.000',sP:'pill-teal'},
        {tgl:'12 Apr',kat:'Perbaikan',ket:'Perbaikan lift Tower A lantai 10',div:'Pemeliharaan',nom:'Rp 8.500.000',sP:'pill-amber'},
        {tgl:'15 Apr',kat:'Operasional',ket:'Internet & keamanan CCTV',div:'Keamanan',nom:'Rp 5.600.000',sP:'pill-teal'},
        {tgl:'18 Apr',kat:'Perbaikan',ket:'Cat ulang koridor Tower C',div:'Pemeliharaan',nom:'Rp 4.200.000',sP:'pill-amber'},
      ].map(p=>`<tr>
        <td>${p.tgl}</td>
        <td><span class="pill pill-red">${p.kat}</span></td>
        <td>${p.ket}</td>
        <td>${p.div}</td>
        <td><strong>${p.nom}</strong></td>
        <td><span class="pill ${p.sP}">${p.sP==='pill-teal'?'Selesai':'Proses'}</span></td>
      </tr>`).join('')}
    </tbody>
  </table>
</div>`;

// ══ CUSTOMER SERVICE LIVE CHAT (realtime + WA) ══
pages['pem-chat'] = () => `
<div class="grid-2" style="height:calc(100vh - 140px)">
  <div class="card" style="display:flex;flex-direction:column;margin-bottom:0;height:100%">
    <div class="card-header" style="margin-bottom:10px"><div class="card-title">💬 Daftar Chat Masuk</div><span class="pill pill-red">3 belum dibaca</span></div>
    <div style="flex:1;overflow-y:auto">
      ${[
        {nama:'Hendra G.',unit:'12A',pesan:'AC saya masih bocor pak, sudah laporan 2 hari lalu',waktu:'09:45',unread:true,avatar:'HG'},
        {nama:'Maya S.',unit:'05B',pesan:'Kapan teknisi datang ke unit saya?',waktu:'09:20',unread:true,avatar:'MS'},
        {nama:'Rudi H.',unit:'18C',pesan:'Terima kasih sudah diperbaiki',waktu:'08:55',unread:false,avatar:'RH'},
        {nama:'Dewi L.',unit:'07A',pesan:'Ada yang bocor di kamar mandi',waktu:'08:30',unread:true,avatar:'DL'},
        {nama:'Fajar N.',unit:'22B',pesan:'Baik pak, ditunggu ya',waktu:'Kemarin',unread:false,avatar:'FN'},
      ].map(c=>`
      <div onclick="setActiveChat(this, '${c.nama}', '${c.unit}')" style="display:flex;align-items:center;gap:10px;padding:10px;border-radius:8px;cursor:pointer;background:${c.unread?'var(--blue-light)':'transparent'}" onmouseover="this.style.background='var(--bg-secondary)'" onmouseout="this.style.background='${c.unread?'var(--blue-light)':'transparent'}'">
        <div style="width:36px;height:36px;border-radius:50%;background:${c.unread?'var(--blue)':'var(--gray-light)'};color:${c.unread?'#fff':'var(--gray)'};display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:600;flex-shrink:0">${c.avatar}</div>
        <div style="flex:1;min-width:0">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span style="font-size:13px;font-weight:600">${c.nama} <span style="font-size:11px;color:var(--text-tertiary)">Unit ${c.unit}</span></span>
            <span style="font-size:10px;color:var(--text-tertiary)">${c.waktu}</span>
          </div>
          <div style="font-size:11px;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c.pesan}</div>
        </div>
        ${c.unread?'<div style="width:8px;height:8px;border-radius:50%;background:var(--blue);flex-shrink:0"></div>':''}
      </div>`).join('')}
    </div>
  </div>
  <div class="card" style="display:flex;flex-direction:column;margin-bottom:0;height:100%">
    <div class="card-header" style="margin-bottom:10px">
      <div>
        <div class="card-title" id="chatWith">Pilih percakapan</div>
        <div style="font-size:11px;color:var(--teal);display:flex;align-items:center;gap:4px"><span class="dot dot-green"></span> Online</div>
      </div>
      <div style="display:flex;gap:6px">
        <button class="btn btn-wa btn-sm" id="btnLanjutWA" onclick="openWAToTenant()" title="WhatsApp langsung ke penghuni ini">📱 Direct WA Penghuni</button>
        <button class="btn btn-sm" onclick="buatTiketDariChat()" title="Buat tiket kerusakan dari chat ini">📋 Buat Tiket</button>
      </div>
    </div>
    <div class="chat-wrap" id="adminChatWrap" style="flex:1;height:auto">
      <div style="text-align:center;color:var(--text-tertiary);font-size:12px;margin-top:40px">Pilih percakapan dari daftar kiri</div>
    </div>
    <div class="chat-input-row">
      <input class="chat-input" id="adminChatInput" placeholder="Tulis balasan..." onkeydown="if(event.key==='Enter')sendAdminMsg()"/>
      <button class="btn btn-primary btn-sm" onclick="sendAdminMsg()">Kirim</button>
    </div>
    <div style="padding-top:8px;font-size:11px;color:var(--text-tertiary);display:flex;align-items:center;gap:6px">
      <span class="dot dot-green"></span> Customer Service aktif · Tombol WA menghubungkan langsung ke WhatsApp penghuni
    </div>
  </div>
</div>

<!-- Modal Buat Tiket dari Chat -->
<div id="tiketChatModal" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:999;align-items:center;justify-content:center">
  <div style="background:#fff;border-radius:16px;padding:28px;width:460px;max-height:90vh;overflow-y:auto;box-shadow:0 20px 60px rgba(0,0,0,0.2)">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px">
      <div>
        <div style="font-size:16px;font-weight:700;color:var(--text-primary)">📋 Buat Tiket Kerusakan</div>
        <div style="font-size:12px;color:var(--text-tertiary);margin-top:2px" id="tiketModalSub">dari percakapan chat</div>
      </div>
      <button onclick="document.getElementById('tiketChatModal').style.display='none'" style="background:none;border:none;font-size:18px;cursor:pointer;color:var(--text-tertiary)">✕</button>
    </div>
    <div style="background:var(--blue-light);border-radius:8px;padding:10px 12px;margin-bottom:16px;font-size:12px;color:var(--blue-dark)">
      💬 Tiket dibuat berdasarkan chat dari penghuni <strong id="tiketNamaPenghuni">-</strong> Unit <strong id="tiketUnitPenghuni">-</strong>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px">
      <div class="form-row" style="margin-bottom:0">
        <div class="form-label">Penghuni</div>
        <input class="form-input" id="tiketPenghuni" readonly style="background:var(--bg-secondary)"/>
      </div>
      <div class="form-row" style="margin-bottom:0">
        <div class="form-label">No. Unit</div>
        <input class="form-input" id="tiketUnit" readonly style="background:var(--bg-secondary)"/>
      </div>
    </div>
    <div class="form-row">
      <div class="form-label">Kategori Kerusakan</div>
      <select class="form-input" id="tiketKategori">
        <option>AC / Pendingin</option>
        <option>Pipa / Air</option>
        <option>Listrik</option>
        <option>Pintu / Jendela</option>
        <option>Lift</option>
        <option>Lainnya</option>
      </select>
    </div>
    <div class="form-row">
      <div class="form-label">Judul Tiket</div>
      <input class="form-input" id="tiketJudul" placeholder="Contoh: AC bocor unit 12A"/>
    </div>
    <div class="form-row">
      <div class="form-label">Deskripsi Masalah</div>
      <textarea class="form-input" id="tiketDeskripsi" rows="3" placeholder="Jelaskan detail kerusakan berdasarkan laporan penghuni..."></textarea>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px">
      <div class="form-row" style="margin-bottom:0">
        <div class="form-label">Prioritas</div>
        <select class="form-input" id="tiketPrioritas">
          <option>🔴 Urgent</option>
          <option>🟡 Normal</option>
          <option>🟢 Rendah</option>
        </select>
      </div>
      <div class="form-row" style="margin-bottom:0">
        <div class="form-label">Assign Teknisi</div>
        <select class="form-input" id="tiketTeknisi">
          <option>Pak Heri</option>
          <option>Pak Roni</option>
          <option>Pak Agus</option>
          <option>— Belum ditentukan —</option>
        </select>
      </div>
    </div>
    <div style="display:flex;gap:8px">
      <button class="btn btn-primary" style="flex:1;justify-content:center;padding:10px" onclick="simpanTiketDariChat()">✓ Buat Tiket Sekarang</button>
      <button class="btn" onclick="document.getElementById('tiketChatModal').style.display='none'" style="padding:10px 16px">Batal</button>
    </div>
  </div>
</div>`;

// ══ SA TOWER ══
pages['sa-tower'] = () => `
<div class="card">
  <div class="card-header">
    <div><div class="card-title">Data Tower / Gedung</div><div class="card-sub">Total 3 tower · 440 unit</div></div>
    <button class="btn btn-primary" onclick="tambahTower()">+ Tambah Tower</button>
  </div>
  <div class="grid-3">
    ${[
      {name:'Tower A',floors:22,units:176,active:168,color:'#185FA5',tenants:['Hendra G.','Maya S.','Dewi L.']},
      {name:'Tower B',floors:20,units:160,active:152,color:'#0F6E56',tenants:['Rudi H.','Fajar N.','Eko P.']},
      {name:'Tower C',floors:14,units:104,active:92,color:'#BA7517',tenants:['Anita K.','Bima R.','Citra D.']},
    ].map(t=>`
    <div class="tower-card">
      <div class="tower-header" style="background:${t.color}">
        <h3>${t.name}</h3>
        <p>${t.floors} lantai · ${t.units} unit</p>
      </div>
      <div class="tower-body">
        <div class="tower-stat"><span class="tower-stat-label">Unit Aktif</span><span class="tower-stat-val">${t.active} unit</span></div>
        <div class="tower-stat"><span class="tower-stat-label">Okupansi</span><span class="tower-stat-val">${Math.round(t.active/t.units*100)}%</span></div>
        <div class="tower-stat"><span class="tower-stat-label">Kosong</span><span class="tower-stat-val">${t.units-t.active} unit</span></div>
        <div style="margin-top:10px;font-size:11px;color:var(--text-tertiary)">Penghuni: ${t.tenants.join(', ')} ...</div>
        <div style="margin-top:10px;display:flex;gap:6px">
          <button class="btn btn-sm" onclick="detailTower(t.name)">Detail</button>
          <button class="btn btn-sm" onclick="editTower(t.name)">Edit</button>
        </div>
      </div>
    </div>`).join('')}
  </div>
</div>`;

// ══ SA UNIT ══
pages['sa-unit'] = () => `
<div class="filter-row">
  <select class="filter-select"><option>Tower A</option><option>Tower B</option><option>Tower C</option><option>Semua Tower</option></select>
  <select class="filter-select"><option>Semua Status</option><option>Dihuni</option><option>Kosong</option></select>
  <div class="search-bar"><span class="search-icon">🔍</span><input class="form-input" placeholder="Cari unit..."/></div>
  <button class="btn btn-primary" onclick="tambahUnit()">+ Tambah Unit</button>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">Data Unit Apartemen</div><div class="card-sub">176 unit Tower A · Halaman 1 dari 8</div></div>
  <table class="table">
    <thead><tr><th>No. Unit</th><th>Tower</th><th>Lantai</th><th>Luas</th><th>Penghuni</th><th>Status</th><th>IPL/Bulan</th><th>Aksi</th></tr></thead>
    <tbody>
      ${[
        {unit:'12A',tower:'A',lt:12,luas:'42 m²',penghuni:'Hendra Gunawan',status:'Dihuni',ipl:'Rp 770.000'},
        {unit:'05B',tower:'A',lt:5,luas:'36 m²',penghuni:'Maya Sari',status:'Dihuni',ipl:'Rp 770.000'},
        {unit:'03A',tower:'A',lt:3,luas:'28 m²',penghuni:'-',status:'Kosong',ipl:'Rp 770.000'},
        {unit:'18C',tower:'B',lt:18,luas:'54 m²',penghuni:'Rudi Hartono',status:'Dihuni',ipl:'Rp 770.000'},
        {unit:'07A',tower:'A',lt:7,luas:'42 m²',penghuni:'Dewi Lestari',status:'Dihuni',ipl:'Rp 770.000'},
      ].map(u=>`<tr><td style="font-family:monospace;font-weight:600">${u.unit}</td><td>Tower ${u.tower}</td><td>Lt. ${u.lt}</td><td>${u.luas}</td><td>${u.penghuni}</td><td><span class="pill ${u.status==='Dihuni'?'pill-teal':'pill-gray'}">${u.status}</span></td><td>${u.ipl}</td><td><button class="btn btn-sm" onclick="detailAbsen(k.nama)">Detail</button></td></tr>`).join('')}
    </tbody>
  </table>
</div>`;

// ══ SA PENGHUNI ══
pages['sa-penghuni'] = () => `
<div class="filter-row">
  <div class="search-bar"><span class="search-icon">🔍</span><input class="form-input" placeholder="Cari nama, unit, KTP..."/></div>
  <button class="btn btn-primary" onclick="tambahPenghuni()">+ Tambah Penghuni</button>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">Data Penghuni</div><div class="card-sub">412 penghuni aktif</div></div>
  <table class="table">
    <thead><tr><th>Nama</th><th>Unit</th><th>Tower</th><th>No. Telepon</th><th>Tgl Masuk</th><th>Status</th><th>Aksi</th></tr></thead>
    <tbody>
      <tr><td>Hendra Gunawan</td><td>12A</td><td>Tower A</td><td>0889-7528-5486</td><td>15 Jan 2023</td><td><span class="pill pill-teal">Aktif</span></td><td><button class="btn btn-sm" onclick="detailPenghuni('Hendra Gunawan')">Detail</button></td></tr>
      <tr><td>Maya Sari</td><td>05B</td><td>Tower A</td><td>082345678901</td><td>01 Mar 2022</td><td><span class="pill pill-teal">Aktif</span></td><td><button class="btn btn-sm" onclick="detailPenghuni('Maya Sari')">Detail</button></td></tr>
      <tr><td>Rudi Hartono</td><td>18C</td><td>Tower B</td><td>083456789012</td><td>10 Jun 2023</td><td><span class="pill pill-teal">Aktif</span></td><td><button class="btn btn-sm" onclick="detailPenghuni('Rudi Hartono')">Detail</button></td></tr>
    </tbody>
  </table>
</div>`;

// ══ VERIFIKASI ══
// State verifikasi — disimpan di luar page renderer agar tidak reset
const verifData = [
  {nama:'Eko Prasetyo', unit:'03A', email:'eko.p@email.com', dok:'KTP ✓ · KK ✓', lengkap:true,  status:'menunggu'},
  {nama:'Anita Kusuma', unit:'11B', email:'anita.k@email.com', dok:'KTP ✓ · KK ✗', lengkap:false, status:'menunggu'},
  {nama:'Bima Rahardjo', unit:'22C', email:'bima.r@email.com', dok:'KTP ✓ · KK ✓', lengkap:true,  status:'menunggu'},
];

pages['sa-verif'] = () => {
  const pending = verifData.filter(v => v.status === 'menunggu').length;
  const approved = verifData.filter(v => v.status === 'disetujui');
  return `
<div class="card">
  <div class="card-header">
    <div class="card-title">Verifikasi Akun Baru</div>
    <span class="pill pill-amber">${pending} menunggu</span>
  </div>
  <table class="table">
    <thead><tr><th>Nama</th><th>Unit</th><th>Email</th><th>Dokumen</th><th>Tgl Daftar</th><th>Status</th><th>Aksi</th></tr></thead>
    <tbody>
      ${verifData.map((v,i) => `<tr style="opacity:${v.status==='menunggu'?'1':'0.6'}">
        <td><strong>${v.nama}</strong></td>
        <td style="font-family:monospace">${v.unit}</td>
        <td>${v.email}</td>
        <td><span class="pill ${v.lengkap?'pill-teal':'pill-red'}">${v.dok}</span></td>
        <td>21 Apr 2026</td>
        <td>${
          v.status === 'menunggu'   ? '<span class="pill pill-amber">Menunggu</span>' :
          v.status === 'disetujui' ? '<span class="pill pill-teal">✓ Disetujui</span>' :
                                     '<span class="pill pill-red">✗ Ditolak</span>'
        }</td>
        <td style="display:flex;gap:4px">
          ${v.status === 'menunggu' ? (
            v.lengkap
              ? `<button class="btn btn-success btn-sm" onclick="setujuiAkun(${i})">✓ Setujui</button>
                 <button class="btn btn-danger btn-sm" onclick="tolakAkun(${i})">✗ Tolak</button>`
              : `<button class="btn btn-sm" style="opacity:0.4" disabled>✗ Dok. Kurang</button>
                 <button class="btn btn-danger btn-sm" onclick="tolakAkun(${i})">✗ Tolak</button>`
          ) : `<span style="font-size:11px;color:var(--text-tertiary)">Selesai</span>`}
        </td>
      </tr>`).join('')}
    </tbody>
  </table>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">Akun Sudah Diverifikasi</div></div>
  <table class="table">
    <thead><tr><th>Nama</th><th>Unit</th><th>Email</th><th>Tgl Verif</th><th>Status</th></tr></thead>
    <tbody>
      <tr><td>Hendra Gunawan</td><td>12A</td><td>hendra.g@email.com</td><td>15 Jan 2023</td><td><span class="pill pill-teal">✓ Aktif</span></td></tr>
      <tr><td>Maya Sari</td><td>05B</td><td>maya.s@email.com</td><td>01 Mar 2022</td><td><span class="pill pill-teal">✓ Aktif</span></td></tr>
      <tr><td>Rudi Hartono</td><td>18C</td><td>rudi.h@email.com</td><td>10 Jun 2023</td><td><span class="pill pill-teal">✓ Aktif</span></td></tr>
      ${verifData.filter(v=>v.status==='disetujui').map(v=>`
      <tr><td>${v.nama}</td><td>${v.unit}</td><td>${v.email}</td><td>${new Date().toLocaleDateString('id-ID',{day:'2-digit',month:'short',year:'numeric'})}</td><td><span class="pill pill-teal">✓ Aktif</span></td></tr>`).join('')}
    </tbody>
  </table>
</div>`;
};

// ══ ADMIN DIVISI ══
pages['sa-admin-divisi'] = () => `
<div class="card">
  <div class="card-header"><div class="card-title">Data Admin Divisi</div><button class="btn btn-primary" onclick="tambahAdmin()">+ Tambah Admin</button></div>
  <table class="table">
    <thead><tr><th>Nama</th><th>Divisi</th><th>Email</th><th>Telp</th><th>Status</th><th>Aksi</th></tr></thead>
    <tbody>
      <tr><td>Rina Kurnia</td><td><span class="pill pill-blue">Keuangan</span></td><td>rina.k@simantap.id</td><td>081-2345-6789</td><td><span class="pill pill-teal">Aktif</span></td><td><button class="btn btn-sm" onclick="editAdmin('Rina Kurnia')">Edit</button></td></tr>
      <tr><td>Doni Prasetya</td><td><span class="pill pill-amber">Pemeliharaan</span></td><td>doni.p@simantap.id</td><td>082-3456-7890</td><td><span class="pill pill-teal">Aktif</span></td><td><button class="btn btn-sm" onclick="editAdmin('Doni Prasetya')">Edit</button></td></tr>
      <tr><td>Agus Wibowo</td><td><span class="pill pill-red">Keamanan</span></td><td>agus.w@simantap.id</td><td>083-4567-8901</td><td><span class="pill pill-teal">Aktif</span></td><td><button class="btn btn-sm" onclick="editAdmin('Agus Wibowo')">Edit</button></td></tr>
      <tr><td>Siti Rahayu</td><td><span class="pill pill-teal">Kebersihan</span></td><td>siti.r@simantap.id</td><td>084-5678-9012</td><td><span class="pill pill-teal">Aktif</span></td><td><button class="btn btn-sm" onclick="editAdmin('Siti Rahayu')">Edit</button></td></tr>
    </tbody>
  </table>
</div>`;

// ══ AUDIT LOG ══
pages['sa-audit'] = () => `
<div class="filter-row">
  <select class="filter-select"><option>Hari ini</option><option>7 hari terakhir</option><option>30 hari terakhir</option></select>
  <select class="filter-select"><option>Semua Admin</option><option>Rina K.</option><option>Doni P.</option></select>
  <button class="btn btn-sm" onclick="doExport('Audit Log.xlsx')">📥 Export Log</button>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">Audit Log Aktivitas</div></div>
  <table class="table">
    <thead><tr><th>Waktu</th><th>Admin</th><th>Divisi</th><th>Aksi</th><th>Detail</th><th>IP</th></tr></thead>
    <tbody>
      ${[
        {waktu:'09:42:13',admin:'Rina K.',div:'Keuangan',divP:'pill-blue',aksi:'Generate Tagihan',detail:'Tagihan IPL April 2026 · 440 unit',ip:'192.168.1.42'},
        {waktu:'09:15:07',admin:'Doni P.',div:'Pemeliharaan',divP:'pill-amber',aksi:'Assign Teknisi',detail:'TK-0088 → Pak Roni',ip:'192.168.1.55'},
        {waktu:'08:55:44',admin:'Agus W.',div:'Keamanan',divP:'pill-red',aksi:'Broadcast Darurat',detail:'Lift Tower B bermasalah',ip:'192.168.1.33'},
        {waktu:'08:30:00',admin:'Sistem',div:'Otomatis',divP:'pill-gray',aksi:'Auto Rekonsiliasi',detail:'Midtrans payment gateway',ip:'127.0.0.1'},
        {waktu:'07:00:00',admin:'Siti R.',div:'Kebersihan',divP:'pill-teal',aksi:'Update Jadwal',detail:'Jadwal Minggu ke-14 2026',ip:'192.168.1.61'},
      ].map(a=>`<tr><td style="font-family:monospace;font-size:11px">${a.waktu}</td><td><strong>${a.admin}</strong></td><td><span class="pill ${a.divP}">${a.div}</span></td><td>${a.aksi}</td><td style="font-size:12px;color:var(--text-secondary)">${a.detail}</td><td style="font-family:monospace;font-size:11px">${a.ip}</td></tr>`).join('')}
    </tbody>
  </table>
</div>`;

// ══ KEUANGAN DASHBOARD ══
pages['keu-dashboard'] = () => `
<div class="stat-grid stat-grid-4">
  <div class="stat-card stat-accent"><div class="stat-label">Tagihan Bulan Ini</div><div class="stat-value">Rp 339 Jt</div><div class="stat-sub">440 unit · Rp 770rb/unit avg</div></div>
  <div class="stat-card stat-accent-green"><div class="stat-label">Sudah Terbayar</div><div class="stat-value">Rp 248 Jt</div><div class="stat-trend trend-up">▲ 78.1% realisasi</div></div>
  <div class="stat-card stat-accent-amber"><div class="stat-label">Menunggu</div><div class="stat-value">Rp 44.6 Jt</div><div class="stat-sub">58 unit belum bayar</div></div>
  <div class="stat-card stat-accent-red"><div class="stat-label">Tunggakan</div><div class="stat-value">Rp 46.2 Jt</div><div class="stat-sub">60 unit terlambat</div></div>
</div>
<div class="grid-2">
  <div class="card">
    <div class="card-header"><div class="card-title">Tren Pendapatan 6 Bulan</div></div>
    <div class="mini-chart">${[{v:42},{v:55},{v:48},{v:61},{v:57},{v:74}].map((b,i)=>`<div class="mc-bar" style="height:${b.v}%;background:${i===5?'var(--blue-mid)':'var(--blue-light)'}"></div>`).join('')}</div>
    <div class="chart-labels">${['Okt','Nov','Des','Jan','Feb','Mar'].map(m=>`<span>${m}</span>`).join('')}</div>
  </div>
  <div class="card">
    <div class="card-header"><div class="card-title">Pengeluaran Bulan Ini</div><button class="btn btn-sm" onclick="navigateTo('keu-pengeluaran')">Lihat Detail →</button></div>
    <div class="bar-container">
      <div class="bar-row"><div class="bar-label">SDM / Gaji</div><div class="bar-track"><div class="bar-fill" style="width:72%;background:var(--blue-mid)"></div></div><div class="bar-val">Rp 68 Jt</div></div>
      <div class="bar-row"><div class="bar-label">Operasional</div><div class="bar-track"><div class="bar-fill" style="width:44%;background:var(--amber-mid)"></div></div><div class="bar-val">Rp 42 Jt</div></div>
      <div class="bar-row"><div class="bar-label">Perbaikan</div><div class="bar-track"><div class="bar-fill" style="width:34%;background:var(--red)"></div></div><div class="bar-val">Rp 32 Jt</div></div>
    </div>
  </div>
</div>`;

// ══ REKONSILIASI ══
pages['keu-pembayaran'] = () => `
<div class="filter-row"><select class="filter-select"><option>April 2026</option></select><button class="btn btn-sm" onclick="doExport('Data.xlsx')">📥 Export</button></div>
<div class="card">
  <div class="card-header"><div class="card-title">Rekonsiliasi Pembayaran (Payment Gateway)</div><span class="pill pill-green">Auto-sync Midtrans</span></div>
  <table class="table">
    <thead><tr><th>ID Transaksi</th><th>Unit</th><th>Nama</th><th>Jumlah</th><th>Gateway</th><th>Tgl Bayar</th><th>Status</th></tr></thead>
    <tbody>
      <tr><td style="font-family:monospace">TXN-202604-0012</td><td>12A</td><td>Hendra G.</td><td>Rp 920.000</td><td>Transfer Bank</td><td>20 Apr 2026</td><td><span class="pill pill-teal">Sukses</span></td></tr>
      <tr><td style="font-family:monospace">TXN-202604-0011</td><td>07A</td><td>Dewi L.</td><td>Rp 770.000</td><td>GoPay</td><td>19 Apr 2026</td><td><span class="pill pill-teal">Sukses</span></td></tr>
      <tr><td style="font-family:monospace">TXN-202604-0010</td><td>15B</td><td>Eko P.</td><td>Rp 920.000</td><td>OVO</td><td>18 Apr 2026</td><td><span class="pill pill-teal">Sukses</span></td></tr>
      <tr><td style="font-family:monospace">TXN-202604-0009</td><td>22B</td><td>Fajar N.</td><td>Rp 945.000</td><td>Transfer Bank</td><td>17 Apr 2026</td><td><span class="pill pill-amber">Pending</span></td></tr>
    </tbody>
  </table>
</div>`;

// ══ LAPORAN KEUANGAN (keuangan divisi) ══
pages['keu-laporan'] = () => `
<div class="filter-row">
  <select class="filter-select"><option>Q1 2026 (Jan-Mar)</option></select>
  <button class="btn btn-sm" onclick="doExport('Laporan.pdf')">📥 Export PDF</button>
</div>
<div class="stat-grid stat-grid-3">
  <div class="stat-card stat-accent"><div class="stat-label">Total Pendapatan Q1</div><div class="stat-value">Rp 842 Jt</div><div class="stat-trend trend-up">▲ 9.4%</div></div>
  <div class="stat-card stat-accent-green"><div class="stat-label">Realisasi Rata-Rata</div><div class="stat-value">89.2%</div><div class="stat-sub">dari target Q1</div></div>
  <div class="stat-card stat-accent-amber"><div class="stat-label">Total Piutang Q1</div><div class="stat-value">Rp 92 Jt</div><div class="stat-sub">Sebagian sudah tertagih</div></div>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">Laporan per Bulan — Q1 2026</div></div>
  <table class="table">
    <thead><tr><th>Bulan</th><th>Target IPL</th><th>Realisasi</th><th>Parkir</th><th>Fasilitas</th><th>Total</th><th>%</th></tr></thead>
    <tbody>
      <tr><td>Januari 2026</td><td>Rp 286 Jt</td><td>Rp 252 Jt</td><td>Rp 30 Jt</td><td>Rp 12 Jt</td><td>Rp 294 Jt</td><td>88.1%</td></tr>
      <tr><td>Februari 2026</td><td>Rp 286 Jt</td><td>Rp 258 Jt</td><td>Rp 31 Jt</td><td>Rp 13 Jt</td><td>Rp 302 Jt</td><td>90.2%</td></tr>
      <tr><td>Maret 2026</td><td>Rp 286 Jt</td><td>Rp 246 Jt</td><td>Rp 33 Jt</td><td>Rp 14 Jt</td><td>Rp 293 Jt</td><td>86.0%</td></tr>
    </tbody>
  </table>
</div>`;

// ══ PEMELIHARAAN DASHBOARD ══
pages['pem-dashboard'] = () => `
<div class="stat-grid stat-grid-4">
  <div class="stat-card stat-accent-red"><div class="stat-label">Tiket Urgent</div><div class="stat-value">2</div><div class="stat-sub">Perlu segera ditangani</div></div>
  <div class="stat-card stat-accent"><div class="stat-label">Dalam Proses</div><div class="stat-value">8</div><div class="stat-sub">Teknisi sedang bekerja</div></div>
  <div class="stat-card stat-accent-green"><div class="stat-label">Selesai Bulan Ini</div><div class="stat-value">47</div><div class="stat-trend trend-up">▲ Baik</div></div>
  <div class="stat-card stat-accent-amber"><div class="stat-label">Avg Penyelesaian</div><div class="stat-value">1.2 hari</div><div class="stat-sub">Target: < 2 hari</div></div>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">Tiket Aktif Terkini</div><button class="btn btn-sm" onclick="navigateTo('pem-tiket')">Lihat Semua →</button></div>
  ${[
    {id:'TK-0088',judul:'AC bocor di Unit 18C',unit:'18C',tgl:'21 Apr',status:'Urgent',sP:'ticket-card-urgent',pil:'pill-red'},
    {id:'TK-0087',judul:'Kran kamar mandi menetes',unit:'12A',tgl:'20 Apr',status:'Proses',sP:'ticket-card-proses',pil:'pill-blue'},
    {id:'TK-0086',judul:'Pintu lift berbunyi',unit:'Tower B',tgl:'19 Apr',status:'Proses',sP:'ticket-card-proses',pil:'pill-blue'},
  ].map(t=>`
  <div class="ticket-card ${t.sP}">
    <div class="ticket-top"><span class="ticket-id">${t.id}</span><span class="pill ${t.pil}">${t.status}</span></div>
    <div class="ticket-title">${t.judul}</div>
    <div class="ticket-meta">📍 ${t.unit} · 📅 ${t.tgl}</div>
  </div>`).join('')}
</div>`;

// ══ TIKET ══
pages['pem-tiket'] = () => `
<div class="filter-row">
  <select class="filter-select"><option>Semua Status</option><option>Urgent</option><option>Proses</option><option>Selesai</option></select>
  <div class="search-bar"><span class="search-icon">🔍</span><input class="form-input" placeholder="Cari tiket..."/></div>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">Daftar Tiket Kerusakan</div><span class="pill pill-amber">8 aktif</span></div>
  ${[
    {id:'TK-0088',judul:'AC bocor di Unit 18C',unit:'18C',tgl:'21 Apr',tek:'Belum',status:'Urgent',sP:'ticket-card-urgent',pil:'pill-red'},
    {id:'TK-0087',judul:'Kran kamar mandi menetes',unit:'12A',tgl:'20 Apr',tek:'Pak Heri',status:'Proses',sP:'ticket-card-proses',pil:'pill-blue'},
    {id:'TK-0086',judul:'Pintu lift berbunyi',unit:'Tower B',tgl:'19 Apr',tek:'Pak Roni',status:'Proses',sP:'ticket-card-proses',pil:'pill-blue'},
    {id:'TK-0085',judul:'Saklar lampu mati',unit:'05B',tgl:'18 Apr',tek:'Pak Heri',status:'Selesai',sP:'ticket-card-selesai',pil:'pill-teal'},
  ].map(t=>`
  <div class="ticket-card ${t.sP}">
    <div class="ticket-top"><span class="ticket-id">${t.id}</span><span class="pill ${t.pil}">${t.status}</span></div>
    <div class="ticket-title">${t.judul}</div>
    <div class="ticket-meta">📍 Unit ${t.unit} · 📅 ${t.tgl} · 👷 Teknisi: ${t.tek}</div>
    <div style="margin-top:8px;display:flex;gap:6px">
      <button class="btn btn-sm" onclick="assignTeknisi('TK-00'+Math.floor(Math.random()*99))">Assign Teknisi</button>
      <button class="btn btn-sm btn-success" onclick="tandaiSelesai('TK-00'+Math.floor(Math.random()*99))">Tandai Selesai</button>
    </div>
  </div>`).join('')}
</div>`;

// ══ RIWAYAT PERBAIKAN ══
pages['pem-riwayat'] = () => `
<div class="card">
  <div class="card-header"><div class="card-title">Riwayat Perbaikan Selesai</div><button class="btn btn-sm" onclick="doExport('Data.xlsx')">📥 Export</button></div>
  <table class="table">
    <thead><tr><th>ID Tiket</th><th>Kerusakan</th><th>Unit</th><th>Teknisi</th><th>Selesai</th><th>Durasi</th><th>Status</th></tr></thead>
    <tbody>
      <tr><td style="font-family:monospace">TK-0085</td><td>Saklar lampu mati</td><td>05B</td><td>Pak Heri</td><td>18 Apr</td><td>3 jam</td><td><span class="pill pill-teal">Selesai</span></td></tr>
      <tr><td style="font-family:monospace">TK-0071</td><td>Kran kamar mandi menetes</td><td>12A</td><td>Pak Heri</td><td>16 Mar</td><td>1 hari</td><td><span class="pill pill-teal">Selesai</span></td></tr>
      <tr><td style="font-family:monospace">TK-0065</td><td>Saklar lampu mati</td><td>05B</td><td>Pak Roni</td><td>10 Mar</td><td>4 jam</td><td><span class="pill pill-teal">Selesai</span></td></tr>
    </tbody>
  </table>
</div>`;

// ══ KEAMANAN DASHBOARD ══
pages['kea-dashboard'] = () => `
<div class="stat-grid stat-grid-4">
  <div class="stat-card stat-accent"><div class="stat-label">Tamu Hari Ini</div><div class="stat-value">24</div><div class="stat-sub">QR Code aktif</div></div>
  <div class="stat-card stat-accent-green"><div class="stat-label">Kendaraan Parkir</div><div class="stat-value">312</div><div class="stat-sub">dari 380 slot tersedia</div></div>
  <div class="stat-card stat-accent-amber"><div class="stat-label">Insiden Hari Ini</div><div class="stat-value">0</div><div class="stat-trend trend-up">▲ Aman</div></div>
  <div class="stat-card stat-accent-red"><div class="stat-label">Broadcast Terakhir</div><div class="stat-value">2 jam</div><div class="stat-sub">Lift Tower B</div></div>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">Log Tamu Terkini</div><button class="btn btn-sm" onclick="navigateTo('kea-tamu')">Lihat Semua</button></div>
  ${[
    {nama:'Budi Susanto',tujuan:'12A · Hendra G.',masuk:'09:30',ket:'Tamu pribadi'},
    {nama:'Delivery JNE',tujuan:'05B · Maya S.',masuk:'09:15',ket:'Pengiriman paket'},
    {nama:'Dr. Rina',tujuan:'18C · Rudi H.',masuk:'08:45',ket:'Kunjungan keluarga'},
  ].map(t=>`
  <div class="visitor-row">
    <div class="qr-icon">QR</div>
    <div style="flex:1">
      <div class="visitor-name">${t.nama}</div>
      <div class="visitor-meta">📍 ${t.tujuan} · ⏰ Masuk ${t.masuk} · ${t.ket}</div>
    </div>
    <span class="pill pill-teal">Di Dalam</span>
  </div>`).join('')}
</div>`;

// ══ LOG TAMU ══
pages['kea-tamu'] = () => `
<div class="filter-row"><button class="btn btn-primary" onclick="daftarkanTamu()">+ Daftarkan Tamu</button><button class="btn btn-sm" onclick="scanQR()">🔍 Scan QR</button></div>
<div class="card">
  <div class="card-header"><div class="card-title">Log Tamu — QR Code</div></div>
  <table class="table">
    <thead><tr><th>QR</th><th>Nama Tamu</th><th>Tujuan Unit</th><th>Masuk</th><th>Keluar</th><th>Keperluan</th><th>Status</th></tr></thead>
    <tbody>
      <tr><td><div class="qr-icon">QR</div></td><td>Budi Susanto</td><td>12A · Hendra G.</td><td>09:30</td><td>-</td><td>Tamu pribadi</td><td><span class="pill pill-teal">Di Dalam</span></td></tr>
      <tr><td><div class="qr-icon">QR</div></td><td>Delivery JNE</td><td>05B · Maya S.</td><td>09:15</td><td>09:20</td><td>Pengiriman</td><td><span class="pill pill-gray">Keluar</span></td></tr>
    </tbody>
  </table>
</div>`;

// ══ LOG PARKIR ══
pages['kea-parkir'] = () => `
<div class="stat-grid stat-grid-3">
  <div class="stat-card stat-accent"><div class="stat-label">Slot Terisi</div><div class="stat-value">312/380</div><div class="stat-sub">82.1% kapasitas</div></div>
  <div class="stat-card stat-accent-green"><div class="stat-label">Pendapatan Parkir</div><div class="stat-value">Rp 34 Jt</div><div class="stat-sub">Bulan April</div></div>
  <div class="stat-card stat-accent-amber"><div class="stat-label">Kendaraan Non-Penghuni</div><div class="stat-value">48</div><div class="stat-sub">Tamu / harian</div></div>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">Log Parkir Real-time</div></div>
  <table class="table">
    <thead><tr><th>Plat</th><th>Jenis</th><th>Penghuni</th><th>Masuk</th><th>Keluar</th><th>Biaya</th></tr></thead>
    <tbody>
      <tr><td style="font-family:monospace">L 1234 AB</td><td>Mobil</td><td>Hendra G. · 12A</td><td>08:30</td><td>-</td><td>-</td></tr>
      <tr><td style="font-family:monospace">W 5678 CD</td><td>Motor</td><td>Maya S. · 05B</td><td>08:15</td><td>-</td><td>-</td></tr>
      <tr><td style="font-family:monospace">AB 9999 ZZ</td><td>Mobil</td><td>Tamu</td><td>07:00</td><td>09:00</td><td>Rp 10.000</td></tr>
    </tbody>
  </table>
</div>`;

// ══ BROADCAST ══
pages['kea-broadcast'] = () => `
<div class="card">
  <div class="card-header"><div class="card-title">Kirim Broadcast Pesan Darurat</div></div>
  <div class="form-grid">
    <div class="form-row"><div class="form-label">Target Penerima</div><select class="form-input"><option>Semua Penghuni</option><option>Tower A</option><option>Tower B</option><option>Tower C</option></select></div>
    <div class="form-row"><div class="form-label">Prioritas</div><select class="form-input"><option>🔴 Darurat</option><option>🟡 Penting</option><option>🔵 Informasi</option></select></div>
  </div>
  <div class="form-row"><div class="form-label">Judul Pesan</div><input class="form-input" placeholder="Judul pesan darurat..."/></div>
  <div class="form-row"><div class="form-label">Isi Pesan</div><textarea class="form-input" rows="4" placeholder="Tulis isi pesan darurat..."></textarea></div>
  <button class="btn btn-danger" style="width:100%;justify-content:center;padding:10px" onclick="kirimBroadcast()">📢 Kirim Broadcast Sekarang</button>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">Riwayat Broadcast</div></div>
  <table class="table">
    <thead><tr><th>Waktu</th><th>Judul</th><th>Target</th><th>Prioritas</th><th>Terkirim</th></tr></thead>
    <tbody>
      <tr><td>21 Apr 09:00</td><td>Pemadaman Listrik Tower B</td><td>Tower B</td><td><span class="pill pill-red">Darurat</span></td><td><span class="pill pill-teal">412 penerima</span></td></tr>
      <tr><td>18 Apr 14:30</td><td>Kolam Renang Ditutup Sementara</td><td>Semua</td><td><span class="pill pill-blue">Info</span></td><td><span class="pill pill-teal">412 penerima</span></td></tr>
    </tbody>
  </table>
</div>`;

// ══ KEBERSIHAN ══
pages['keb-jadwal'] = () => `
<div class="card">
  <div class="card-header"><div class="card-title">Jadwal Kebersihan Minggu Ini</div><button class="btn btn-primary" onclick="tambahJadwal()">+ Tambah Jadwal</button></div>
  ${['Senin, 21 Apr','Selasa, 22 Apr','Rabu, 23 Apr'].map((hari,i)=>`
  <div class="clean-day">
    <div class="clean-day-label">${hari}</div>
    ${[
      {area:'Lobby Tower A',waktu:'06:00–08:00',tim:'Tim A',dot:'var(--blue-mid)'},
      {area:'Koridor Lt. 1-5',waktu:'08:00–10:00',tim:'Tim B',dot:'var(--teal-mid)'},
      {area:i===0?'Kolam Renang':i===1?'Area Parkir':'Taman Outdoor',waktu:'10:00–12:00',tim:'Tim C',dot:'var(--amber-mid)'},
    ].map(s=>`
    <div class="clean-slot">
      <div class="clean-dot" style="background:${s.dot}"></div>
      <div class="clean-area">${s.area}</div>
      <div class="clean-time">${s.waktu}</div>
      <span class="pill pill-blue">${s.tim}</span>
    </div>`).join('')}
  </div>`).join('')}
</div>`;

pages['keb-request'] = () => `
<div class="card">
  <div class="card-header"><div class="card-title">Permintaan Cleaning Service</div><span class="pill pill-amber">5 menunggu</span></div>
  <table class="table">
    <thead><tr><th>Unit</th><th>Nama</th><th>Layanan</th><th>Tgl Permintaan</th><th>Jadwal</th><th>Status</th><th>Aksi</th></tr></thead>
    <tbody>
      <tr><td>12A</td><td>Hendra G.</td><td>Deep cleaning</td><td>20 Apr</td><td>22 Apr 09:00</td><td><span class="pill pill-blue">Terjadwal</span></td><td><button class="btn btn-sm" onclick="detailCleaning('12A')">Detail</button></td></tr>
      <tr><td>05B</td><td>Maya S.</td><td>Cuci sofa</td><td>20 Apr</td><td>-</td><td><span class="pill pill-amber">Menunggu</span></td><td><button class="btn btn-sm" onclick="jadwalkanCleaning('05B')">Jadwalkan</button></td></tr>
      <tr><td>22B</td><td>Fajar N.</td><td>General cleaning</td><td>19 Apr</td><td>21 Apr 14:00</td><td><span class="pill pill-teal">Selesai</span></td><td><button class="btn btn-sm" onclick="detailCleaning('22B')">Detail</button></td></tr>
    </tbody>
  </table>
</div>`;

pages['keb-riwayat'] = () => `
<div class="card">
  <div class="card-header"><div class="card-title">Riwayat Pekerjaan Kebersihan</div></div>
  <table class="table">
    <thead><tr><th>Tanggal</th><th>Area</th><th>Tim</th><th>Durasi</th><th>Status</th></tr></thead>
    <tbody>
      <tr><td>21 Apr 2026</td><td>Lobby Tower A</td><td>Tim A</td><td>06:00–08:00</td><td><span class="pill pill-teal">Selesai</span></td></tr>
      <tr><td>21 Apr 2026</td><td>Koridor Lt. 1-5 Tower A</td><td>Tim B</td><td>08:00–10:00</td><td><span class="pill pill-teal">Selesai</span></td></tr>
      <tr><td>20 Apr 2026</td><td>Area Kolam Renang</td><td>Tim C</td><td>06:00–08:00</td><td><span class="pill pill-teal">Selesai</span></td></tr>
    </tbody>
  </table>
</div>`;

// ══ ABSENSI KARYAWAN KEUANGAN ══
pages['keu-absen'] = () => `
<div class="filter-row">
  <select class="filter-select"><option>April 2026</option><option>Maret 2026</option></select>
  <button class="btn btn-primary btn-sm" onclick="showToast('✅ Absensi berhasil dicatat!','success')">+ Catat Absensi</button>
  <button class="btn btn-sm" onclick="doExport('Absensi_Keuangan.xlsx')">📥 Export</button>
</div>
<div class="stat-grid stat-grid-4" style="margin-bottom:16px">
  <div class="stat-card stat-accent"><div class="stat-label">Total Karyawan</div><div class="stat-value">5</div><div class="stat-sub">Divisi Keuangan</div></div>
  <div class="stat-card stat-accent-green"><div class="stat-label">Hadir Hari Ini</div><div class="stat-value">5</div><div class="stat-trend trend-up">✓ 100%</div></div>
  <div class="stat-card stat-accent-amber"><div class="stat-label">Izin / Sakit</div><div class="stat-value">0</div><div class="stat-sub">Hari ini</div></div>
  <div class="stat-card stat-accent-red"><div class="stat-label">Rata-rata Kehadiran</div><div class="stat-value">97.4%</div><div class="stat-sub">Bulan April</div></div>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">📅 Absensi Karyawan Keuangan — 22 April 2026</div></div>
  <table class="table">
    <thead><tr><th>Nama Karyawan</th><th>Jabatan</th><th>Jam Masuk</th><th>Jam Keluar</th><th>Status</th><th>Aksi</th></tr></thead>
    <tbody>
      <tr><td><strong>Rina Kurnia</strong></td><td>Admin Keuangan</td><td>07:55</td><td>-</td><td><span class="pill pill-green">✓ Hadir</span></td><td><button class="btn btn-sm" onclick="showToast('Data diedit','success')">Edit</button></td></tr>
      <tr><td><strong>Budi Hartono</strong></td><td>Staff Billing</td><td>08:00</td><td>-</td><td><span class="pill pill-green">✓ Hadir</span></td><td><button class="btn btn-sm" onclick="showToast('Data diedit','success')">Edit</button></td></tr>
      <tr><td><strong>Hani Lestari</strong></td><td>Staff Rekonsiliasi</td><td>07:58</td><td>-</td><td><span class="pill pill-green">✓ Hadir</span></td><td><button class="btn btn-sm" onclick="showToast('Data diedit','success')">Edit</button></td></tr>
      <tr><td><strong>Tono Wijaya</strong></td><td>Staff Laporan</td><td>08:05</td><td>-</td><td><span class="pill pill-green">✓ Hadir</span></td><td><button class="btn btn-sm" onclick="showToast('Data diedit','success')">Edit</button></td></tr>
      <tr><td><strong>Sari Indah</strong></td><td>Kasir</td><td>07:50</td><td>-</td><td><span class="pill pill-green">✓ Hadir</span></td><td><button class="btn btn-sm" onclick="showToast('Data diedit','success')">Edit</button></td></tr>
    </tbody>
  </table>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">📊 Rekap Kehadiran Bulan Ini</div></div>
  <div class="bar-container">
    <div class="bar-row"><div class="bar-label" style="font-size:11px">Rina Kurnia</div><div class="bar-track"><div class="bar-fill" style="width:100%;background:var(--teal-mid)"></div></div><div class="bar-val">100%</div></div>
    <div class="bar-row"><div class="bar-label" style="font-size:11px">Budi Hartono</div><div class="bar-track"><div class="bar-fill" style="width:95%;background:var(--teal-mid)"></div></div><div class="bar-val">95%</div></div>
    <div class="bar-row"><div class="bar-label" style="font-size:11px">Hani Lestari</div><div class="bar-track"><div class="bar-fill" style="width:100%;background:var(--teal-mid)"></div></div><div class="bar-val">100%</div></div>
    <div class="bar-row"><div class="bar-label" style="font-size:11px">Tono Wijaya</div><div class="bar-track"><div class="bar-fill" style="width:95%;background:var(--teal-mid)"></div></div><div class="bar-val">95%</div></div>
    <div class="bar-row"><div class="bar-label" style="font-size:11px">Sari Indah</div><div class="bar-track"><div class="bar-fill" style="width:97%;background:var(--teal-mid)"></div></div><div class="bar-val">97%</div></div>
  </div>
</div>`;

// ══ ABSENSI TEKNISI PEMELIHARAAN ══
pages['pem-absen'] = () => `
<div class="filter-row">
  <select class="filter-select"><option>April 2026</option><option>Maret 2026</option></select>
  <button class="btn btn-primary btn-sm" onclick="showToast('✅ Absensi berhasil dicatat!','success')">+ Catat Absensi</button>
  <button class="btn btn-sm" onclick="doExport('Absensi_Teknisi.xlsx')">📥 Export</button>
</div>
<div class="stat-grid stat-grid-4" style="margin-bottom:16px">
  <div class="stat-card stat-accent"><div class="stat-label">Total Teknisi</div><div class="stat-value">6</div><div class="stat-sub">Divisi Pemeliharaan</div></div>
  <div class="stat-card stat-accent-green"><div class="stat-label">Hadir Hari Ini</div><div class="stat-value">5</div><div class="stat-trend trend-up">✓ 83.3%</div></div>
  <div class="stat-card stat-accent-amber"><div class="stat-label">Izin / Sakit</div><div class="stat-value">1</div><div class="stat-sub">Hari ini</div></div>
  <div class="stat-card stat-accent-red"><div class="stat-label">Rata-rata Kehadiran</div><div class="stat-value">94.1%</div><div class="stat-sub">Bulan April</div></div>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">🔧 Absensi Teknisi — 22 April 2026</div></div>
  <table class="table">
    <thead><tr><th>Nama Teknisi</th><th>Spesialisasi</th><th>Jam Masuk</th><th>Jam Keluar</th><th>Status</th><th>Aksi</th></tr></thead>
    <tbody>
      <tr><td><strong>Doni Prasetya</strong></td><td>Admin Pemeliharaan</td><td>07:55</td><td>-</td><td><span class="pill pill-green">✓ Hadir</span></td><td><button class="btn btn-sm" onclick="showToast('Data diedit','success')">Edit</button></td></tr>
      <tr><td><strong>Agus Maulana</strong></td><td>Teknisi Listrik</td><td>08:00</td><td>-</td><td><span class="pill pill-green">✓ Hadir</span></td><td><button class="btn btn-sm" onclick="showToast('Data diedit','success')">Edit</button></td></tr>
      <tr><td><strong>Ridwan Saputra</strong></td><td>Teknisi AC & Plumbing</td><td>07:50</td><td>-</td><td><span class="pill pill-green">✓ Hadir</span></td><td><button class="btn btn-sm" onclick="showToast('Data diedit','success')">Edit</button></td></tr>
      <tr><td><strong>Fajar Kurniawan</strong></td><td>Teknisi Lift & Mekanikal</td><td>-</td><td>-</td><td><span class="pill pill-amber">Izin</span></td><td><button class="btn btn-sm" onclick="showToast('Data diedit','success')">Edit</button></td></tr>
      <tr><td><strong>Hendra Setiawan</strong></td><td>Teknisi Umum</td><td>08:10</td><td>-</td><td><span class="pill pill-green">✓ Hadir</span></td><td><button class="btn btn-sm" onclick="showToast('Data diedit','success')">Edit</button></td></tr>
      <tr><td><strong>Riko Prabowo</strong></td><td>Teknisi Umum</td><td>07:58</td><td>-</td><td><span class="pill pill-green">✓ Hadir</span></td><td><button class="btn btn-sm" onclick="showToast('Data diedit','success')">Edit</button></td></tr>
    </tbody>
  </table>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">📊 Rekap Kehadiran Bulan Ini</div></div>
  <div class="bar-container">
    <div class="bar-row"><div class="bar-label" style="font-size:11px">Doni Prasetya</div><div class="bar-track"><div class="bar-fill" style="width:100%;background:var(--teal-mid)"></div></div><div class="bar-val">100%</div></div>
    <div class="bar-row"><div class="bar-label" style="font-size:11px">Agus Maulana</div><div class="bar-track"><div class="bar-fill" style="width:95%;background:var(--teal-mid)"></div></div><div class="bar-val">95%</div></div>
    <div class="bar-row"><div class="bar-label" style="font-size:11px">Ridwan Saputra</div><div class="bar-track"><div class="bar-fill" style="width:96%;background:var(--teal-mid)"></div></div><div class="bar-val">96%</div></div>
    <div class="bar-row"><div class="bar-label" style="font-size:11px">Fajar Kurniawan</div><div class="bar-track"><div class="bar-fill" style="width:82%;background:var(--amber-mid)"></div></div><div class="bar-val">82%</div></div>
    <div class="bar-row"><div class="bar-label" style="font-size:11px">Hendra Setiawan</div><div class="bar-track"><div class="bar-fill" style="width:95%;background:var(--teal-mid)"></div></div><div class="bar-val">95%</div></div>
    <div class="bar-row"><div class="bar-label" style="font-size:11px">Riko Prabowo</div><div class="bar-track"><div class="bar-fill" style="width:97%;background:var(--teal-mid)"></div></div><div class="bar-val">97%</div></div>
  </div>
</div>`;

// ══ ABSENSI SATPAM (Keamanan) ══
pages['kea-absen'] = () => `
<div class="filter-row">
  <select class="filter-select"><option>April 2026</option><option>Maret 2026</option></select>
  <button class="btn btn-primary btn-sm" onclick="showToast('✅ Absensi berhasil dicatat!','success')">+ Catat Absensi</button>
  <button class="btn btn-sm" onclick="doExport('Absensi_Satpam.xlsx')">📥 Export</button>
</div>
<div class="stat-grid stat-grid-4" style="margin-bottom:16px">
  <div class="stat-card stat-accent"><div class="stat-label">Total Petugas</div><div class="stat-value">8</div><div class="stat-sub">Satpam aktif</div></div>
  <div class="stat-card stat-accent-green"><div class="stat-label">Hadir Hari Ini</div><div class="stat-value">7</div><div class="stat-trend trend-up">✓ 87.5%</div></div>
  <div class="stat-card stat-accent-amber"><div class="stat-label">Izin / Sakit</div><div class="stat-value">1</div><div class="stat-sub">Hari ini</div></div>
  <div class="stat-card stat-accent-red"><div class="stat-label">Rata-rata Kehadiran</div><div class="stat-value">93.2%</div><div class="stat-sub">Bulan April</div></div>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">📅 Absensi Satpam — 22 April 2026</div></div>
  <table class="table">
    <thead><tr><th>Nama Petugas</th><th>Shift</th><th>Jam Masuk</th><th>Jam Keluar</th><th>Status</th><th>Aksi</th></tr></thead>
    <tbody>
      <tr><td><strong>Eko Susanto</strong></td><td>Pagi 06-14</td><td>05:58</td><td>14:05</td><td><span class="pill pill-green">✓ Hadir</span></td><td><button class="btn btn-sm" onclick="showToast('Data diedit','success')">Edit</button></td></tr>
      <tr><td><strong>Tanto Wirawan</strong></td><td>Pagi 06-14</td><td>06:03</td><td>14:00</td><td><span class="pill pill-green">✓ Hadir</span></td><td><button class="btn btn-sm" onclick="showToast('Data diedit','success')">Edit</button></td></tr>
      <tr><td><strong>Hari Purnomo</strong></td><td>Siang 14-22</td><td>13:55</td><td>22:10</td><td><span class="pill pill-green">✓ Hadir</span></td><td><button class="btn btn-sm" onclick="showToast('Data diedit','success')">Edit</button></td></tr>
      <tr><td><strong>Dimas Saputra</strong></td><td>Siang 14-22</td><td>14:10</td><td>-</td><td><span class="pill pill-green">✓ Hadir</span></td><td><button class="btn btn-sm" onclick="showToast('Data diedit','success')">Edit</button></td></tr>
      <tr><td><strong>Wahyu Nugroho</strong></td><td>Malam 22-06</td><td>-</td><td>-</td><td><span class="pill pill-amber">Izin</span></td><td><button class="btn btn-sm" onclick="showToast('Data diedit','success')">Edit</button></td></tr>
      <tr><td><strong>Roni Setiawan</strong></td><td>Malam 22-06</td><td>21:50</td><td>-</td><td><span class="pill pill-green">✓ Hadir</span></td><td><button class="btn btn-sm" onclick="showToast('Data diedit','success')">Edit</button></td></tr>
    </tbody>
  </table>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">📊 Rekap Kehadiran Bulan Ini</div></div>
  <div class="bar-container">
    <div class="bar-row"><div class="bar-label" style="font-size:11px">Eko Susanto</div><div class="bar-track"><div class="bar-fill" style="width:96%;background:var(--teal-mid)"></div></div><div class="bar-val">96%</div></div>
    <div class="bar-row"><div class="bar-label" style="font-size:11px">Tanto Wirawan</div><div class="bar-track"><div class="bar-fill" style="width:100%;background:var(--teal-mid)"></div></div><div class="bar-val">100%</div></div>
    <div class="bar-row"><div class="bar-label" style="font-size:11px">Hari Purnomo</div><div class="bar-track"><div class="bar-fill" style="width:88%;background:var(--amber-mid)"></div></div><div class="bar-val">88%</div></div>
    <div class="bar-row"><div class="bar-label" style="font-size:11px">Dimas Saputra</div><div class="bar-track"><div class="bar-fill" style="width:92%;background:var(--teal-mid)"></div></div><div class="bar-val">92%</div></div>
    <div class="bar-row"><div class="bar-label" style="font-size:11px">Wahyu Nugroho</div><div class="bar-track"><div class="bar-fill" style="width:84%;background:var(--amber-mid)"></div></div><div class="bar-val">84%</div></div>
    <div class="bar-row"><div class="bar-label" style="font-size:11px">Roni Setiawan</div><div class="bar-track"><div class="bar-fill" style="width:96%;background:var(--teal-mid)"></div></div><div class="bar-val">96%</div></div>
  </div>
</div>`;

// ══ ABSENSI PETUGAS KEBERSIHAN ══
pages['keb-absen'] = () => `
<div class="filter-row">
  <select class="filter-select"><option>April 2026</option><option>Maret 2026</option></select>
  <button class="btn btn-primary btn-sm" onclick="showToast('✅ Absensi berhasil dicatat!','success')">+ Catat Absensi</button>
  <button class="btn btn-sm" onclick="doExport('Absensi_Kebersihan.xlsx')">📥 Export</button>
</div>
<div class="stat-grid stat-grid-4" style="margin-bottom:16px">
  <div class="stat-card stat-accent"><div class="stat-label">Total Petugas</div><div class="stat-value">6</div><div class="stat-sub">Cleaning staff aktif</div></div>
  <div class="stat-card stat-accent-green"><div class="stat-label">Hadir Hari Ini</div><div class="stat-value">5</div><div class="stat-trend trend-up">✓ 83.3%</div></div>
  <div class="stat-card stat-accent-amber"><div class="stat-label">Izin / Sakit</div><div class="stat-value">1</div><div class="stat-sub">Hari ini</div></div>
  <div class="stat-card stat-accent-red"><div class="stat-label">Rata-rata Kehadiran</div><div class="stat-value">91.8%</div><div class="stat-sub">Bulan April</div></div>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">🧹 Absensi Petugas — 22 April 2026</div></div>
  <table class="table">
    <thead><tr><th>Nama Petugas</th><th>Area Tugas</th><th>Jam Masuk</th><th>Jam Keluar</th><th>Status</th><th>Aksi</th></tr></thead>
    <tbody>
      <tr><td><strong>Wati Lestari</strong></td><td>Lobby & Koridor Tower A</td><td>05:55</td><td>14:00</td><td><span class="pill pill-green">✓ Hadir</span></td><td><button class="btn btn-sm" onclick="showToast('Data diedit','success')">Edit</button></td></tr>
      <tr><td><strong>Sri Mulyani</strong></td><td>Kolam Renang & Taman</td><td>06:00</td><td>13:00</td><td><span class="pill pill-green">✓ Hadir</span></td><td><button class="btn btn-sm" onclick="showToast('Data diedit','success')">Edit</button></td></tr>
      <tr><td><strong>Dewi Pertiwi</strong></td><td>Lobby & Koridor Tower B</td><td>06:05</td><td>-</td><td><span class="pill pill-green">✓ Hadir</span></td><td><button class="btn btn-sm" onclick="showToast('Data diedit','success')">Edit</button></td></tr>
      <tr><td><strong>Ratna Sari</strong></td><td>Toilet Umum & Mushola</td><td>-</td><td>-</td><td><span class="pill pill-red">Sakit</span></td><td><button class="btn btn-sm" onclick="showToast('Data diedit','success')">Edit</button></td></tr>
      <tr><td><strong>Endah Susanti</strong></td><td>Gym & Area Fasilitas</td><td>06:00</td><td>-</td><td><span class="pill pill-green">✓ Hadir</span></td><td><button class="btn btn-sm" onclick="showToast('Data diedit','success')">Edit</button></td></tr>
      <tr><td><strong>Lina Kusuma</strong></td><td>Koridor Tower C</td><td>05:50</td><td>-</td><td><span class="pill pill-green">✓ Hadir</span></td><td><button class="btn btn-sm" onclick="showToast('Data diedit','success')">Edit</button></td></tr>
    </tbody>
  </table>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">📊 Rekap Kehadiran Bulan Ini</div></div>
  <div class="bar-container">
    <div class="bar-row"><div class="bar-label" style="font-size:11px">Wati Lestari</div><div class="bar-track"><div class="bar-fill" style="width:95%;background:var(--teal-mid)"></div></div><div class="bar-val">95%</div></div>
    <div class="bar-row"><div class="bar-label" style="font-size:11px">Sri Mulyani</div><div class="bar-track"><div class="bar-fill" style="width:100%;background:var(--teal-mid)"></div></div><div class="bar-val">100%</div></div>
    <div class="bar-row"><div class="bar-label" style="font-size:11px">Dewi Pertiwi</div><div class="bar-track"><div class="bar-fill" style="width:90%;background:var(--teal-mid)"></div></div><div class="bar-val">90%</div></div>
    <div class="bar-row"><div class="bar-label" style="font-size:11px">Ratna Sari</div><div class="bar-track"><div class="bar-fill" style="width:80%;background:var(--amber-mid)"></div></div><div class="bar-val">80%</div></div>
    <div class="bar-row"><div class="bar-label" style="font-size:11px">Endah Susanti</div><div class="bar-track"><div class="bar-fill" style="width:95%;background:var(--teal-mid)"></div></div><div class="bar-val">95%</div></div>
    <div class="bar-row"><div class="bar-label" style="font-size:11px">Lina Kusuma</div><div class="bar-track"><div class="bar-fill" style="width:90%;background:var(--teal-mid)"></div></div><div class="bar-val">90%</div></div>
  </div>
</div>`;

// ══ PENGHUNI BERANDA ══
pages['pgh-beranda'] = () => {
  const tagihanRsv = notifPenghuni.filter(n=>n.status==='tagihan');
  const notifTerbaru = notifPenghuni.slice(-3).reverse();
  return `
<div class="homepage-hero" style="padding:20px 24px">
  <div class="hero-text">
    <h2 style="font-size:18px">Halo, Hendra 👋</h2>
    <p style="font-size:12px">Unit 12A · Tower A · Lantai 12 — Selamat datang di SiManTap</p>
  </div>
  <div class="hero-stats">
    <div class="hero-stat"><div class="hero-stat-val" style="font-size:18px">Rp ${(920000 + tagihanRsv.reduce((s,n)=>s+(n.tarif||0),0)).toLocaleString('id-ID')}</div><div class="hero-stat-label">Tagihan April</div></div>
    <div class="hero-stat"><div class="hero-stat-val" style="font-size:18px">1</div><div class="hero-stat-label">Tiket Aktif</div></div>
  </div>
</div>
<div class="stat-grid stat-grid-4">
  <div class="stat-card stat-accent-green" style="cursor:pointer" onclick="navigateTo('pgh-tagihan')"><div class="stat-label">💰 Tagihan April</div><div class="stat-value" style="font-size:18px">${tagihanRsv.length > 0 ? `<span style="color:var(--amber)">Ada Tagihan</span>` : 'Lunas ✓'}</div><div class="stat-sub">${tagihanRsv.length > 0 ? tagihanRsv.length + ' tagihan reservasi baru' : 'Terbayar 15 Apr'}</div></div>
  <div class="stat-card stat-accent-amber" style="cursor:pointer" onclick="navigateTo('pgh-laporan')"><div class="stat-label">🔧 Laporan Aktif</div><div class="stat-value" style="font-size:18px">1 tiket</div><div class="stat-sub">AC bocor — Proses</div></div>
  <div class="stat-card stat-accent" style="cursor:pointer" onclick="navigateTo('pgh-pengumuman')"><div class="stat-label">📣 Pengumuman</div><div class="stat-value" style="font-size:18px">2 baru</div><div class="stat-sub">Belum dibaca</div></div>
  <div class="stat-card stat-accent-red" style="cursor:pointer" onclick="navigateTo('pgh-chat')"><div class="stat-label">💬 Customer Service</div><div class="stat-value" style="font-size:18px">1 pesan</div><div class="stat-sub">Balasan baru</div></div>
</div>
${notifTerbaru.length > 0 ? `
<div class="card">
  <div class="card-header"><div class="card-title">🔔 Notifikasi Terbaru dari Admin</div></div>
  ${notifTerbaru.map(n=>`
  <div class="announce-item">
    <div class="announce-top">
      <span class="pill ${n.type==='reservasi_disetujui'?'pill-teal':'pill-red'}">${n.type==='reservasi_disetujui'?'Reservasi Disetujui':'Reservasi Ditolak'}</span>
    </div>
    <div class="announce-body">${n.msg}</div>
    ${n.status==='tagihan'?`<div style="margin-top:6px"><button class="btn btn-primary btn-sm" onclick="navigateTo('pgh-tagihan')">💳 Bayar Sekarang</button></div>`:''}
  </div>`).join('')}
</div>` : ''}
<div class="card">
  <div class="card-header"><div class="card-title">📣 Pengumuman Terbaru</div></div>
  <div class="announce-item"><div class="announce-top"><span class="pill pill-red">Darurat</span></div><div class="announce-title">Pemadaman Listrik Tower B — Pukul 09:00-12:00</div><div class="announce-body">Pemadaman terjadwal untuk perbaikan panel utama lantai B2. Mohon maaf atas ketidaknyamanannya.</div></div>
  <div class="announce-item"><div class="announce-top"><span class="pill pill-blue">Info</span></div><div class="announce-title">Kolam Renang Kembali Dibuka</div><div class="announce-body">Setelah perawatan rutin, kolam renang kembali beroperasi normal.</div></div>
</div>`;
};

// ══ E-BILLING PENGHUNI (print + konfirmasi) ══
pages['pgh-tagihan'] = () => {
  const tagihanReservasi = notifPenghuni.filter(n => n.status === 'tagihan');
  const totalReservasi = tagihanReservasi.reduce((s,n) => s + (n.tarif||0), 0);
  return `
<div class="bill-summary">
  <div class="bill-summary-label">Tagihan Bulan April 2026 — Unit 12A Tower A</div>
  <div class="bill-summary-amount">Rp ${(920000 + totalReservasi).toLocaleString('id-ID')}</div>
  <div class="bill-summary-sub">${totalReservasi > 0 ? 'IPL + Parkir + Tagihan Reservasi Fasilitas' : 'Sudah dibayar · 15 April 2026 via Transfer Bank'}</div>
</div>

<div class="card">
  <div class="card-header">
    <div><div class="card-title">Rincian Tagihan April 2026</div><div class="card-sub">Rata-rata IPL: Rp 770.000/unit/bulan</div></div>
    <button class="btn btn-primary btn-sm" onclick="showInvoice('12A','Hendra Gunawan','${(920000+totalReservasi).toLocaleString('id-ID')}')">🖨 Print Invoice</button>
  </div>
  <div class="bill-row"><div>Iuran Pengelolaan Lingkungan (IPL)</div><div>Rp 770.000</div></div>
  <div class="bill-row"><div>Parkir Kendaraan (L 1234 AB)</div><div>Rp 150.000</div></div>
  ${tagihanReservasi.map(t => `
  <div class="bill-row" style="background:var(--amber-light);border-radius:6px;padding:9px 10px;margin:2px 0">
    <div style="display:flex;align-items:center;gap:6px">
      <span class="pill pill-amber" style="font-size:10px">Fasilitas</span>
      <span>Reservasi ${t.fasilitas}</span>
    </div>
    <div style="display:flex;align-items:center;gap:8px">
      <strong>${t.tarifLabel}</strong>
      <button class="btn btn-sm btn-primary" style="font-size:10px;padding:2px 8px" onclick="bayarReservasi('TAGIHAN-${t.id}','${t.fasilitas}',${t.tarif})">Bayar</button>
    </div>
  </div>`).join('')}
  <div class="bill-row bill-row-total"><div>Total Tagihan</div><div>Rp ${(920000+totalReservasi).toLocaleString('id-ID')}</div></div>
  <div style="margin-top:12px;background:var(--green-light);border-radius:8px;padding:12px;display:flex;align-items:center;gap:8px">
    <span style="font-size:18px">✅</span>
    <div>
      <div style="font-size:13px;font-weight:600;color:var(--green)">IPL & Parkir Sudah Dikonfirmasi</div>
      <div style="font-size:11px;color:var(--teal)">ID: TXN-202604-0012 · 15 Apr 2026 · Transfer Bank BCA</div>
    </div>
  </div>
</div>

${tagihanReservasi.length > 0 ? `
<div class="alert alert-warning"><span class="alert-icon">⚠️</span><div><strong>${tagihanReservasi.length} tagihan reservasi fasilitas</strong> belum dibayar. Total: Rp ${totalReservasi.toLocaleString('id-ID')}</div></div>` : ''}

<div class="card">
  <div class="card-header"><div class="card-title">Histori Pembayaran IPL</div></div>
  <table class="table">
    <thead><tr><th>Bulan</th><th>IPL</th><th>Parkir</th><th>Total</th><th>Tgl Bayar</th><th>Metode</th><th>Status</th><th>Aksi</th></tr></thead>
    <tbody>
      <tr><td>April 2026</td><td>Rp 770.000</td><td>Rp 150.000</td><td>Rp 920.000</td><td>15 Apr 2026</td><td>Transfer Bank</td><td><span class="pill pill-teal">Lunas</span></td><td><button class="btn btn-sm" onclick="showInvoice('12A','Hendra Gunawan','920.000')">🖨</button></td></tr>
      <tr><td>Maret 2026</td><td>Rp 770.000</td><td>Rp 150.000</td><td>Rp 920.000</td><td>10 Mar 2026</td><td>GoPay</td><td><span class="pill pill-teal">Lunas</span></td><td><button class="btn btn-sm" onclick="showInvoice('12A','Hendra Gunawan','920.000')">🖨</button></td></tr>
      <tr><td>Februari 2026</td><td>Rp 770.000</td><td>Rp 150.000</td><td>Rp 920.000</td><td>08 Feb 2026</td><td>OVO</td><td><span class="pill pill-teal">Lunas</span></td><td><button class="btn btn-sm" onclick="showInvoice('12A','Hendra Gunawan','920.000')">🖨</button></td></tr>
    </tbody>
  </table>
</div>`;
};

// ══ E-REPORTING ══
pages['pgh-laporan'] = () => `
<div class="card">
  <div class="card-header"><div class="card-title">Laporan Kerusakan Aktif</div></div>
  <div class="ticket-card ticket-card-proses">
    <div class="ticket-top"><span class="ticket-id">TK-0088</span><span class="pill pill-blue">Proses</span></div>
    <div class="ticket-title">AC bocor — air menetes ke lantai</div>
    <div class="ticket-meta">📅 Dilaporkan: 19 Apr 2026 · 👷 Teknisi: Pak Roni · ⏱ Estimasi: 1-2 hari</div>
    <div style="margin-top:8px;font-size:12px;color:var(--text-secondary)">Update terbaru: Teknisi sudah mendiagnosa, spare part sedang dipesan.</div>
  </div>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">Laporkan Kerusakan Baru</div></div>
  <div class="form-row"><div class="form-label">Kategori Kerusakan</div><select class="form-input"><option>AC / Pendingin</option><option>Pipa / Air</option><option>Listrik</option><option>Pintu / Jendela</option><option>Lainnya</option></select></div>
  <div class="form-row"><div class="form-label">Deskripsi Kerusakan</div><textarea class="form-input" rows="3" placeholder="Jelaskan kerusakan secara detail..."></textarea></div>
  <div class="form-row"><div class="form-label">Foto Kerusakan</div><div class="upload-zone"><div class="upload-icon">📷</div>Tap untuk upload foto kerusakan</div></div>
  <button class="btn btn-primary" style="width:100%;justify-content:center" onclick="kirimLaporan()">Kirim Laporan</button>
</div>`;

// ══ PENGUMUMAN ══
pages['pgh-pengumuman'] = () => `
<div class="card">
  <div class="card-header"><div class="card-title">Pengumuman</div></div>
  ${[
    {kat:'Darurat',katP:'pill-red',judul:'Pemadaman Listrik Tower B',body:'Pemadaman terjadwal Selasa 22 Apr pukul 09:00-12:00 untuk perbaikan panel utama lantai B2. Penghuni dimohon mempersiapkan kebutuhan sebelumnya.'},
    {kat:'Info',katP:'pill-blue',judul:'Kolam Renang Kembali Dibuka',body:'Setelah perawatan rutin selama 3 hari, kolam renang kembali beroperasi normal mulai Senin 21 April 2026.'},
    {kat:'Promo',katP:'pill-amber',judul:'Promo Sewa Ruang Serbaguna',body:'Diskon 30% untuk pemesanan Ruang Serbaguna di bulan April 2026. Hubungi admin untuk reservasi.'},
    {kat:'Peraturan',katP:'pill-gray',judul:'Peraturan Parkir Baru Berlaku',body:'Mulai 1 Mei 2026, setiap kendaraan wajib memiliki stiker parkir resmi dari pengelola. Pendaftaran di kantor pengelola.'},
  ].map(a=>`
  <div class="announce-item">
    <div class="announce-top"><span class="pill ${a.katP}">${a.kat}</span></div>
    <div class="announce-title">${a.judul}</div>
    <div class="announce-body">${a.body}</div>
  </div>`).join('')}
</div>`;

// ══ PUSAT INFORMASI PENGHUNI ══
pages['pgh-pusat-info'] = () => `
<div class="card">
  <div class="card-header"><div class="card-title">📰 Pusat Informasi Apartemen</div></div>
  <div class="stat-grid stat-grid-3" style="margin-bottom:0">
    ${[
      {icon:'📞',judul:'Kontak Darurat',body:'Satpam: ext. 100 · PMK: 113 · Ambulans: 118 · Pengelola: 081-1234-5678',kat:'Darurat'},
      {icon:'🏊',judul:'Jam Operasional Fasilitas',body:'Kolam Renang: 06:00-21:00 · Gym: 05:00-22:00 · Ruang Serbaguna: 08:00-22:00',kat:'Fasilitas'},
      {icon:'📋',judul:'Peraturan Apartemen',body:'Jam tenang: 22:00-06:00 · Dilarang merokok di area dalam · Sampah di TPS lantai 1',kat:'Peraturan'},
      {icon:'🔧',judul:'Lapor Kerusakan',body:'Gunakan fitur E-Reporting atau hubungi admin pemeliharaan di ext. 102',kat:'Layanan'},
      {icon:'💳',judul:'Pembayaran IPL',body:'Transfer ke BCA 1234567890 a/n PT Pengelola Apartemen, atau via GoPay/OVO/DANA',kat:'Keuangan'},
      {icon:'🚗',judul:'Informasi Parkir',body:'Slot tersedia: 380 · Tarif tamu: Rp 10.000/jam · Daftar stiker parkir di kantor pengelola',kat:'Parkir'},
    ].map(info=>`
    <div class="stat-card" style="border-top:3px solid var(--blue)">
      <div style="font-size:22px;margin-bottom:6px">${info.icon}</div>
      <div style="font-size:13px;font-weight:600;color:var(--text-primary);margin-bottom:5px">${info.judul}</div>
      <div style="font-size:11px;color:var(--text-secondary);line-height:1.6">${info.body}</div>
    </div>`).join('')}
  </div>
</div>`;

// ══ FASILITAS PENGHUNI ══
pages['pgh-fasilitas'] = () => `
<div class="alert alert-info" style="margin-bottom:14px"><span class="alert-icon">ℹ️</span><div>Reservasi fasilitas akan dikonfirmasi Admin Fasilitas dalam 1-2 jam. Cek status di <strong>Beranda</strong>.</div></div>
<div class="facility-grid">
  ${[
    {icon:'🏊',name:'Kolam Renang',loc:'Lantai G Tower A',jam:'06:00–21:00',status:'Buka',cap:'50 orang',tarif:'Gratis',color:'linear-gradient(135deg,#E6F1FB,#B5D4F4)',tc:'#185FA5'},
    {icon:'🏋️',name:'Fitness Center',loc:'Lantai 2 Tower A',jam:'05:00–22:00',status:'Buka',cap:'30 orang',tarif:'Gratis',color:'linear-gradient(135deg,#E1F5EE,#A0DFC7)',tc:'#0F6E56'},
    {icon:'🎾',name:'Lapangan Tenis',loc:'Rooftop Tower B',jam:'07:00–20:00',status:'Buka',cap:'8 orang',tarif:'Rp 100.000/sesi',color:'linear-gradient(135deg,#FAEEDA,#FAC775)',tc:'#BA7517'},
    {icon:'🎮',name:'Game Room',loc:'Lantai 3 Tower B',jam:'10:00–22:00',status:'Buka',cap:'20 orang',tarif:'Rp 30.000/sesi',color:'linear-gradient(135deg,#EEEDFE,#CCC8FC)',tc:'#534AB7'},
    {icon:'🏟️',name:'Ruang Serbaguna',loc:'Lantai 1 Tower C',jam:'08:00–22:00',status:'Buka',cap:'200 orang',tarif:'Rp 500.000/4 jam',color:'linear-gradient(135deg,#EAF3DE,#C0DD97)',tc:'#3B6D11'},
    {icon:'🧘',name:'Yoga Studio',loc:'Lantai 4 Tower A',jam:'06:00–21:00',status:'Maintenance',cap:'15 orang',tarif:'Rp 60.000/sesi',color:'linear-gradient(135deg,#FCEBEB,#F7C1C1)',tc:'#A32D2D'},
  ].map(f=>`
  <div class="facility-card" style="border:none;box-shadow:0 2px 12px rgba(0,0,0,0.08)">
    <div class="facility-img" style="background:${f.color};height:90px;font-size:42px;border-radius:var(--radius-lg) var(--radius-lg) 0 0">${f.icon}</div>
    <div class="facility-body">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:4px">
        <div class="facility-name" style="color:${f.tc}">${f.name}</div>
        <div class="${f.status==='Buka'?'facility-status-open':'facility-status-closed'}" style="font-size:10px">● ${f.status}</div>
      </div>
      <div class="facility-meta" style="font-size:11px">📍 ${f.loc}</div>
      <div class="facility-meta" style="font-size:11px">⏰ ${f.jam} · 👥 Maks. ${f.cap}</div>
      <div style="font-size:12px;font-weight:700;color:${f.tarif==='Gratis'?'var(--teal)':'var(--amber)'};margin:6px 0">💰 ${f.tarif}</div>
      ${slotInfo(f.name)}
      ${f.status==='Buka'?`<button class="btn btn-primary btn-sm" style="width:100%;justify-content:center;margin-top:8px;font-weight:600" onclick="reservasiFasilitas('${f.name}')">📅 Reservasi Sekarang</button>`:`<button class="btn btn-sm" style="width:100%;justify-content:center;margin-top:8px;opacity:0.5" disabled>🔧 Sedang Maintenance</button>`}
    </div>
  </div>`).join('')}
</div>`;

// ══ CS LIVE CHAT PENGHUNI (+ WA realtime) ══
pages['pgh-chat'] = () => `
<div class="card" style="margin-bottom:8px">
  <div class="card-header" style="margin-bottom:10px">
    <div>
      <div class="card-title">Customer Service — Admin Pemeliharaan</div>
      <div style="font-size:11px;color:var(--teal);display:flex;align-items:center;gap:4px"><span class="dot dot-green"></span> Online · Biasanya membalas dalam 5-10 menit</div>
    </div>
    <div style="display:flex;gap:6px;flex-wrap:wrap">
      <button class="btn btn-wa btn-sm" onclick="openWA()" style="display:flex;align-items:center;gap:5px">💬 <strong>Live Chat WhatsApp</strong></button>
    </div>
  </div>
  <div style="background:linear-gradient(135deg,#e7f8ee,#d0f0da);border-radius:10px;padding:12px 16px;margin-bottom:14px;display:flex;align-items:center;gap:12px;cursor:pointer" onclick="openWA()">
    <span style="font-size:28px">📱</span>
    <div style="flex:1">
      <div style="font-size:13px;font-weight:700;color:#0A5C36">Untuk respons CEPAT & REALTIME — Chat via WhatsApp</div>
      <div style="font-size:12px;color:#1D9E75;margin-top:2px">085755112289 · Jam layanan: 08:00-20:00 · Langsung terhubung ke CS manusia</div>
    </div>
    <button class="btn btn-wa btn-sm" onclick="openWA()">Buka WA →</button>
  </div>
  <div class="filter-row" style="margin-bottom:12px">
    <select class="filter-select" id="chatKategori">
      <option value="pemeliharaan">Pemeliharaan / Kerusakan</option>
      <option value="keuangan">Keuangan / Tagihan</option>
      <option value="keamanan">Keamanan / Ketertiban</option>
      <option value="umum">Pertanyaan Umum</option>
    </select>
  </div>
  <div class="chat-wrap" id="userChatWrap">
    <div class="chat-msg chat-in"><div class="chat-bubble">Selamat datang di Customer Service SiManTap! Pilih kategori dan sampaikan pertanyaan Anda. Untuk respons lebih cepat, gunakan tombol WhatsApp di atas.</div><div class="chat-time">Admin CS · 09:00</div></div>
    <div class="chat-msg chat-out"><div class="chat-bubble">Halo admin, AC saya masih bocor sudah 2 hari ya, bisa dicek statusnya?</div><div class="chat-time">Anda · 09:30</div></div>
    <div class="chat-msg chat-in"><div class="chat-bubble">Hai Pak Hendra! Tiket TK-0088 sudah diproses oleh Pak Roni. Spare part sudah dipesan dan diperkirakan selesai dalam 1-2 hari ke depan.</div><div class="chat-time">Admin CS · 09:35</div></div>
  </div>
  <div class="chat-input-row">
    <input class="chat-input" id="userChatInput" placeholder="Tulis pesan..." onkeydown="if(event.key==='Enter')sendUserMsg()"/>
    <button class="btn btn-primary btn-sm" onclick="sendUserMsg()">Kirim</button>
    <button class="btn btn-wa btn-sm" onclick="openWA()" title="Lanjutkan di WhatsApp">📱</button>
  </div>
  <div style="padding-top:8px;font-size:11px;color:var(--text-tertiary);border-top:1px solid var(--border-light);margin-top:8px;display:flex;align-items:center;gap:6px">
    <span class="dot dot-green"></span> Chat di aplikasi · Tombol 📱 atau banner hijau di atas → langsung ke WhatsApp CS
  </div>
</div>`;

// ══ PROFIL ══
pages['pgh-profil'] = () => `
<div class="profile-header">
  <div class="profile-avatar">HG</div>
  <div>
    <div class="profile-name">Hendra Gunawan</div>
    <div class="profile-unit">Unit 12A · Tower A · Lantai 12</div>
  </div>
  <button class="btn btn-sm" style="margin-left:auto" onclick="editProfil()">✏ Edit Profil</button>
</div>
<div class="grid-2">
  <div class="card">
    <div class="card-header"><div class="card-title">Data Pribadi</div></div>
    <div class="info-row"><div class="info-label">No. KTP</div><div class="info-value">3578xxxx12345678</div></div>
    <div class="info-row"><div class="info-label">No. Telepon</div><div class="info-value">0889-7528-5486</div></div>
    <div class="info-row"><div class="info-label">Email</div><div class="info-value">hendra.g@email.com</div></div>
    <div class="info-row"><div class="info-label">WhatsApp</div><div class="info-value">0889-7528-5486</div></div>
    <div class="info-row"><div class="info-label">Kontak Darurat</div><div class="info-value">Dewi Gunawan · 082345678901</div></div>
  </div>
  <div class="card">
    <div class="card-header"><div class="card-title">Data Hunian</div></div>
    <div class="info-row"><div class="info-label">No. Unit</div><div class="info-value">12A</div></div>
    <div class="info-row"><div class="info-label">Tower</div><div class="info-value">Tower A</div></div>
    <div class="info-row"><div class="info-label">Lantai</div><div class="info-value">Lantai 12</div></div>
    <div class="info-row"><div class="info-label">Luas Unit</div><div class="info-value">42 m²</div></div>
    <div class="info-row"><div class="info-label">Tgl Masuk</div><div class="info-value">15 Januari 2023</div></div>
    <div class="info-row"><div class="info-label">Kendaraan</div><div class="info-value">L 1234 AB (Mobil)</div></div>
  </div>
</div>`;

// ══════════════════════════════════════════════════════
// ═══ SHARED STATE — Reservasi (penghuni ↔ admin fas) ═
// ══════════════════════════════════════════════════════
const reservasiDB = [
  {id:'RSV-001',penghuni:'Hendra Gunawan',unit:'12A',fasilitas:'Fitness Center',tanggal:'22 Apr 2026',sesi:'06:00–08:00',peserta:2,status:'menunggu',tarif:50000,tarifLabel:'Rp 50.000',waktuDibuat:'20 Apr 09:15'},
  {id:'RSV-002',penghuni:'Maya Sari',unit:'05B',fasilitas:'Kolam Renang',tanggal:'22 Apr 2026',sesi:'08:00–10:00',peserta:3,status:'menunggu',tarif:75000,tarifLabel:'Rp 75.000',waktuDibuat:'20 Apr 10:30'},
  {id:'RSV-003',penghuni:'Rudi Hartono',unit:'18C',fasilitas:'Lapangan Tenis',tanggal:'21 Apr 2026',sesi:'07:00–09:00',peserta:4,status:'disetujui',tarif:100000,tarifLabel:'Rp 100.000',waktuDibuat:'19 Apr 14:00'},
  {id:'RSV-004',penghuni:'Dewi Lestari',unit:'07A',fasilitas:'Ruang Serbaguna',tanggal:'23 Apr 2026',sesi:'13:00–15:00',peserta:50,status:'disetujui',tarif:500000,tarifLabel:'Rp 500.000',waktuDibuat:'18 Apr 08:45'},
  {id:'RSV-005',penghuni:'Fajar Nugroho',unit:'22B',fasilitas:'Game Room',tanggal:'21 Apr 2026',sesi:'19:00–21:00',peserta:5,status:'ditolak',tarif:30000,tarifLabel:'Rp 30.000',waktuDibuat:'17 Apr 16:20'},
];

// Notifikasi untuk penghuni (dari admin fasilitas)
const notifPenghuni = [];

// Data slot fasilitas (kapasitas & terpakai hari ini)
const slotFasilitas = {
  'Kolam Renang':    { maks: 50,  terpakai: 40 },
  'Fitness Center':  { maks: 30,  terpakai: 18 },
  'Lapangan Tenis':  { maks: 8,   terpakai: 8  },
  'Game Room':       { maks: 20,  terpakai: 8  },
  'Ruang Serbaguna': { maks: 200, terpakai: 0  },
  'Yoga Studio':     { maks: 15,  terpakai: 0  },
};
function slotInfo(name) {
  const s = slotFasilitas[name];
  if (!s) return '';
  const sisa = s.maks - s.terpakai;
  const pct = Math.round((s.terpakai / s.maks) * 100);
  const color = sisa === 0 ? 'var(--red)' : pct >= 70 ? 'var(--amber)' : 'var(--teal)';
  return `<div style="font-size:11px;margin-top:4px;display:flex;align-items:center;gap:5px">
    <span style="color:${color};font-weight:600">🪑 Sisa slot: ${sisa}/${s.maks}</span>
    <span style="flex:1;height:5px;background:var(--bg-tertiary);border-radius:3px;overflow:hidden;display:inline-block">
      <span style="display:block;height:100%;width:${pct}%;background:${color};border-radius:3px"></span>
    </span>
  </div>`;
}

// Tarif fasilitas
const tarifFasilitas = {
  'Kolam Renang': 75000,
  'Fitness Center': 50000,
  'Lapangan Tenis': 100000,
  'Game Room': 30000,
  'Ruang Serbaguna': 500000,
  'Yoga Studio': 60000,
};

function setujuiReservasi(id) {
  const rsv = reservasiDB.find(r => r.id === id);
  if (!rsv) return;
  rsv.status = 'disetujui';
  // Tambah notifikasi ke penghuni
  notifPenghuni.push({
    type: 'reservasi_disetujui',
    id: id,
    fasilitas: rsv.fasilitas,
    tanggal: rsv.tanggal,
    sesi: rsv.sesi,
    status: 'tagihan',
    tarif: rsv.tarif,
    tarifLabel: rsv.tarifLabel,
    msg: `✅ Reservasi ${rsv.fasilitas} Anda pada ${rsv.tanggal} pukul ${rsv.sesi} telah DISETUJUI! Tagihan Rp ${rsv.tarif.toLocaleString('id-ID')} akan muncul di E-Billing.`
  });
  // Refresh badge reservasi
  const badge = document.querySelector('[data-nav="fas-reservasi"] .nav-badge');
  const jumlahMenunggu = reservasiDB.filter(r => r.status === 'menunggu').length;
  if (badge) badge.textContent = jumlahMenunggu;
  navigateTo('fas-reservasi');
  showToast(`✅ Reservasi <strong>${rsv.id}</strong> — ${rsv.penghuni} (${rsv.fasilitas}) <strong>DISETUJUI</strong>! Tagihan dikirim ke penghuni.`, 'success', 4000);
}

function tolakReservasi(id) {
  const rsv = reservasiDB.find(r => r.id === id);
  if (!rsv) return;
  rsv.status = 'ditolak';
  notifPenghuni.push({
    type: 'reservasi_ditolak',
    id: id,
    fasilitas: rsv.fasilitas,
    tanggal: rsv.tanggal,
    sesi: rsv.sesi,
    status: 'info',
    msg: `❌ Reservasi ${rsv.fasilitas} Anda pada ${rsv.tanggal} DITOLAK. Silakan coba waktu lain.`
  });
  navigateTo('fas-reservasi');
  showToast(`❌ Reservasi <strong>${rsv.id}</strong> — ${rsv.penghuni} ditolak.`, 'info', 3000);
}

function bayarReservasi(id, namaFasilitas, tarif) {
  showModal({
    title: 'Bayar Tagihan Reservasi', icon: '💳', color: '#0F6E56',
    fields: [
      {id:'fasilitas', label:'Fasilitas', value: namaFasilitas},
      {id:'jumlah', label:'Jumlah Tagihan', value: 'Rp ' + tarif.toLocaleString('id-ID')},
      {id:'metode', label:'Metode Pembayaran', type:'select', options:['Transfer Bank BCA','GoPay','OVO','DANA','ShopeePay']},
    ],
    submitLabel: '✓ Bayar Sekarang', submitColor: 'btn-success',
    onSubmit: function() {
      // Hapus dari notif tagihan
      const idx = notifPenghuni.findIndex(n => n.id === id && n.status === 'tagihan');
      if (idx !== -1) notifPenghuni.splice(idx, 1);
      // Update status di reservasiDB jadi sudah dibayar
      const rsv = reservasiDB.find(r => r.id === id || ('TAGIHAN-' + r.id) === id);
      if (rsv) rsv.statusBayar = 'lunas';
      closeUniModal();
      showToast(`✅ Pembayaran reservasi <strong>${namaFasilitas}</strong> berhasil! Rp ${tarif.toLocaleString('id-ID')} via ${document.getElementById('uniField_metode')?.value || 'Transfer'}.`, 'success', 4000);
      navigateTo('pgh-tagihan');
    }
  });
}

// ══ ADMIN FASILITAS — DASHBOARD ══
pages['fas-dashboard'] = () => {
  const menunggu = reservasiDB.filter(r => r.status === 'menunggu').length;
  const disetujui = reservasiDB.filter(r => r.status === 'disetujui').length;
  const hari = reservasiDB.filter(r => r.tanggal === '22 Apr 2026');
  return `
<div class="stat-grid stat-grid-4">
  <div class="stat-card stat-accent" style="cursor:pointer" onclick="navigateTo('fas-reservasi')">
    <div class="stat-label">📋 Reservasi Masuk</div>
    <div class="stat-value">${reservasiDB.length}</div>
    <div class="stat-trend trend-up">${menunggu} menunggu konfirmasi</div>
  </div>
  <div class="stat-card stat-accent-green">
    <div class="stat-label">✅ Disetujui</div>
    <div class="stat-value">${disetujui}</div>
    <div class="stat-sub">Bulan ini</div>
  </div>
  <div class="stat-card stat-accent-amber">
    <div class="stat-label">⏳ Menunggu</div>
    <div class="stat-value">${menunggu}</div>
    <div class="stat-trend trend-down">Perlu dikonfirmasi</div>
  </div>
  <div class="stat-card stat-accent-purple">
    <div class="stat-label">💰 Pendapatan Fasilitas</div>
    <div class="stat-value">Rp 4.8 Jt</div>
    <div class="stat-sub">April 2026</div>
  </div>
</div>
<div class="grid-2">
  <div class="card">
    <div class="card-header">
      <div class="card-title">📋 Reservasi Menunggu Konfirmasi</div>
      <span class="pill pill-amber">${menunggu} pending</span>
    </div>
    ${reservasiDB.filter(r=>r.status==='menunggu').map(r=>`
    <div class="ticket-card ticket-card-proses" style="margin-bottom:8px">
      <div class="ticket-top">
        <span class="ticket-id">${r.id}</span>
        <span class="pill pill-amber">Menunggu</span>
      </div>
      <div class="ticket-title">${r.fasilitas} — ${r.penghuni} (Unit ${r.unit})</div>
      <div class="ticket-meta">📅 ${r.tanggal} · ⏰ ${r.sesi} · 👥 ${r.peserta} orang · 💰 ${r.tarifLabel}</div>
      <div style="display:flex;gap:6px;margin-top:8px">
        <button class="btn btn-success btn-sm" onclick="setujuiReservasi('${r.id}')">✅ Setujui</button>
        <button class="btn btn-danger btn-sm" onclick="tolakReservasi('${r.id}')">❌ Tolak</button>
      </div>
    </div>`).join('') || '<div style="padding:20px;text-align:center;color:var(--text-tertiary);font-size:13px">Tidak ada reservasi menunggu</div>'}
  </div>
  <div class="card">
    <div class="card-header"><div class="card-title">📊 Penggunaan Fasilitas Hari Ini</div></div>
    <div class="bar-container">
      ${[
        {name:'Kolam Renang',pct:80,val:'40/50 org'},
        {name:'Fitness Center',pct:60,val:'18/30 org'},
        {name:'Lapangan Tenis',pct:100,val:'8/8 org'},
        {name:'Ruang Serbaguna',pct:0,val:'Kosong'},
        {name:'Game Room',pct:40,val:'8/20 org'},
        {name:'Yoga Studio',pct:0,val:'Maintenance'},
      ].map(f=>`
      <div class="bar-row">
        <div class="bar-label" style="font-size:11px">${f.name}</div>
        <div class="bar-track"><div class="bar-fill" style="width:${f.pct}%;background:${f.pct===100?'var(--red)':f.pct>=70?'var(--amber-mid)':f.pct===0?'var(--gray-mid)':'var(--teal-mid)'}"></div></div>
        <div class="bar-val" style="width:80px;font-size:10px">${f.val}</div>
      </div>`).join('')}
    </div>
    <div style="margin-top:12px;font-size:11px;color:var(--text-tertiary)">Data real-time diperbarui setiap 5 menit</div>
  </div>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">📅 Jadwal Reservasi Hari Ini — 22 Apr 2026</div></div>
  ${hari.length > 0 ? `<table class="table">
    <thead><tr><th>Fasilitas</th><th>Penghuni</th><th>Unit</th><th>Sesi</th><th>Peserta</th><th>Status</th></tr></thead>
    <tbody>
      ${hari.map(r=>`<tr>
        <td><strong>${r.fasilitas}</strong></td>
        <td>${r.penghuni}</td>
        <td style="font-family:monospace">${r.unit}</td>
        <td>${r.sesi}</td>
        <td>${r.peserta} orang</td>
        <td><span class="pill ${r.status==='disetujui'?'pill-teal':r.status==='menunggu'?'pill-amber':'pill-red'}">${r.status==='disetujui'?'✓ Disetujui':r.status==='menunggu'?'⏳ Menunggu':'✗ Ditolak'}</span></td>
      </tr>`).join('')}
    </tbody>
  </table>` : '<div style="padding:16px;text-align:center;color:var(--text-tertiary)">Belum ada reservasi hari ini</div>'}
</div>`;
};

// ══ ADMIN FASILITAS — RESERVASI MASUK ══
pages['fas-reservasi'] = () => {
  const menunggu = reservasiDB.filter(r => r.status === 'menunggu').length;
  return `
<div class="filter-row">
  <select class="filter-select" id="filterStatusRsv" onchange="filterReservasiTable()">
    <option value="">Semua Status</option>
    <option value="menunggu">Menunggu</option>
    <option value="disetujui">Disetujui</option>
    <option value="ditolak">Ditolak</option>
  </select>
  <div class="search-bar"><span class="search-icon">🔍</span><input class="form-input" placeholder="Cari nama, unit, fasilitas..." oninput="filterReservasiTable()" id="searchRsv"/></div>
</div>
${menunggu > 0 ? `<div class="alert alert-warning"><span class="alert-icon">⚠️</span><div><strong>${menunggu} reservasi menunggu konfirmasi.</strong> Penghuni menunggu persetujuan Anda. Segera proses!</div></div>` : ''}
<div class="card">
  <div class="card-header">
    <div><div class="card-title">📋 Semua Reservasi Fasilitas</div><div class="card-sub">${reservasiDB.length} total reservasi</div></div>
    <span class="pill pill-amber">${menunggu} menunggu</span>
  </div>
  <table class="table" id="rsvTable">
    <thead><tr><th>ID</th><th>Fasilitas</th><th>Penghuni</th><th>Unit</th><th>Tanggal</th><th>Sesi</th><th>Peserta</th><th>Tarif</th><th>Status</th><th>Aksi</th></tr></thead>
    <tbody>
      ${reservasiDB.map(r=>`
      <tr data-status="${r.status}" data-nama="${r.penghuni.toLowerCase()}">
        <td style="font-family:monospace;font-size:11px">${r.id}</td>
        <td><strong>${r.fasilitas}</strong></td>
        <td>${r.penghuni}</td>
        <td style="font-family:monospace">${r.unit}</td>
        <td>${r.tanggal}</td>
        <td>${r.sesi}</td>
        <td>${r.peserta} org</td>
        <td>${r.tarifLabel}</td>
        <td><span class="pill ${r.status==='disetujui'?'pill-teal':r.status==='menunggu'?'pill-amber':'pill-red'}" id="pill-${r.id}">${
          r.status==='disetujui'?'✓ Disetujui':r.status==='menunggu'?'⏳ Menunggu':'✗ Ditolak'
        }</span></td>
        <td>
          ${r.status==='menunggu' ? `
          <div style="display:flex;gap:4px">
            <button class="btn btn-success btn-sm" onclick="setujuiReservasi('${r.id}')">✅ Setujui</button>
            <button class="btn btn-danger btn-sm" onclick="tolakReservasi('${r.id}')">❌ Tolak</button>
          </div>` : `<span style="font-size:11px;color:var(--text-tertiary)">Selesai</span>`}
        </td>
      </tr>`).join('')}
    </tbody>
  </table>
</div>`;
};

// ══ ADMIN FASILITAS — JADWAL FASILITAS ══
pages['fas-jadwal'] = () => `
<div class="filter-row">
  <select class="filter-select"><option>Minggu Ini</option><option>Minggu Depan</option></select>
  <button class="btn btn-primary" onclick="showToast('📅 Tambah slot jadwal baru','info')">+ Tambah Slot</button>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">📅 Jadwal Penggunaan Fasilitas</div></div>
  ${['Senin, 21 Apr','Selasa, 22 Apr','Rabu, 23 Apr','Kamis, 24 Apr'].map((hari,hi)=>`
  <div class="clean-day">
    <div class="clean-day-label">${hari}</div>
    ${[
      ...reservasiDB.filter(r=>r.status==='disetujui').slice(hi%2===0?0:1, hi%2===0?2:3).map(r=>({
        area: r.fasilitas, waktu: r.sesi, info: `${r.penghuni} (Unit ${r.unit})`, dot: 'var(--teal-mid)'
      })),
      {area:'Kolam Renang',waktu:'06:00–21:00',info:'Umum — Tanpa reservasi',dot:'var(--blue-mid)'},
      {area:'Fitness Center',waktu:'05:00–22:00',info:'Umum — Tanpa reservasi',dot:'var(--blue-mid)'},
    ].slice(0,4).map(s=>`
    <div class="clean-slot">
      <div class="clean-dot" style="background:${s.dot}"></div>
      <div class="clean-area">${s.area}</div>
      <div class="clean-time" style="flex:1">${s.waktu}</div>
      <div style="font-size:11px;color:var(--text-secondary)">${s.info}</div>
    </div>`).join('')}
  </div>`).join('')}
</div>
<div class="card">
  <div class="card-header"><div class="card-title">📊 Kalender Reservasi Terkonfirmasi</div></div>
  <table class="table">
    <thead><tr><th>Fasilitas</th><th>Tanggal</th><th>Sesi</th><th>Penghuni</th><th>Unit</th><th>Peserta</th><th>Status</th></tr></thead>
    <tbody>
      ${reservasiDB.filter(r=>r.status==='disetujui').map(r=>`
      <tr>
        <td><strong>${r.fasilitas}</strong></td>
        <td>${r.tanggal}</td>
        <td>${r.sesi}</td>
        <td>${r.penghuni}</td>
        <td style="font-family:monospace">${r.unit}</td>
        <td>${r.peserta} orang</td>
        <td><span class="pill pill-teal">✓ Terkonfirmasi</span></td>
      </tr>`).join('')}
    </tbody>
  </table>
</div>`;

// ══ ADMIN FASILITAS — KELOLA FASILITAS ══
pages['fas-fasilitas'] = () => `
<div class="filter-row">
  <button class="btn btn-primary" onclick="tambahFasilitas()">+ Tambah Fasilitas</button>
</div>
<div class="facility-grid">
  ${[
    {icon:'🏊',name:'Kolam Renang',loc:'Lantai G Tower A',jam:'06:00–21:00',status:'Buka',cap:'50 orang',tarif:'Rp 75.000/sesi',color:'#E6F1FB'},
    {icon:'🏋️',name:'Fitness Center',loc:'Lantai 2 Tower A',jam:'05:00–22:00',status:'Buka',cap:'30 orang',tarif:'Rp 50.000/sesi',color:'#E1F5EE'},
    {icon:'🎾',name:'Lapangan Tenis',loc:'Rooftop Tower B',jam:'07:00–20:00',status:'Buka',cap:'8 orang',tarif:'Rp 100.000/sesi',color:'#FAEEDA'},
    {icon:'🎮',name:'Game Room',loc:'Lantai 3 Tower B',jam:'10:00–22:00',status:'Buka',cap:'20 orang',tarif:'Rp 30.000/sesi',color:'#EEEDFE'},
    {icon:'🏟️',name:'Ruang Serbaguna',loc:'Lantai 1 Tower C',jam:'08:00–22:00',status:'Buka',cap:'200 orang',tarif:'Rp 500.000/sesi',color:'#EAF3DE'},
    {icon:'🧘',name:'Yoga Studio',loc:'Lantai 4 Tower A',jam:'06:00–21:00',status:'Maintenance',cap:'15 orang',tarif:'Rp 60.000/sesi',color:'#FCEBEB'},
  ].map(f=>`
  <div class="facility-card">
    <div class="facility-img" style="background:${f.color}">${f.icon}</div>
    <div class="facility-body">
      <div class="facility-name">${f.name}</div>
      <div class="facility-meta">📍 ${f.loc}</div>
      <div class="facility-meta">⏰ ${f.jam} · 👥 Maks. ${f.cap}</div>
      ${slotInfo(f.name)}
      <div class="facility-meta" style="font-weight:600;color:var(--blue)">💰 ${f.tarif}</div>
      <div class="${f.status==='Buka'?'facility-status-open':'facility-status-closed'}" style="margin:5px 0">● ${f.status}</div>
      <div style="display:flex;gap:5px;margin-top:6px">
        <button class="btn btn-sm" onclick="editFasilitas('${f.name}')">✏️ Edit</button>
        <button class="btn btn-sm btn-danger" onclick="tutupFasilitas('${f.name}')">${f.status==='Buka'?'🔒 Tutup':'🔓 Buka'}</button>
      </div>
    </div>
  </div>`).join('')}
</div>`;

// ══ ADMIN FASILITAS — TAGIHAN RESERVASI ══
pages['fas-tagihan'] = () => {
  const sudahSetuju = reservasiDB.filter(r=>r.status==='disetujui');
  const totalPendapatan = sudahSetuju.reduce((s,r)=>s+r.tarif,0);
  const sudahBayar = sudahSetuju.filter(r=>r.statusBayar==='lunas');
  const belumBayar = sudahSetuju.filter(r=>r.statusBayar!=='lunas');
  return `
<div class="stat-grid stat-grid-4">
  <div class="stat-card stat-accent"><div class="stat-label">💰 Total Tagihan</div><div class="stat-value" style="font-size:18px">Rp ${totalPendapatan.toLocaleString('id-ID')}</div><div class="stat-sub">${sudahSetuju.length} reservasi disetujui</div></div>
  <div class="stat-card stat-accent-green"><div class="stat-label">✅ Sudah Dibayar</div><div class="stat-value" style="font-size:18px">${sudahBayar.length}</div><div class="stat-sub">reservasi</div></div>
  <div class="stat-card stat-accent-amber"><div class="stat-label">⏳ Belum Dibayar</div><div class="stat-value" style="font-size:18px">${belumBayar.length}</div><div class="stat-sub">menunggu pembayaran penghuni</div></div>
  <div class="stat-card stat-accent-red"><div class="stat-label">📊 Total Bulan Ini</div><div class="stat-value" style="font-size:18px">Rp 4.8 Jt</div><div class="stat-sub">April 2026</div></div>
</div>
${belumBayar.length > 0 ? `<div class="alert alert-warning"><span class="alert-icon">⚠️</span><div><strong>${belumBayar.length} tagihan reservasi</strong> belum dibayar oleh penghuni. Tagihan otomatis muncul di E-Billing penghuni.</div></div>` : ''}
<div class="card">
  <div class="card-header"><div class="card-title">💰 Tagihan Reservasi — April 2026</div><button class="btn btn-sm" onclick="doExport('Tagihan_Fasilitas.xlsx')">📥 Export</button></div>
  <table class="table">
    <thead><tr><th>ID Reservasi</th><th>Penghuni</th><th>Unit</th><th>Fasilitas</th><th>Tanggal</th><th>Tarif</th><th>Status Bayar</th><th>Aksi</th></tr></thead>
    <tbody>
      ${reservasiDB.filter(r=>r.status==='disetujui').map(r=>`
      <tr>
        <td style="font-family:monospace;font-size:11px">${r.id}</td>
        <td>${r.penghuni}</td>
        <td style="font-family:monospace">${r.unit}</td>
        <td><strong>${r.fasilitas}</strong></td>
        <td>${r.tanggal}</td>
        <td><strong>${r.tarifLabel}</strong></td>
        <td><span class="pill ${r.statusBayar==='lunas'?'pill-teal':'pill-amber'}">${r.statusBayar==='lunas'?'✓ Lunas':'⏳ Belum Bayar'}</span></td>
        <td><button class="btn btn-sm" onclick="showToast('Detail tagihan ${r.id}','info')">Detail</button></td>
      </tr>`).join('')}
    </tbody>
  </table>
  <div style="padding:10px 0 4px;font-size:12px;color:var(--text-secondary);border-top:1px solid var(--border-light);margin-top:8px">
    💡 Tagihan otomatis dikirim ke E-Billing penghuni saat reservasi disetujui. Penghuni dapat membayar langsung dari halaman tagihan mereka.
  </div>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">📊 Rekap Pendapatan per Fasilitas — April 2026</div></div>
  <div class="bar-container">
    ${[
      {name:'Ruang Serbaguna',pct:90,val:'Rp 2.0 Jt'},
      {name:'Lapangan Tenis',pct:50,val:'Rp 1.0 Jt'},
      {name:'Kolam Renang',pct:38,val:'Rp 750 rb'},
      {name:'Fitness Center',pct:25,val:'Rp 500 rb'},
      {name:'Game Room',pct:15,val:'Rp 300 rb'},
    ].map(f=>`
    <div class="bar-row">
      <div class="bar-label" style="font-size:11px">${f.name}</div>
      <div class="bar-track"><div class="bar-fill" style="width:${f.pct}%;background:var(--blue-mid)"></div></div>
      <div class="bar-val">${f.val}</div>
    </div>`).join('')}
  </div>
</div>`;
};

function filterReservasiTable() {
  const filter = document.getElementById('filterStatusRsv')?.value || '';
  const search = (document.getElementById('searchRsv')?.value || '').toLowerCase();
  const rows = document.querySelectorAll('#rsvTable tbody tr');
  rows.forEach(r => {
    const status = r.getAttribute('data-status') || '';
    const nama = r.getAttribute('data-nama') || '';
    const teks = r.textContent.toLowerCase();
    const matchStatus = !filter || status === filter;
    const matchSearch = !search || teks.includes(search);
    r.style.display = matchStatus && matchSearch ? '' : 'none';
  });
}

// ─── Navigation ───
let currentRole = 'superadmin', currentPage = 'sa-homepage';

function buildNav(role) {
  const r = roles[role];
  const nav = document.getElementById('sideNav');
  nav.innerHTML = '';
  r.nav.forEach(g => {
    const sec = document.createElement('div');
    sec.className = 'nav-section';
    sec.textContent = g.section;
    nav.appendChild(sec);
    g.items.forEach(item => {
      const el = document.createElement('div');
      el.className = 'nav-item' + (item.id === currentPage ? ' active' : '');
      el.innerHTML = `<span class="nav-icon">${item.icon}</span><span style="flex:1">${item.label}</span>${item.badge ? `<span class="nav-badge">${item.badge}</span>` : ''}`;
      el.onclick = () => navigateTo(item.id);
      nav.appendChild(el);
    });
  });
}

function navigateTo(pageId) {
  currentPage = pageId;
  // Update badge reservasi secara dinamis untuk admin fasilitas
  if (currentRole === 'fasilitas') {
    const menunggu = reservasiDB.filter(r => r.status === 'menunggu').length;
    const tagihanBelumBayar = reservasiDB.filter(r => r.status === 'disetujui' && r.statusBayar !== 'lunas').length;
    const fasRole = roles['fasilitas'];
    fasRole.nav[0].items.find(i=>i.id==='fas-reservasi').badge = menunggu > 0 ? String(menunggu) : null;
    fasRole.nav[0].items.find(i=>i.id==='fas-tagihan').badge = tagihanBelumBayar > 0 ? String(tagihanBelumBayar) : null;
  }
  // Update badge tagihan penghuni secara dinamis
  if (currentRole === 'penghuni') {
    const tagihanRsv = notifPenghuni.filter(n=>n.status==='tagihan').length;
    const pghRole = roles['penghuni'];
    pghRole.nav[0].items.find(i=>i.id==='pgh-tagihan').badge = tagihanRsv > 0 ? String(tagihanRsv) : null;
  }
  buildNav(currentRole);
  const fn = pages[pageId];
  document.getElementById('mainContent').innerHTML = fn
    ? fn()
    : `<div class="card"><div style="padding:20px;text-align:center;color:var(--text-tertiary)">Halaman sedang dalam pengembangan.</div></div>`;
  document.getElementById('pageTitleEl').textContent = pageTitles[pageId] || pageId;
  document.getElementById('breadcrumbEl').textContent = roles[currentRole].role;
}

function switchRole(role) {
  currentRole = role;
  currentPage = defaultPage[role];
  const r = roles[role];
  document.getElementById('avatarEl').textContent = r.avatar;
  document.getElementById('userNameEl').textContent = r.name;
  document.getElementById('userRoleEl').textContent = r.role;
  buildNav(role);
  navigateTo(currentPage);
}

// ─── Invoice modal ───
// ── Billing state (simpan konfirmasi per unit) ──
const billingKonfirmasi = {};

function showInvoice(unit, nama, total) {
  openBillingModal(unit, nama, total, false);
}

function konfirmasiBayar(unit, nama, total) {
  openBillingModal(unit, nama, total, true);
}

function openBillingModal(unit, nama, total, bukaKonfirmasi) {
  const old = document.getElementById('invoiceModalGlobal');
  if (old) old.remove();

  const konfData = billingKonfirmasi[unit];
  const sudahLunas = !!konfData;
  const tglCetak = new Date().toLocaleDateString('id-ID',{day:'2-digit',month:'long',year:'numeric'});
  const txnId = 'TXN-202604-' + unit;

  const konfirmasiSection = sudahLunas ? `
    <div style="background:#E8F8EF;border:1.5px solid #25D366;border-radius:10px;padding:14px 16px;margin-bottom:12px">
      <div style="font-size:13px;font-weight:700;color:#0A5C36;margin-bottom:6px">✅ PEMBAYARAN TELAH DIKONFIRMASI</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;font-size:12px">
        <span style="color:#555">Metode</span><span style="font-weight:600">${konfData.metode}</span>
        <span style="color:#555">Tanggal Bayar</span><span style="font-weight:600">${konfData.tgl}</span>
        <span style="color:#555">ID Transaksi</span><span style="font-weight:600;font-family:monospace">${txnId}</span>
        <span style="color:#555">Dikonfirmasi</span><span style="font-weight:600">${konfData.dikonfirmasiOleh}</span>
      </div>
    </div>` : `
    <div style="background:#FFF8E1;border:1px solid #FFD54F;border-radius:10px;padding:12px 16px;margin-bottom:12px;font-size:12px;color:#7B5800">
      ⏳ Belum dikonfirmasi — Status tagihan masih <strong>Menunggu / Terlambat</strong>
    </div>`;

  const formKonfirmasi = (!sudahLunas && bukaKonfirmasi) ? `
    <div id="formKonf" style="border:1px solid var(--border-mid);border-radius:10px;padding:16px;margin-bottom:12px;background:var(--bg-secondary)">
      <div style="font-size:13px;font-weight:700;color:var(--text-primary);margin-bottom:12px">💳 Konfirmasi Pembayaran</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px">
        <div>
          <div style="font-size:11px;font-weight:600;color:var(--text-secondary);margin-bottom:4px">Metode Pembayaran</div>
          <select id="konfMetode" class="form-input" style="font-size:12px">
            <option>Transfer Bank BCA</option><option>GoPay</option><option>OVO</option>
            <option>DANA</option><option>ShopeePay</option><option>Tunai</option>
          </select>
        </div>
        <div>
          <div style="font-size:11px;font-weight:600;color:var(--text-secondary);margin-bottom:4px">Tanggal Bayar</div>
          <input type="date" id="konfTgl" class="form-input" style="font-size:12px" value="${new Date().toISOString().slice(0,10)}"/>
        </div>
      </div>
      <div style="margin-bottom:10px">
        <div style="font-size:11px;font-weight:600;color:var(--text-secondary);margin-bottom:4px">Catatan (opsional)</div>
        <input id="konfCatatan" class="form-input" style="font-size:12px" placeholder="Mis: ref. transfer 123456789"/>
      </div>
      <button onclick="eksekusiKonfirmasi('${unit}','${nama}','${total}')" class="btn btn-success" style="width:100%;justify-content:center;padding:10px;font-size:13px">✓ Konfirmasi Lunas & Cetak Bukti</button>
    </div>` : '';

  const invoiceHTML = `
    <div id="printArea">
      <div style="text-align:center;margin-bottom:18px">
        <div style="font-size:28px;font-weight:900;color:var(--blue);letter-spacing:-1px">SiManTap</div>
        <div style="font-size:12px;color:var(--text-tertiary)">Platform Manajemen Apartemen Cerdas</div>
        <div style="font-size:11px;color:var(--text-tertiary)">Grand Surabaya Apartment · Telp. 085755112289</div>
        <div style="margin:10px 0;height:2.5px;background:linear-gradient(90deg,var(--blue),var(--teal-mid))"></div>
        <div style="font-size:15px;font-weight:800;letter-spacing:3px;color:var(--text-primary)">INVOICE TAGIHAN IPL</div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;font-size:12px;margin-bottom:16px;background:var(--bg-secondary);padding:12px;border-radius:8px">
        <span style="color:var(--text-secondary)">No. Invoice</span><span style="font-weight:700;font-family:monospace">INV-202604-${unit}</span>
        <span style="color:var(--text-secondary)">No. Unit</span><span style="font-weight:600">${unit}</span>
        <span style="color:var(--text-secondary)">Nama Penghuni</span><span style="font-weight:600">${nama}</span>
        <span style="color:var(--text-secondary)">Periode Tagihan</span><span style="font-weight:600">April 2026</span>
        <span style="color:var(--text-secondary)">Tanggal Cetak</span><span style="font-weight:600">${tglCetak}</span>
      </div>
      <div style="border:1px solid var(--border-mid);border-radius:8px;overflow:hidden;margin-bottom:14px">
        <div style="background:var(--blue);padding:8px 14px;font-size:11px;font-weight:700;color:#fff;text-transform:uppercase;letter-spacing:.05em">Rincian Tagihan</div>
        <div style="padding:0 14px">
          <div style="display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--border-light);font-size:13px"><span>Iuran Pengelolaan Lingkungan (IPL)</span><span>Rp 770.000</span></div>
          <div style="display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--border-light);font-size:13px"><span>Parkir Kendaraan</span><span>Rp 150.000</span></div>
          <div style="display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--border-light);font-size:13px"><span>Lainnya</span><span>Rp 0</span></div>
          <div style="display:flex;justify-content:space-between;padding:11px 0;font-size:15px;font-weight:800;color:var(--blue)"><span>TOTAL TAGIHAN</span><span>Rp ${total}</span></div>
        </div>
      </div>
      ${konfirmasiSection}
      ${formKonfirmasi}
      <div style="font-size:10px;color:var(--text-tertiary);text-align:center;margin-top:8px;border-top:1px dashed var(--border-mid);padding-top:8px">
        Dokumen ini dicetak otomatis oleh sistem SiManTap · simantap.id · ${tglCetak}
      </div>
    </div>`;

  const modal = document.createElement('div');
  modal.id = 'invoiceModalGlobal';
  modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.55);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px';
  modal.innerHTML = `
    <div style="background:#fff;border-radius:18px;width:540px;max-height:92vh;overflow-y:auto;box-shadow:0 24px 80px rgba(0,0,0,0.3)">
      <div style="padding:24px 28px">${invoiceHTML}</div>
      <div style="padding:0 28px 20px;display:flex;gap:8px;justify-content:flex-end;border-top:1px solid var(--border-light);padding-top:14px">
        <button class="btn btn-primary" onclick="window.print()">🖨 Print / Simpan PDF</button>
        ${sudahLunas ? `<button class="btn btn-success" onclick="window.print()">📄 Cetak Bukti Konfirmasi</button>` : ''}
        <button class="btn" onclick="document.getElementById('invoiceModalGlobal').remove()">Tutup</button>
      </div>
    </div>`;
  document.body.appendChild(modal);
}

function eksekusiKonfirmasi(unit, nama, total) {
  const metode = document.getElementById('konfMetode')?.value || 'Transfer Bank';
  const tglVal = document.getElementById('konfTgl')?.value;
  const catatan = document.getElementById('konfCatatan')?.value || '';
  const tglFmt = tglVal ? new Date(tglVal).toLocaleDateString('id-ID',{day:'2-digit',month:'short',year:'numeric'}) : new Date().toLocaleDateString('id-ID',{day:'2-digit',month:'short',year:'numeric'});

  // Simpan data konfirmasi
  billingKonfirmasi[unit] = { metode, tgl: tglFmt, catatan, dikonfirmasiOleh: currentUserInfo?.acc?.nama || 'Admin Keuangan' };

  // Update tabel
  const statusEl = document.getElementById('status_' + unit);
  const tglEl = document.getElementById('tgl_' + unit);
  const btnEl = document.getElementById('konfBtn_' + unit);
  if (statusEl) statusEl.innerHTML = '<span class="pill pill-teal">Lunas</span>';
  if (tglEl) tglEl.textContent = tglFmt;
  if (btnEl) btnEl.outerHTML = '<span style="font-size:11px;color:var(--teal);padding:4px">✓ Lunas</span>';
  const counter = document.getElementById('countLunas');
  if (counter) counter.textContent = parseInt(counter.textContent) + 1;

  // Tutup modal & buka ulang dengan bukti konfirmasi
  document.getElementById('invoiceModalGlobal').remove();
  showToast('✅ Pembayaran Unit <strong>' + unit + '</strong> — ' + nama + ' dikonfirmasi LUNAS!', 'success', 4000);
  // Buka modal invoice dgn status lunas (untuk print bukti)
  setTimeout(() => openBillingModal(unit, nama, total, false), 300);
}

function filterTagihan() {
  const filter = document.getElementById('filterStatusTagihan')?.value || '';
  const search = (document.getElementById('searchTagihan')?.value || '').toLowerCase();
  const rows = document.querySelectorAll('#billingTable tbody tr');
  rows.forEach(r => {
    const status = r.getAttribute('data-status') || '';
    const nama = r.getAttribute('data-nama') || '';
    const unit = r.cells[0]?.textContent || '';
    const matchStatus = !filter || status === filter;
    const matchSearch = !search || nama.toLowerCase().includes(search) || unit.toLowerCase().includes(search);
    r.style.display = matchStatus && matchSearch ? '' : 'none';
  });
}

// ─── Chat functions ───
let activeUser = null;
function setActiveChat(el, nama, unit) {
  activeUser = {nama, unit};
  document.getElementById('chatWith').textContent = `${nama} — Unit ${unit}`;
  const wrap = document.getElementById('adminChatWrap');
  wrap.innerHTML = `
    <div class="chat-msg chat-in"><div class="chat-bubble">Halo admin, AC saya masih bocor sudah 2 hari ya</div><div class="chat-time">${nama} · 09:30</div></div>
    <div class="chat-msg chat-out"><div class="chat-bubble">Halo Pak/Bu ${nama}, tiket sudah kami proses. Teknisi sedang dalam perjalanan.</div><div class="chat-time">Admin · 09:35</div></div>
  `;
}

function buatTiketDariChat() {
  if (!activeUser) {
    alert('Pilih percakapan dulu sebelum membuat tiket.');
    return;
  }
  // Isi form tiket otomatis dari data penghuni aktif
  document.getElementById('tiketNamaPenghuni').textContent = activeUser.nama;
  document.getElementById('tiketUnitPenghuni').textContent = activeUser.unit;
  document.getElementById('tiketPenghuni').value = activeUser.nama;
  document.getElementById('tiketUnit').value = activeUser.unit;
  document.getElementById('tiketJudul').value = `Kerusakan Unit ${activeUser.unit} — (dari chat)`;
  document.getElementById('tiketDeskripsi').value = '';
  document.getElementById('tiketChatModal').style.display = 'flex';
}

function simpanTiketDariChat() {
  const judul = document.getElementById('tiketJudul').value.trim();
  const kat   = document.getElementById('tiketKategori').value;
  const tek   = document.getElementById('tiketTeknisi').value;
  if (!judul) { alert('Judul tiket tidak boleh kosong.'); return; }
  document.getElementById('tiketChatModal').style.display = 'none';
  // Kirim konfirmasi di chat
  const wrap = document.getElementById('adminChatWrap');
  if (wrap) {
    const timeNow = `${new Date().getHours()}:${String(new Date().getMinutes()).padStart(2,'0')}`;
    const div = document.createElement('div');
    div.className = 'chat-msg chat-out';
    div.innerHTML = `<div class="chat-bubble" style="background:var(--teal);color:#fff">✅ Tiket kerusakan telah dibuat: <strong>${judul}</strong> · Kategori: ${kat} · Teknisi: ${tek}</div><div class="chat-time">Admin · ${timeNow}</div>`;
    wrap.appendChild(div);
    wrap.scrollTop = wrap.scrollHeight;
  }
  setTimeout(() => alert(`✅ Tiket berhasil dibuat!\n\nJudul: ${judul}\nKategori: ${kat}\nTeknisi: ${tek}\n\nTiket dapat dilihat di menu Tiket Kerusakan.`), 100);
}

function openWAToTenant() {
  if (!activeUser) { showToast('Pilih percakapan dulu!', 'warning'); return; }
  const unit = activeUser.unit;
  const tenant = tenantWA[unit];
  const waNum = tenant ? tenant.wa : '6285755112289';
  const msg = encodeURIComponent(`Halo ${activeUser.nama}, ini CS SiManTap. Menindaklanjuti chat Anda di unit ${unit}. Ada yang bisa kami bantu lebih lanjut?`);
  window.open(`https://wa.me/${waNum}?text=${msg}`, '_blank');
  showToast('📱 Membuka WhatsApp ke ' + activeUser.nama + ' (Unit ' + unit + ')', 'success', 3000);
}

function sendAdminMsg() {
  const input = document.getElementById('adminChatInput');
  if (!input || !input.value.trim()) return;
  const wrap = document.getElementById('adminChatWrap');
  const timeNow = () => `${new Date().getHours()}:${String(new Date().getMinutes()).padStart(2,'0')}`;
  const div = document.createElement('div');
  div.className = 'chat-msg chat-out';
  div.innerHTML = `<div class="chat-bubble">${input.value}</div><div class="chat-time">Admin · ${timeNow()}</div>`;
  wrap.appendChild(div);
  wrap.scrollTop = wrap.scrollHeight;
  const sentMsg = input.value;
  input.value = '';

  // Simulasi penghuni online & balas — realtime feel
  const typingDiv = document.createElement('div');
  typingDiv.className = 'chat-msg chat-in';
  typingDiv.id = 'adminTypingIndicator';
  typingDiv.innerHTML = `<div class="chat-bubble" style="color:var(--text-tertiary);font-style:italic;font-size:11px">✍️ ${activeUser?.nama || 'Penghuni'} sedang mengetik...</div>`;
  setTimeout(() => {
    wrap.appendChild(typingDiv);
    wrap.scrollTop = wrap.scrollHeight;
    const delay = 1500 + Math.random() * 1500;
    setTimeout(() => {
      document.getElementById('adminTypingIndicator')?.remove();
      const replies = [
        'Baik pak, terima kasih sudah merespons 🙏',
        'Oh begitu, ditunggu ya pak teknisinya.',
        'Oke pak, saya tunggu kabarnya.',
        'Siap, terima kasih admin 🙏',
        'Kalau sudah selesai mohon dikonfirmasi ya pak.',
      ];
      const reply = document.createElement('div');
      reply.className = 'chat-msg chat-in';
      reply.innerHTML = `<div class="chat-bubble">${replies[Math.floor(Math.random()*replies.length)]}</div><div class="chat-time">${activeUser?.nama || 'Penghuni'} · ${timeNow()}</div>`;
      wrap.appendChild(reply);
      wrap.scrollTop = wrap.scrollHeight;
      // Notif badge
      showToast('💬 Balasan baru dari ' + (activeUser?.nama || 'Penghuni'), 'info', 2500);
    }, delay);
  }, 800);
}

function sendUserMsg() {
  const input = document.getElementById('userChatInput');
  if (!input || !input.value.trim()) return;
  const wrap = document.getElementById('userChatWrap');
  const timeNow = `${new Date().getHours()}:${String(new Date().getMinutes()).padStart(2,'0')}`;
  const div = document.createElement('div');
  div.className = 'chat-msg chat-out';
  div.innerHTML = `<div class="chat-bubble">${input.value}</div><div class="chat-time">Anda · ${timeNow}</div>`;
  wrap.appendChild(div);
  wrap.scrollTop = wrap.scrollHeight;
  input.value = '';
  setTimeout(() => {
    const reply = document.createElement('div');
    reply.className = 'chat-msg chat-in';
    const replies = [
      'Terima kasih pesannya, akan segera kami tindaklanjuti 🙏',
      'Baik, kami akan mengecek dalam 5-10 menit ya.',
      'Sudah kami catat, tim terkait akan segera menghubungi Anda.',
    ];
    reply.innerHTML = `<div class="chat-bubble">${replies[Math.floor(Math.random()*replies.length)]}</div><div class="chat-time">Admin CS · ${new Date().getHours()}:${String(new Date().getMinutes()).padStart(2,'0')}</div>`;
    wrap.appendChild(reply);
    wrap.scrollTop = wrap.scrollHeight;
  }, 1200);
}

// ── Nomor WA penghuni (untuk direct WA dari Live Chat) ──
const tenantWA = {
  '12A': { nama: 'Hendra Gunawan', wa: '6289975285000' },
  '05B': { nama: 'Maya Sari',      wa: '6282345678901' },
  '18C': { nama: 'Rudi Hartono',   wa: '6283456789012' },
  '07A': { nama: 'Dewi Lestari',   wa: '6281234567890' },
  '22B': { nama: 'Fajar Nugraha',  wa: '6285678901234' },
};

function openWA() {
  // Jika ada chat aktif, langsung WA ke penghuni tersebut
  if (activeUser) {
    const unit = activeUser.unit;
    const tenant = tenantWA[unit];
    const waNum = tenant ? tenant.wa : '6285755112289';
    const msg = encodeURIComponent(`Halo ${activeUser.nama}, ini CS SiManTap. Menindaklanjuti chat Anda mengenai unit ${unit}. Ada yang bisa kami bantu lebih lanjut?`);
    window.open(`https://wa.me/${waNum}?text=${msg}`, '_blank');
    return;
  }
  // Default WA ke CS
  const msg = encodeURIComponent('Halo Admin SiManTap, saya ingin bertanya...');
  window.open(`https://wa.me/6285755112289?text=${msg}`, '_blank');
}

// ─── Generate Tagihan Otomatis ───
function showGenerateModal() {
  const old = document.getElementById('generateModalGlobal');
  if (old) old.remove();

  const now2 = new Date();
  const bulanList = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  const bulanOptions = bulanList.map((b,i) =>
    `<option value="${i}" ${i === now2.getMonth() ? 'selected' : ''}>${b} ${now2.getFullYear()}</option>`
  ).join('');

  const modal = document.createElement('div');
  modal.id = 'generateModalGlobal';
  modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:99999;display:flex;align-items:center;justify-content:center';
  modal.innerHTML = `
    <div style="background:#fff;border-radius:16px;width:460px;box-shadow:0 24px 80px rgba(0,0,0,0.2);overflow:hidden">
      <div style="background:linear-gradient(135deg,#185FA5,#1D9E75);padding:20px 24px;color:#fff">
        <div style="font-size:16px;font-weight:700">⚡ Generate Tagihan Otomatis</div>
        <div style="font-size:12px;opacity:.8;margin-top:3px">Buat tagihan IPL untuk seluruh unit sekaligus</div>
      </div>
      <div style="padding:24px">
        <div class="form-row">
          <div class="form-label">Periode Tagihan</div>
          <select class="form-input" id="genBulan">${bulanOptions}</select>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
          <div class="form-row" style="margin-bottom:0">
            <div class="form-label">Target Unit</div>
            <select class="form-input" id="genTarget">
              <option>Semua Tower (440 unit)</option>
              <option>Tower A (176 unit)</option>
              <option>Tower B (160 unit)</option>
              <option>Tower C (104 unit)</option>
            </select>
          </div>
          <div class="form-row" style="margin-bottom:0">
            <div class="form-label">Tarif IPL / Unit</div>
            <input class="form-input" id="genTarif" value="Rp 770.000" />
          </div>
        </div>
        <div style="background:var(--blue-light);border-radius:8px;padding:12px;margin:14px 0;font-size:12px;color:var(--blue-dark)">
          📋 <strong>Ringkasan:</strong> 440 unit × Rp 770.000 = <strong>Rp 338.800.000</strong><br>
          Tagihan akan dikirim otomatis ke akun masing-masing penghuni via sistem & notifikasi.
        </div>
        <div class="form-row">
          <div class="form-label">Catatan Tambahan (opsional)</div>
          <textarea class="form-input" id="genCatatan" rows="2" placeholder="Contoh: Tagihan sudah termasuk biaya kebersihan tambahan bulan ini..."></textarea>
        </div>
        <div style="display:flex;gap:8px;margin-top:4px">
          <button class="btn btn-primary" style="flex:1;justify-content:center;padding:10px" onclick="prosesGenerateTagihan()">⚡ Generate Sekarang</button>
          <button class="btn" onclick="document.getElementById('generateModalGlobal').remove()" style="padding:10px 16px">Batal</button>
        </div>
      </div>
    </div>`;
  document.body.appendChild(modal);
}

function prosesGenerateTagihan() {
  const bulan = document.getElementById('genBulan');
  const target = document.getElementById('genTarget').value;
  const bulanList = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  const bulanTeks = bulanList[bulan.value] + ' ' + new Date().getFullYear();

  // Tutup modal
  document.getElementById('generateModalGlobal').remove();

  // Tampilkan loading sebentar lalu sukses
  const toast = document.createElement('div');
  toast.style.cssText = 'position:fixed;bottom:24px;right:24px;background:#1A1A18;color:#fff;padding:14px 20px;border-radius:12px;font-size:13px;z-index:9999;box-shadow:0 8px 24px rgba(0,0,0,0.3);display:flex;align-items:center;gap:10px';
  toast.innerHTML = `<span style="font-size:18px">⏳</span><div>Memproses tagihan <strong>${target}</strong>...</div>`;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.innerHTML = `<span style="font-size:18px">✅</span><div>Tagihan <strong>${bulanTeks}</strong> berhasil digenerate!<br><span style="font-size:11px;opacity:.75">440 tagihan terkirim · Total Rp 338.800.000</span></div>`;
    toast.style.background = '#0F6E56';
    setTimeout(() => toast.remove(), 3500);
  }, 1500);
}

// ─── UNIFIED CHART FUNCTIONS ───
const chartData = {
  labels: ['Okt','Nov','Des','Jan','Feb','Mar'],
  pendapatan: [168, 220, 192, 294, 302, 293],
  pengeluaran: [110, 128, 118, 120, 125, 132],
  laba:        [58,  92,  74,  174, 177, 161],
  tiket:       [38,  42,  35,  65,  58,  47],
  hadir:       [88,  90,  87,  92,  91,  95],
};

function drawAllCharts() {
  drawMainChart();
  drawTiketBarChart();
  drawDonutChart();
}



function drawTiketBarChart() {
  const canvas = document.getElementById('tiketBarChart');
  if (!canvas) return;
  const dpr = window.devicePixelRatio || 1;
  const W = canvas.offsetWidth || 600;
  const H = 80;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, W, H);

  const n = chartData.labels.length;
  const pad = { top: 8, right: 16, bottom: 4, left: 52 };
  const gW = W - pad.left - pad.right;
  const gH = H - pad.top - pad.bottom;
  const maxT = 70, minH = 80, maxH = 100;
  const bw = (gW / n) * 0.45;

  chartData.tiket.forEach((v, i) => {
    const x = pad.left + (i / (n-1)) * gW - bw/2;
    const bh = (v / maxT) * gH;
    const isLast = i === n-1;
    ctx.fillStyle = isLast ? '#EF9F27' : 'rgba(239,159,39,0.5)';
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, pad.top + gH - bh, bw, bh, 3);
    else ctx.rect(x, pad.top + gH - bh, bw, bh);
    ctx.fill();
    // Tiket label
    ctx.fillStyle = '#BA7517'; ctx.font = '9px Segoe UI'; ctx.textAlign = 'center';
    ctx.fillText(v, x + bw/2, pad.top + gH - bh - 2);
  });

  // Hadir % line
  const step = gW / (n - 1);
  ctx.beginPath();
  chartData.hadir.forEach((v, i) => {
    const x = pad.left + i * step;
    const y = pad.top + gH * (1 - (v - minH) / (maxH - minH));
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.strokeStyle = '#1D9E75'; ctx.lineWidth = 2; ctx.stroke();
  chartData.hadir.forEach((v, i) => {
    const x = pad.left + i * step;
    const y = pad.top + gH * (1 - (v - minH) / (maxH - minH));
    ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI*2);
    ctx.fillStyle = '#fff'; ctx.fill();
    ctx.strokeStyle = '#1D9E75'; ctx.lineWidth = 1.5; ctx.stroke();
  });

  // Y label kiri
  ctx.fillStyle = '#888780'; ctx.font = '9px Segoe UI'; ctx.textAlign = 'right';
  ctx.fillText('Tiket', pad.left - 4, pad.top + gH/2);
}





// ─── Init ───

function drawMainChart() {
  const canvas = document.getElementById('mainChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = canvas.offsetWidth * window.devicePixelRatio || 800;
  canvas.height = 200 * window.devicePixelRatio || 200;
  ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);
  const W = canvas.offsetWidth, H = 200;
  const pad = { top: 20, right: 20, bottom: 30, left: 55 };
  const gW = W - pad.left - pad.right;
  const gH = H - pad.top - pad.bottom;
  ctx.clearRect(0, 0, W, H);

  const allVals = [...chartData.pendapatan, ...chartData.pengeluaran, ...chartData.laba];
  const maxVal = Math.max(...allVals);
  const step = gW / (chartData.labels.length - 1);

  // Grid lines
  ctx.strokeStyle = 'rgba(0,0,0,0.06)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = pad.top + (gH / 4) * i;
    ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(W - pad.right, y); ctx.stroke();
    ctx.fillStyle = '#888780'; ctx.font = '10px Segoe UI';
    ctx.textAlign = 'right';
    const val = Math.round(maxVal * (1 - i/4));
    ctx.fillText(val >= 100 ? (val/1000*10|0)/10 + ' M' : val + ' Jt', pad.left - 6, y + 3);
  }

  // X labels
  ctx.textAlign = 'center'; ctx.fillStyle = '#888780'; ctx.font = '10px Segoe UI';
  chartData.labels.forEach((l, i) => {
    ctx.fillText(l, pad.left + i * step, H - 6);
  });

  // Draw line
  function drawLine(data, color, fill) {
    const pts = data.map((v, i) => ({ x: pad.left + i * step, y: pad.top + gH * (1 - v / maxVal) }));
    // Fill area
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pad.top + gH);
    pts.forEach(p => ctx.lineTo(p.x, p.y));
    ctx.lineTo(pts[pts.length-1].x, pad.top + gH);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    // Line
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    pts.forEach(p => ctx.lineTo(p.x, p.y));
    ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.stroke();
    // Dots
    pts.forEach(p => {
      ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI*2);
      ctx.fillStyle = '#fff'; ctx.fill();
      ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.stroke();
    });
  }

  drawLine(chartData.laba,        '#1D9E75', 'rgba(29,158,117,0.07)');
  drawLine(chartData.pengeluaran, '#A32D2D', 'rgba(163,45,45,0.07)');
  drawLine(chartData.pendapatan,  '#378ADD', 'rgba(55,138,221,0.1)');
}

function drawDonutChart() {
  const canvas = document.getElementById('donutChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const cx = 70, cy = 70, r = 55, inner = 35;
  ctx.clearRect(0, 0, 140, 140);
  const segs = [
    { val: 68, color: '#185FA5' },
    { val: 42, color: '#EF9F27' },
    { val: 32, color: '#A32D2D' },
  ];
  const total = segs.reduce((s, x) => s + x.val, 0);
  let angle = -Math.PI / 2;
  segs.forEach(s => {
    const sweep = (s.val / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = s.color; ctx.fill();
    angle += sweep;
  });
  // Inner hole
  ctx.beginPath(); ctx.arc(cx, cy, inner, 0, Math.PI*2);
  ctx.fillStyle = '#fff'; ctx.fill();
  // Center label
  ctx.fillStyle = '#1A1A18'; ctx.font = 'bold 13px Segoe UI'; ctx.textAlign = 'center';
  ctx.fillText('142 Jt', cx, cy + 5);
}

// ══ ADMIN FASILITAS PAGES ══
pages['fas-dashboard'] = () => `
<div class="homepage-hero" style="padding:20px 24px;margin-bottom:16px">
  <div class="hero-text"><h2 style="font-size:18px">Dashboard Fasilitas 🏊</h2><p style="font-size:12px">Kelola reservasi, jadwal, dan tagihan fasilitas apartemen</p></div>
  <div class="hero-stats">
    <div class="hero-stat"><div class="hero-stat-val" style="font-size:20px">2</div><div class="hero-stat-label">Menunggu</div></div>
    <div class="hero-stat"><div class="hero-stat-val" style="font-size:20px">28</div><div class="hero-stat-label">Bulan Ini</div></div>
    <div class="hero-stat"><div class="hero-stat-val" style="font-size:20px">Rp 1.8Jt</div><div class="hero-stat-label">Pendapatan</div></div>
  </div>
</div>
<div class="stat-grid stat-grid-4">
  <div class="stat-card stat-accent-amber" style="cursor:pointer" onclick="navigateTo('fas-reservasi')"><div class="stat-label">Menunggu Konfirmasi</div><div class="stat-value">2</div><div class="stat-trend trend-down">Perlu disetujui</div></div>
  <div class="stat-card stat-accent-green"><div class="stat-label">Disetujui Hari Ini</div><div class="stat-value">5</div></div>
  <div class="stat-card stat-accent" style="cursor:pointer" onclick="navigateTo('fas-tagihan')"><div class="stat-label">Tagihan Belum Bayar</div><div class="stat-value">3</div></div>
  <div class="stat-card stat-accent-red"><div class="stat-label">Ditolak Bulan Ini</div><div class="stat-value">3</div></div>
</div>`;

pages['fas-reservasi'] = () => `
<div class="filter-row">
  <select class="filter-select"><option>Semua Fasilitas</option><option>Kolam Renang</option><option>Lapangan Tenis</option><option>Ruang Serbaguna</option></select>
  <select class="filter-select"><option>Semua Status</option><option>Menunggu</option><option>Disetujui</option><option>Ditolak</option></select>
  <button class="btn btn-sm" onclick="doExport('Reservasi.xlsx')">Export</button>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">Daftar Reservasi Masuk</div><div class="card-sub">Masuk otomatis dari permintaan penghuni</div></div>
  <table class="table">
    <thead><tr><th>No.</th><th>Penghuni</th><th>Unit</th><th>Fasilitas</th><th>Tanggal</th><th>Sesi</th><th>Biaya</th><th>Status</th><th>Aksi</th></tr></thead>
    <tbody id="reservasiTableBody">
      <tr><td>RSV-001</td><td><strong>Hendra Gunawan</strong></td><td>12A</td><td>Kolam Renang</td><td>22 Apr 2026</td><td>06:00-08:00</td><td><span class="pill pill-teal">Gratis</span></td><td><span class="pill pill-amber">Menunggu</span></td>
        <td style="display:flex;gap:4px"><button class="btn btn-success btn-sm" onclick="setujuiReservasi('RSV-001','Hendra Gunawan','Kolam Renang',0)">Setujui</button><button class="btn btn-danger btn-sm" onclick="tolakReservasi('RSV-001')">Tolak</button></td></tr>
      <tr><td>RSV-002</td><td><strong>Maya Sari</strong></td><td>05B</td><td>Lapangan Tenis</td><td>22 Apr 2026</td><td>08:00-10:00</td><td><span class="pill pill-amber">Rp 75.000</span></td><td><span class="pill pill-amber">Menunggu</span></td>
        <td style="display:flex;gap:4px"><button class="btn btn-success btn-sm" onclick="setujuiReservasi('RSV-002','Maya Sari','Lapangan Tenis',75000)">Setujui</button><button class="btn btn-danger btn-sm" onclick="tolakReservasi('RSV-002')">Tolak</button></td></tr>
      <tr><td>RSV-003</td><td><strong>Rudi Hartono</strong></td><td>18C</td><td>Ruang Serbaguna</td><td>21 Apr 2026</td><td>13:00-17:00</td><td><span class="pill pill-amber">Rp 300.000</span></td><td><span class="pill pill-teal">Disetujui</span></td>
        <td><button class="btn btn-sm" onclick="detailReservasi('RSV-003','Rudi Hartono','Ruang Serbaguna',300000)">Detail</button></td></tr>
    </tbody>
  </table>
</div>`;

pages['fas-jadwal'] = () => `
<div class="card">
  <div class="card-header"><div class="card-title">Jadwal Fasilitas Hari Ini</div></div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">
    <div style="border:1px solid var(--border-light);border-radius:10px;overflow:hidden">
      <div style="background:var(--bg-secondary);padding:9px 12px;font-size:13px;font-weight:600">Kolam Renang · Gratis</div>
      <div style="padding:7px 12px;border-bottom:1px solid var(--border-light);display:flex;justify-content:space-between;font-size:12px"><span>06:00-08:00</span><span class="pill pill-teal" style="font-size:10px">Hendra G.</span></div>
      <div style="padding:7px 12px;display:flex;justify-content:space-between;font-size:12px"><span>08:00-10:00</span><span class="pill pill-gray" style="font-size:10px">Kosong</span></div>
    </div>
    <div style="border:1px solid var(--border-light);border-radius:10px;overflow:hidden">
      <div style="background:var(--bg-secondary);padding:9px 12px;font-size:13px;font-weight:600">Lapangan Tenis · Rp 75.000</div>
      <div style="padding:7px 12px;border-bottom:1px solid var(--border-light);display:flex;justify-content:space-between;font-size:12px"><span>08:00-10:00</span><span class="pill pill-amber" style="font-size:10px">Maya S.</span></div>
      <div style="padding:7px 12px;display:flex;justify-content:space-between;font-size:12px"><span>15:00-17:00</span><span class="pill pill-gray" style="font-size:10px">Kosong</span></div>
    </div>
    <div style="border:1px solid var(--border-light);border-radius:10px;overflow:hidden">
      <div style="background:var(--bg-secondary);padding:9px 12px;font-size:13px;font-weight:600">Ruang Serbaguna · Rp 300.000</div>
      <div style="padding:7px 12px;border-bottom:1px solid var(--border-light);display:flex;justify-content:space-between;font-size:12px"><span>13:00-17:00</span><span class="pill pill-teal" style="font-size:10px">Rudi H.</span></div>
      <div style="padding:7px 12px;display:flex;justify-content:space-between;font-size:12px"><span>18:00-22:00</span><span class="pill pill-gray" style="font-size:10px">Kosong</span></div>
    </div>
  </div>
</div>`;

pages['fas-fasilitas'] = () => `
<div class="filter-row"><button class="btn btn-primary" onclick="tambahFasilitas()">+ Tambah Fasilitas</button></div>
<div class="facility-grid">
  ${[
    {icon:'🏊',name:'Kolam Renang',loc:'Lantai G Tower A',jam:'06:00-21:00',status:'Buka',cap:'50 org',tarif:'Gratis',color:'linear-gradient(135deg,#E6F1FB,#B5D4F4)',tc:'#185FA5'},
    {icon:'🏋️',name:'Fitness Center',loc:'Lantai 2 Tower A',jam:'05:00-22:00',status:'Buka',cap:'30 org',tarif:'Gratis',color:'linear-gradient(135deg,#E1F5EE,#A0DFC7)',tc:'#0F6E56'},
    {icon:'🎾',name:'Lapangan Tenis',loc:'Rooftop Tower B',jam:'07:00-20:00',status:'Buka',cap:'8 org',tarif:'Rp 75.000/sesi',color:'linear-gradient(135deg,#FAEEDA,#FAC775)',tc:'#BA7517'},
    {icon:'🎮',name:'Game Room',loc:'Lantai 3 Tower B',jam:'10:00-22:00',status:'Buka',cap:'20 org',tarif:'Gratis',color:'linear-gradient(135deg,#EEEDFE,#CCC8FC)',tc:'#534AB7'},
    {icon:'🏟️',name:'Ruang Serbaguna',loc:'Lantai 1 Tower C',jam:'08:00-22:00',status:'Buka',cap:'200 org',tarif:'Rp 300.000/sesi',color:'linear-gradient(135deg,#EAF3DE,#C0DD97)',tc:'#3B6D11'},
    {icon:'🧘',name:'Yoga Studio',loc:'Lantai 4 Tower A',jam:'06:00-21:00',status:'Maintenance',cap:'15 org',tarif:'Rp 50.000/sesi',color:'linear-gradient(135deg,#FCEBEB,#F7C1C1)',tc:'#A32D2D'},
  ].map(f=>`
  <div class="facility-card" style="border:none;box-shadow:0 2px 12px rgba(0,0,0,0.08)">
    <div class="facility-img" style="background:${f.color};border-radius:var(--radius-lg) var(--radius-lg) 0 0;height:90px;font-size:42px">${f.icon}</div>
    <div class="facility-body">
      <div style="display:flex;justify-content:space-between;align-items:flex-start">
        <div class="facility-name" style="color:${f.tc}">${f.name}</div>
        <div class="${f.status==='Buka'?'facility-status-open':'facility-status-closed'}" style="font-size:10px">● ${f.status}</div>
      </div>
      <div class="facility-meta" style="font-size:11px">${f.loc} · ${f.jam}</div>
      <div class="facility-meta" style="font-size:11px">👥 Kapasitas: ${f.cap}</div>
      <div style="font-size:12px;font-weight:700;color:${f.tarif==='Gratis'?'var(--teal)':'var(--amber)'};margin:5px 0">💰 ${f.tarif}</div>
      <div style="margin-top:8px;display:flex;gap:6px">
        <button class="btn btn-sm" style="flex:1;justify-content:center" onclick="editFasilitas('${f.name}')">✏️ Edit</button>
        <button class="btn btn-sm btn-danger" style="flex:1;justify-content:center" onclick="tutupFasilitas('${f.name}')">🚫 Tutup</button>
      </div>
    </div>
  </div>`).join('')}
</div>`;

pages['fas-tagihan'] = () => `
<div class="stat-grid stat-grid-3" style="margin-bottom:14px">
  <div class="stat-card stat-accent-amber"><div class="stat-label">Belum Bayar</div><div class="stat-value">3</div><div class="stat-sub">Rp 450.000</div></div>
  <div class="stat-card stat-accent-green"><div class="stat-label">Sudah Lunas</div><div class="stat-value">8</div><div class="stat-sub">Rp 1.350.000</div></div>
  <div class="stat-card stat-accent"><div class="stat-label">Total Bulan Ini</div><div class="stat-value">Rp 1.8 Jt</div></div>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">Tagihan Reservasi Fasilitas Berbayar</div></div>
  <table class="table">
    <thead><tr><th>No.</th><th>Penghuni</th><th>Unit</th><th>Fasilitas</th><th>Sesi</th><th>Biaya</th><th>Status</th><th>Aksi</th></tr></thead>
    <tbody id="tagihanFasTableBody">
      <tr><td>TGF-001</td><td>Rudi Hartono</td><td>18C</td><td>Ruang Serbaguna</td><td>21 Apr 13:00-17:00</td><td><strong>Rp 300.000</strong></td><td><span class="pill pill-amber">Belum Bayar</span></td>
        <td><button class="btn btn-success btn-sm" onclick="konfirmasiKeuFas('TGF-001','Rudi Hartono',300000)">Konfirmasi</button></td></tr>
      <tr><td>TGF-002</td><td>Maya Sari</td><td>05B</td><td>Lapangan Tenis</td><td>22 Apr 08:00-10:00</td><td><strong>Rp 75.000</strong></td><td><span class="pill pill-amber">Belum Bayar</span></td>
        <td><button class="btn btn-success btn-sm" onclick="konfirmasiKeuFas('TGF-002','Maya Sari',75000)">Konfirmasi</button></td></tr>
      <tr><td>TGF-003</td><td>Bima Rahardjo</td><td>22C</td><td>Ruang Serbaguna</td><td>18 Apr 18:00-22:00</td><td><strong>Rp 300.000</strong></td><td><span class="pill pill-teal">Lunas</span></td>
        <td><button class="btn btn-sm" onclick="showInvoice('22C','Bima Rahardjo','300.000')">Invoice</button></td></tr>
    </tbody>
  </table>
</div>`;

pages['keu-fasilitas'] = () => {
  const disetujui = reservasiDB.filter(r => r.status === 'disetujui');
  const sudahBayar = disetujui.filter(r => r.statusBayar === 'lunas');
  const belumBayar = disetujui.filter(r => r.statusBayar !== 'lunas');
  const totalPendapatan = sudahBayar.reduce((s,r) => s + r.tarif, 0);
  const totalBelum = belumBayar.reduce((s,r) => s + r.tarif, 0);
  return `
<div class="alert alert-info"><span class="alert-icon">ℹ️</span><div>Pendapatan dari reservasi fasilitas berbayar. Data real-time dari Admin Fasilitas. Konfirmasi setelah penghuni bayar.</div></div>
<div class="stat-grid stat-grid-3" style="margin-bottom:14px">
  <div class="stat-card stat-accent-amber"><div class="stat-label">Belum Dikonfirmasi</div><div class="stat-value">${belumBayar.length}</div><div class="stat-sub">Rp ${totalBelum.toLocaleString('id-ID')}</div></div>
  <div class="stat-card stat-accent-green"><div class="stat-label">Sudah Lunas</div><div class="stat-value">${sudahBayar.length}</div><div class="stat-sub">Rp ${totalPendapatan.toLocaleString('id-ID')}</div></div>
  <div class="stat-card stat-accent"><div class="stat-label">Total Bulan Ini</div><div class="stat-value">Rp ${(totalPendapatan + totalBelum).toLocaleString('id-ID')}</div></div>
</div>
<div class="card">
  <div class="card-header"><div class="card-title">Tagihan Reservasi Fasilitas</div><button class="btn btn-sm" onclick="doExport('Pendapatan Fasilitas.xlsx')">Export</button></div>
  <table class="table">
    <thead><tr><th>ID</th><th>Penghuni</th><th>Unit</th><th>Fasilitas</th><th>Biaya</th><th>Status</th><th>Aksi</th></tr></thead>
    <tbody>
      ${disetujui.map(r => `
      <tr>
        <td style="font-family:monospace;font-size:11px">${r.id}</td>
        <td>${r.penghuni}</td>
        <td style="font-family:monospace">${r.unit}</td>
        <td>${r.fasilitas}</td>
        <td><strong>${r.tarifLabel}</strong></td>
        <td><span class="pill ${r.statusBayar==='lunas'?'pill-teal':'pill-amber'}">${r.statusBayar==='lunas'?'Lunas':'Belum Bayar'}</span></td>
        <td>${r.statusBayar==='lunas'
          ? `<button class="btn btn-sm" onclick="showInvoice('${r.unit}','${r.penghuni}','${r.tarif.toLocaleString('id-ID')}')">Invoice</button>`
          : `<button class="btn btn-success btn-sm" onclick="konfirmasiKeuFas('${r.id}','${r.penghuni}',${r.tarif})">Konfirmasi</button>`}
        </td>
      </tr>`).join('') || '<tr><td colspan="7" style="text-align:center;color:var(--text-tertiary);padding:16px">Belum ada reservasi yang disetujui</td></tr>'}
    </tbody>
  </table>
</div>`;
};

function detailReservasi(id, penghuni, fasilitas, tarif) {
  showModal({
    title:'Detail Reservasi ' + id, icon:'📋', color:'#185FA5',
    fields:[
      {id:'penghuni', label:'Penghuni', value: penghuni||''},
      {id:'fasilitas', label:'Fasilitas', value: fasilitas||''},
      {id:'biaya', label:'Biaya', value: tarif > 0 ? 'Rp '+(tarif||0).toLocaleString('id-ID') : 'Gratis'},
    ],
    submitLabel:'Simpan', submitColor:'btn-primary',
    onSubmit: function() { closeUniModal(); showToast('Data diupdate!', 'success'); }
  });
}

function konfirmasiKeuFas(id, penghuni, nominal) {
  showModal({
    title:'Konfirmasi Pembayaran ' + id, icon:'💰', color:'#0F6E56',
    fields:[
      {id:'penghuni', label:'Penghuni', value: penghuni},
      {id:'nominal', label:'Nominal', value:'Rp ' + nominal.toLocaleString('id-ID')},
      {id:'metode', label:'Metode', type:'select', options:['Transfer Bank BCA','GoPay','OVO','DANA','Tunai']},
    ],
    submitLabel:'Konfirmasi Lunas', submitColor:'btn-success',
    onSubmit: function() {
      // Update statusBayar di reservasiDB
      const rsv = reservasiDB.find(r => r.id === id);
      if (rsv) rsv.statusBayar = 'lunas';
      closeUniModal();
      showToast('Pembayaran ' + id + ' dari ' + penghuni + ' LUNAS! Rp ' + nominal.toLocaleString('id-ID'), 'success', 3000);
      navigateTo('keu-fasilitas');
    }
  });
}

// ─── Init ───

// Show login screen by default (appScreen hidden)

// ─── UNIVERSAL TOAST ───
function showToast(msg, type='success', duration=3000) {
  const old = document.getElementById('toastGlobal');
  if (old) old.remove();
  const icons = {success:'✅', error:'❌', info:'ℹ️', loading:'⏳'};
  const colors = {success:'#0F6E56', error:'#A32D2D', info:'#185FA5', loading:'#1A1A18'};
  const t = document.createElement('div');
  t.id = 'toastGlobal';
  t.style.cssText = `position:fixed;bottom:24px;right:24px;background:${colors[type]};color:#fff;padding:14px 20px;border-radius:12px;font-size:13px;z-index:9999;box-shadow:0 8px 24px rgba(0,0,0,0.25);display:flex;align-items:center;gap:10px;max-width:340px;line-height:1.5`;
  t.innerHTML = `<span style="font-size:18px">${icons[type]}</span><div>${msg}</div>`;
  document.body.appendChild(t);
  if (duration > 0) setTimeout(() => t.remove(), duration);
  return t;
}

// ─── UNIVERSAL MODAL ───