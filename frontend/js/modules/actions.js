function showModal({title, subtitle='', icon='', color='#185FA5', fields=[], onSubmit, submitLabel='Simpan', submitColor='btn-primary'}) {
  const old = document.getElementById('uniModalGlobal');
  if (old) old.remove();
  const fieldsHTML = fields.map(f => {
    if (f.type === 'select') return `<div class="form-row"><div class="form-label">${f.label}</div><select class="form-input" id="uniField_${f.id}">${f.options.map(o=>`<option>${o}</option>`).join('')}</select></div>`;
    if (f.type === 'textarea') return `<div class="form-row"><div class="form-label">${f.label}</div><textarea class="form-input" id="uniField_${f.id}" rows="3" placeholder="${f.placeholder||''}">${f.value||''}</textarea></div>`;
    return `<div class="form-row"><div class="form-label">${f.label}</div><input class="form-input" id="uniField_${f.id}" type="${f.type||'text'}" placeholder="${f.placeholder||''}" value="${f.value||''}"/></div>`;
  }).join('');
  const modal = document.createElement('div');
  modal.id = 'uniModalGlobal';
  modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:99999;display:flex;align-items:center;justify-content:center';
  modal.innerHTML = `
    <div style="background:#fff;border-radius:16px;width:460px;max-height:90vh;overflow-y:auto;box-shadow:0 24px 80px rgba(0,0,0,0.2)">
      <div style="background:${color};padding:18px 24px;color:#fff;border-radius:16px 16px 0 0">
        <div style="font-size:16px;font-weight:700">${icon} ${title}</div>
        ${subtitle ? `<div style="font-size:12px;opacity:.8;margin-top:3px">${subtitle}</div>` : ''}
      </div>
      <div style="padding:20px 24px">
        ${fieldsHTML}
        <div style="display:flex;gap:8px;margin-top:8px">
          <button class="btn ${submitColor}" style="flex:1;justify-content:center;padding:10px" onclick="(${onSubmit.toString()})()">
            ${submitLabel}
          </button>
          <button class="btn" onclick="document.getElementById('uniModalGlobal').remove()" style="padding:10px 16px">Batal</button>
        </div>
      </div>
    </div>`;
  document.body.appendChild(modal);
}

function closeUniModal() { const m = document.getElementById('uniModalGlobal'); if(m) m.remove(); }

// ─── TOMBOL EXPORT ───
function doExport(label) {
  showToast(`📥 Mengunduh <strong>${label}</strong>...`, 'info', 1500);
  setTimeout(() => showToast(`✅ <strong>${label}</strong> berhasil diunduh!`, 'success'), 1600);
}

// ─── ABSEN ───
function inputAbsenManual() {
  showModal({
    title:'Input Absen Manual', subtitle:'Tambah data kehadiran karyawan', icon:'🕐', color:'#185FA5',
    fields:[
      {id:'nama', label:'Nama Karyawan', placeholder:'Nama lengkap karyawan'},
      {id:'divisi', label:'Divisi', type:'select', options:['Keuangan','Pemeliharaan','Keamanan','Kebersihan','Management']},
      {id:'masuk', label:'Jam Masuk', type:'time', value:'08:00'},
      {id:'keluar', label:'Jam Keluar', type:'time', value:'17:00'},
      {id:'status', label:'Status', type:'select', options:['Hadir','Izin','Sakit','Cuti']},
    ],
    submitLabel:'💾 Simpan Absen', submitColor:'btn-primary',
    onSubmit: function() {
      closeUniModal();
      showToast('✅ Data absen berhasil disimpan!', 'success');
    }
  });
}

// ─── PUSAT INFO ───
function buatInfoBaru() {
  showModal({
    title:'Buat Informasi Baru', icon:'📰', color:'#185FA5',
    fields:[
      {id:'judul', label:'Judul', placeholder:'Judul informasi/pengumuman'},
      {id:'kategori', label:'Kategori', type:'select', options:['Pengumuman','Darurat','Info','Promo','Peraturan','Pemeliharaan']},
      {id:'target', label:'Target Penerima', type:'select', options:['Semua Penghuni','Tower A','Tower B','Tower C']},
      {id:'isi', label:'Isi Informasi', type:'textarea', placeholder:'Tulis isi informasi...'},
    ],
    submitLabel:'📢 Publish', submitColor:'btn-primary',
    onSubmit: function() { closeUniModal(); showToast('✅ Informasi berhasil dipublish!', 'success'); }
  });
}

function editInfo(judul) {
  showModal({
    title:'Edit Informasi', icon:'✏️', color:'#378ADD',
    fields:[
      {id:'judul', label:'Judul', value: judul || 'Judul informasi'},
      {id:'status', label:'Status', type:'select', options:['Tayang','Draf','Arsip']},
      {id:'isi', label:'Isi', type:'textarea', placeholder:'Edit isi informasi...'},
    ],
    submitLabel:'💾 Simpan', submitColor:'btn-primary',
    onSubmit: function() { closeUniModal(); showToast('✅ Informasi berhasil diupdate!', 'success'); }
  });
}

function arsipInfo() { showToast('📦 Informasi dipindahkan ke arsip.', 'info'); }

// ─── FASILITAS ───
function tambahFasilitas() {
  showModal({
    title:'Tambah Fasilitas', icon:'🏊', color:'#0F6E56',
    fields:[
      {id:'nama', label:'Nama Fasilitas', placeholder:'Contoh: Kolam Renang'},
      {id:'lokasi', label:'Lokasi', placeholder:'Contoh: Lantai G Tower A'},
      {id:'jam', label:'Jam Operasional', placeholder:'Contoh: 06:00–21:00'},
      {id:'kapasitas', label:'Kapasitas', placeholder:'Contoh: 50 orang'},
      {id:'status', label:'Status', type:'select', options:['Buka','Tutup','Maintenance']},
    ],
    submitLabel:'💾 Tambah', submitColor:'btn-success',
    onSubmit: function() { closeUniModal(); showToast('✅ Fasilitas berhasil ditambahkan!', 'success'); }
  });
}

function editFasilitas(nama) {
  showModal({
    title:'Edit Fasilitas', icon:'✏️', color:'#378ADD',
    fields:[
      {id:'nama', label:'Nama Fasilitas', value: nama || ''},
      {id:'jam', label:'Jam Operasional', placeholder:'Contoh: 06:00–21:00'},
      {id:'kapasitas', label:'Kapasitas', placeholder:'Contoh: 50 orang'},
      {id:'status', label:'Status', type:'select', options:['Buka','Tutup','Maintenance']},
    ],
    submitLabel:'💾 Simpan', submitColor:'btn-primary',
    onSubmit: function() { closeUniModal(); showToast('✅ Fasilitas berhasil diupdate!', 'success'); }
  });
}

function tutupFasilitas(nama) {
  if(confirm(`Tutup fasilitas "${nama}" sementara?`)) showToast(`🚫 Fasilitas ditutup sementara.`, 'info');
}

// ─── TOWER ───
function tambahTower() {
  showModal({
    title:'Tambah Tower/Gedung', icon:'🏢', color:'#185FA5',
    fields:[
      {id:'nama', label:'Nama Tower', placeholder:'Contoh: Tower D'},
      {id:'lantai', label:'Jumlah Lantai', type:'number', placeholder:'Contoh: 20'},
      {id:'unit', label:'Jumlah Unit', type:'number', placeholder:'Contoh: 160'},
      {id:'alamat', label:'Alamat / Keterangan', placeholder:'Keterangan lokasi tower'},
    ],
    submitLabel:'💾 Tambah Tower', submitColor:'btn-primary',
    onSubmit: function() { closeUniModal(); showToast('✅ Tower berhasil ditambahkan!', 'success'); }
  });
}

function detailTower(nama) { showToast(`🏢 Membuka detail ${nama}...`, 'info', 1500); setTimeout(() => navigateTo('sa-unit'), 1000); }
function editTower(nama) {
  showModal({
    title:`Edit ${nama||'Tower'}`, icon:'✏️', color:'#378ADD',
    fields:[
      {id:'nama', label:'Nama Tower', value: nama||''},
      {id:'lantai', label:'Jumlah Lantai', type:'number'},
      {id:'unit', label:'Jumlah Unit', type:'number'},
    ],
    submitLabel:'💾 Simpan', submitColor:'btn-primary',
    onSubmit: function() { closeUniModal(); showToast('✅ Tower berhasil diupdate!', 'success'); }
  });
}

// ─── UNIT ───
function tambahUnit() {
  showModal({
    title:'Tambah Unit Apartemen', icon:'🚪', color:'#185FA5',
    fields:[
      {id:'nounit', label:'No. Unit', placeholder:'Contoh: 25A'},
      {id:'tower', label:'Tower', type:'select', options:['Tower A','Tower B','Tower C']},
      {id:'lantai', label:'Lantai', type:'number', placeholder:'Contoh: 12'},
      {id:'luas', label:'Luas (m²)', type:'number', placeholder:'Contoh: 42'},
      {id:'status', label:'Status', type:'select', options:['Kosong','Dihuni']},
    ],
    submitLabel:'💾 Tambah Unit', submitColor:'btn-primary',
    onSubmit: function() { closeUniModal(); showToast('✅ Unit berhasil ditambahkan!', 'success'); }
  });
}

function detailUnit(unit) {
  showModal({
    title:`Detail Unit ${unit||''}`, icon:'🚪', color:'#185FA5',
    fields:[
      {id:'penghuni', label:'Penghuni', value:'Hendra Gunawan'},
      {id:'luas', label:'Luas', value:'42 m²'},
      {id:'tglmasuk', label:'Tgl Masuk', value:'15 Jan 2023'},
      {id:'status', label:'Status', type:'select', options:['Dihuni','Kosong']},
    ],
    submitLabel:'💾 Simpan', submitColor:'btn-primary',
    onSubmit: function() { closeUniModal(); showToast('✅ Data unit diupdate!', 'success'); }
  });
}

// ─── PENGHUNI ───
function tambahPenghuni() {
  showModal({
    title:'Tambah Penghuni Baru', icon:'👤', color:'#185FA5',
    fields:[
      {id:'nama', label:'Nama Lengkap', placeholder:'Nama penghuni'},
      {id:'unit', label:'No. Unit', placeholder:'Contoh: 12A'},
      {id:'telp', label:'No. Telepon', placeholder:'08xxxxxxxxxx'},
      {id:'email', label:'Email', placeholder:'email@domain.com'},
      {id:'tglmasuk', label:'Tanggal Masuk', type:'date'},
    ],
    submitLabel:'💾 Tambah', submitColor:'btn-primary',
    onSubmit: function() { closeUniModal(); showToast('✅ Penghuni berhasil ditambahkan!', 'success'); }
  });
}

function detailPenghuni(nama) {
  showModal({
    title:`Detail Penghuni`, icon:'👤', color:'#185FA5',
    fields:[
      {id:'nama', label:'Nama', value: nama||'Hendra Gunawan'},
      {id:'unit', label:'Unit', value:'12A'},
      {id:'telp', label:'Telepon', value:'0889-7528-5486'},
      {id:'status', label:'Status', type:'select', options:['Aktif','Non-Aktif']},
    ],
    submitLabel:'💾 Update', submitColor:'btn-primary',
    onSubmit: function() { closeUniModal(); showToast('✅ Data penghuni diupdate!', 'success'); }
  });
}

// ─── ADMIN DIVISI ───
function tambahAdmin() {
  showModal({
    title:'Tambah Admin Divisi', icon:'👥', color:'#185FA5',
    fields:[
      {id:'nama', label:'Nama Lengkap', placeholder:'Nama admin'},
      {id:'divisi', label:'Divisi', type:'select', options:['Keuangan','Pemeliharaan','Keamanan','Kebersihan']},
      {id:'email', label:'Email', placeholder:'nama@simantap.id'},
      {id:'telp', label:'No. Telepon', placeholder:'08xxxxxxxxxx'},
    ],
    submitLabel:'💾 Tambah Admin', submitColor:'btn-primary',
    onSubmit: function() { closeUniModal(); showToast('✅ Admin berhasil ditambahkan!', 'success'); }
  });
}

function editAdmin(nama) {
  showModal({
    title:'Edit Admin', icon:'✏️', color:'#378ADD',
    fields:[
      {id:'nama', label:'Nama', value: nama||''},
      {id:'email', label:'Email', placeholder:'nama@simantap.id'},
      {id:'status', label:'Status', type:'select', options:['Aktif','Non-Aktif']},
    ],
    submitLabel:'💾 Simpan', submitColor:'btn-primary',
    onSubmit: function() { closeUniModal(); showToast('✅ Admin berhasil diupdate!', 'success'); }
  });
}

// ─── VERIFIKASI ───
let verifCount = 3;
function setujuiAkun(idx) {
  const v = verifData[idx];
  if (!v || !confirm('Setujui akun penghuni "' + v.nama + '"?')) return;
  verifData[idx].status = 'disetujui';
  verifCount = Math.max(0, verifCount - 1);
  // Re-render halaman biar langsung keliatan perubahannya
  navigateTo('sa-verif');
  showToast('Akun <strong>' + v.nama + '</strong> berhasil disetujui! Penghuni dapat login sekarang.', 'success', 4000);
}

function tolakAkun(idx) {
  const v = verifData[idx];
  if (!v || !confirm('Tolak akun "' + v.nama + '"? Penghuni akan diberitahu.')) return;
  verifData[idx].status = 'ditolak';
  verifCount = Math.max(0, verifCount - 1);
  navigateTo('sa-verif');
  showToast('Akun <strong>' + v.nama + '</strong> ditolak.', 'error', 3000);
}

// ─── KEUANGAN ───
function inputPengeluaran() {
  showModal({
    title:'Input Pengeluaran', icon:'💸', color:'#A32D2D',
    fields:[
      {id:'tanggal', label:'Tanggal', type:'date'},
      {id:'kategori', label:'Kategori', type:'select', options:['SDM/Gaji','Operasional','Perbaikan','Kebersihan','Lainnya']},
      {id:'keterangan', label:'Keterangan', placeholder:'Deskripsi pengeluaran...'},
      {id:'nominal', label:'Nominal (Rp)', type:'number', placeholder:'Contoh: 5000000'},
      {id:'divisi', label:'Divisi', type:'select', options:['Semua Divisi','Keuangan','Pemeliharaan','Keamanan','Kebersihan']},
    ],
    submitLabel:'💾 Simpan Pengeluaran', submitColor:'btn-danger',
    onSubmit: function() { closeUniModal(); showToast('✅ Pengeluaran berhasil disimpan!', 'success'); }
  });
}

// ─── TIKET / PEMELIHARAAN ───
function assignTeknisi(tiket) {
  showModal({
    title:`Assign Teknisi — ${tiket||'Tiket'}`, icon:'👷', color:'#BA7517',
    fields:[
      {id:'teknisi', label:'Pilih Teknisi', type:'select', options:['Pak Heri','Pak Roni','Pak Agus','Pak Budi']},
      {id:'prioritas', label:'Prioritas', type:'select', options:['🔴 Urgent','🟡 Normal','🟢 Rendah']},
      {id:'estimasi', label:'Estimasi Selesai', placeholder:'Contoh: 1-2 hari'},
      {id:'catatan', label:'Catatan untuk Teknisi', type:'textarea', placeholder:'Instruksi tambahan...'},
    ],
    submitLabel:'✅ Assign', submitColor:'btn-primary',
    onSubmit: function() { closeUniModal(); showToast(`✅ Teknisi berhasil di-assign ke ${tiket||'tiket'}!`, 'success'); }
  });
}

function tandaiSelesai(tiket) {
  if(confirm(`Tandai tiket "${tiket}" sebagai selesai?`)) showToast(`✅ Tiket <strong>${tiket}</strong> ditandai selesai!`, 'success');
}

// ─── KEAMANAN ───
function daftarkanTamu() {
  showModal({
    title:'Daftarkan Tamu Baru', icon:'🪪', color:'#A32D2D',
    fields:[
      {id:'nama', label:'Nama Tamu', placeholder:'Nama lengkap tamu'},
      {id:'tujuan', label:'Tujuan Unit', placeholder:'Contoh: 12A — Hendra G.'},
      {id:'keperluan', label:'Keperluan', type:'select', options:['Tamu pribadi','Pengiriman','Kunjungan keluarga','Teknisi/Servis','Lainnya']},
      {id:'kendaraan', label:'No. Kendaraan (opsional)', placeholder:'Contoh: L 1234 AB'},
    ],
    submitLabel:'✅ Daftarkan & Cetak QR', submitColor:'btn-primary',
    onSubmit: function() { closeUniModal(); showToast('✅ Tamu berhasil didaftarkan! QR Code digenerate.', 'success'); }
  });
}

function scanQR() { showToast('📷 Fitur scan QR menggunakan kamera perangkat.', 'info', 2500); }

function kirimBroadcast() {
  showToast('⏳ Mengirim broadcast...', 'loading', 1500);
  setTimeout(() => showToast('✅ Broadcast berhasil dikirim ke <strong>412 penghuni</strong>!', 'success'), 1600);
}

// ─── KEBERSIHAN ───
function tambahJadwal() {
  showModal({
    title:'Tambah Jadwal Kebersihan', icon:'📅', color:'#0F6E56',
    fields:[
      {id:'tanggal', label:'Tanggal', type:'date'},
      {id:'area', label:'Area', placeholder:'Contoh: Lobby Tower A'},
      {id:'waktu', label:'Waktu', placeholder:'Contoh: 06:00–08:00'},
      {id:'tim', label:'Tim Petugas', type:'select', options:['Tim A','Tim B','Tim C','Tim D']},
    ],
    submitLabel:'💾 Tambah Jadwal', submitColor:'btn-success',
    onSubmit: function() { closeUniModal(); showToast('✅ Jadwal kebersihan ditambahkan!', 'success'); }
  });
}

function detailCleaning(unit) {
  showModal({
    title:`Detail Permintaan — Unit ${unit||''}`, icon:'🧹', color:'#0F6E56',
    fields:[
      {id:'layanan', label:'Jenis Layanan', value:'Deep cleaning'},
      {id:'jadwal', label:'Jadwal', type:'datetime-local'},
      {id:'tim', label:'Tim', type:'select', options:['Tim A','Tim B','Tim C']},
      {id:'catatan', label:'Catatan', type:'textarea', placeholder:'Catatan tambahan...'},
    ],
    submitLabel:'💾 Simpan', submitColor:'btn-success',
    onSubmit: function() { closeUniModal(); showToast('✅ Jadwal cleaning diupdate!', 'success'); }
  });
}

function jadwalkanCleaning(unit) {
  showModal({
    title:`Jadwalkan Cleaning — Unit ${unit||''}`, icon:'🧹', color:'#0F6E56',
    fields:[
      {id:'jadwal', label:'Tanggal & Waktu', type:'datetime-local'},
      {id:'tim', label:'Tim', type:'select', options:['Tim A','Tim B','Tim C']},
      {id:'layanan', label:'Jenis Layanan', placeholder:'Contoh: Deep cleaning'},
    ],
    submitLabel:'📅 Jadwalkan', submitColor:'btn-success',
    onSubmit: function() { closeUniModal(); showToast('✅ Cleaning berhasil dijadwalkan!', 'success'); }
  });
}

// ─── PENGHUNI ───
function reservasiFasilitas(nama) {
  showModal({
    title:`Reservasi — ${nama||'Fasilitas'}`, icon:'📅', color:'#185FA5',
    fields:[
      {id:'tanggal', label:'Tanggal', type:'date'},
      {id:'sesi', label:'Sesi Waktu', type:'select', options:['06:00–08:00','08:00–10:00','10:00–12:00','13:00–15:00','15:00–17:00','17:00–19:00','19:00–21:00']},
      {id:'peserta', label:'Jumlah Peserta', type:'number', placeholder:'Contoh: 4'},
    ],
    submitLabel:'✅ Kirim Reservasi', submitColor:'btn-primary',
    onSubmit: function() {
      const tanggal = document.getElementById('uniField_tanggal')?.value || new Date().toLocaleDateString('id-ID');
      const sesi = document.getElementById('uniField_sesi')?.value || '06:00–08:00';
      const peserta = parseInt(document.getElementById('uniField_peserta')?.value || '1');
      const tarif = tarifFasilitas[nama] || 50000;
      const newId = 'RSV-' + String(reservasiDB.length + 1).padStart(3, '0');
      const tglFormatted = tanggal ? new Date(tanggal).toLocaleDateString('id-ID', {day:'2-digit',month:'short',year:'numeric'}) : '22 Apr 2026';
      reservasiDB.push({
        id: newId,
        penghuni: 'Hendra Gunawan',
        unit: '12A',
        fasilitas: nama,
        tanggal: tglFormatted,
        sesi: sesi,
        peserta: peserta,
        status: 'menunggu',
        tarif: tarif,
        tarifLabel: 'Rp ' + tarif.toLocaleString('id-ID'),
        waktuDibuat: new Date().toLocaleTimeString('id-ID', {hour:'2-digit',minute:'2-digit'}) + ' hari ini',
      });
      closeUniModal();
      showToast(`✅ Reservasi <strong>${nama}</strong> berhasil dikirim! Menunggu konfirmasi Admin Fasilitas. Estimasi konfirmasi: 1-2 jam.`, 'success', 5000);
      // Update badge fasilitas jika penghuni navigasi
      const pghRole = roles['penghuni'];
      pghRole.nav[0].items.find(i=>i.id==='pgh-beranda').badge = String((parseInt(pghRole.nav[0].items.find(i=>i.id==='pgh-beranda').badge||'0')+1));
    }
  });
}

function kirimLaporan() {
  showToast('⏳ Mengirim laporan...', 'loading', 1500);
  setTimeout(() => showToast('✅ Laporan berhasil dikirim! Nomor tiket: <strong>TK-0089</strong>', 'success'), 1600);
}

function editProfil() {
  showModal({
    title:'Edit Profil', icon:'✏️', color:'#185FA5',
    fields:[
      {id:'nama', label:'Nama Lengkap', value:'Hendra Gunawan'},
      {id:'telp', label:'No. Telepon', value:'0889-7528-5486'},
      {id:'email', label:'Email', value:'hendra.g@email.com'},
      {id:'darurat', label:'Kontak Darurat', value:'Dewi Gunawan · 082345678901'},
    ],
    submitLabel:'💾 Simpan Profil', submitColor:'btn-primary',
    onSubmit: function() { closeUniModal(); showToast('✅ Profil berhasil diupdate!', 'success'); }
  });
}

function detailAbsen(nama) {
  showModal({
    title:`Detail Absen — ${nama||'Karyawan'}`, icon:'🕐', color:'#185FA5',
    fields:[
      {id:'nama', label:'Nama', value: nama||''},
      {id:'masuk', label:'Jam Masuk', type:'time', value:'08:00'},
      {id:'keluar', label:'Jam Keluar', type:'time', value:'17:00'},
      {id:'status', label:'Status', type:'select', options:['Hadir','Izin','Sakit','Cuti']},
      {id:'ket', label:'Keterangan', type:'textarea', placeholder:'Keterangan tambahan...'},
    ],
    submitLabel:'💾 Update', submitColor:'btn-primary',
    onSubmit: function() { closeUniModal(); showToast('✅ Data absen diupdate!', 'success'); }
  });
}