// ─── Date ───
const days = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const months = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const now = new Date();
document.getElementById('topDateEl').textContent = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;

// ─── Credentials per role ───
const loginAccounts = {
  superadmin:  { username: 'budi.santoso',   password: 'superadmin123', nama: 'Budi Santoso',   hint: 'Budi Santoso — General Manager' },
  keuangan:    { username: 'rina.kurnia',     password: 'keuangan123',   nama: 'Rina Kurnia',    hint: 'Rina Kurnia — Admin Keuangan' },
  pemeliharaan:{ username: 'doni.prasetya',   password: 'pemeliharaan123', nama: 'Doni Prasetya', hint: 'Doni Prasetya — Admin Pemeliharaan' },
  keamanan:    { username: 'agus.wibowo',     password: 'keamanan123',   nama: 'Agus Wibowo',    hint: 'Agus Wibowo — Admin Keamanan' },
  kebersihan:  { username: 'siti.rahayu',     password: 'kebersihan123', nama: 'Siti Rahayu',    hint: 'Siti Rahayu — Admin Kebersihan' },
  fasilitas:   { username: 'reza.pratama',    password: 'fasilitas123',  nama: 'Reza Pratama',   hint: 'Reza Pratama — Admin Fasilitas' },
  penghuni:    { username: 'hendra.gunawan',  password: 'penghuni123',   nama: 'Hendra Gunawan', hint: 'Hendra Gunawan — Penghuni Unit 12A' },
};

function quickLogin(u, p) {
  document.getElementById('loginEmail').value = u;
  document.getElementById('loginPass').value = p;
  document.getElementById('loginError').style.display = 'none';
}

function togglePass() {
  const inp = document.getElementById('loginPass');
  const eye = document.getElementById('eyeIcon');
  if (inp.type === 'password') { inp.type = 'text'; eye.textContent = '🙈'; }
  else { inp.type = 'password'; eye.textContent = '👁'; }
}

// ─── Login / Logout ───
// ── State absensi ──
let absenState = { checkedIn: false, checkInTime: null, checkedOut: false, checkOutTime: null };
let currentUserInfo = {};

function doLogin() {
  const inputUser = document.getElementById('loginEmail').value.trim();
  const inputPass = document.getElementById('loginPass').value.trim();
  const errEl = document.getElementById('loginError');
  errEl.style.display = 'none';

  // Find matching account
  let matchedRole = null;
  for (const [role, acc] of Object.entries(loginAccounts)) {
    if (inputUser === acc.username && inputPass === acc.password) {
      matchedRole = role;
      break;
    }
  }
  if (!matchedRole) {
    errEl.style.display = 'block';
    return;
  }
  const role = matchedRole;
  const acc = loginAccounts[role];

  // Simpan info user
  currentUserInfo = { role, acc };
  absenState = { checkedIn: false, checkInTime: null, checkedOut: false, checkOutTime: null };

  // Untuk penghuni, langsung ke app (tidak perlu absen)
  if (role === 'penghuni') {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('appScreen').style.display = 'block';
    document.getElementById('waFloatBtn').style.display = 'flex';
    switchRole(role);
    return;
  }

  // Cek apakah sudah absen hari ini
  const todayKey = role + '_' + new Date().toDateString();
  const savedAbsen = localStorage.getItem('absen_' + todayKey);
  if (savedAbsen) {
    absenState = JSON.parse(savedAbsen);
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('appScreen').style.display = 'block';
    if(document.getElementById('waFloatBtn')) document.getElementById('waFloatBtn').style.display = 'flex';
    switchRole(role);
    showToast('Selamat datang kembali, <strong>' + acc.nama + '</strong>! Sudah check-in pukul ' + absenState.checkInTime, 'success', 3000);
    return;
  }
  // Untuk karyawan/admin → tampilkan layar absensi dulu
  const roleLabels = {
    superadmin: 'General Manager', keuangan: 'Divisi Keuangan',
    pemeliharaan: 'Divisi Pemeliharaan', keamanan: 'Divisi Keamanan', kebersihan: 'Divisi Kebersihan'
  };
  document.getElementById('absenNama').textContent = acc.nama || acc.username;
  document.getElementById('absenDivisi').textContent = roleLabels[role] || role;
  document.getElementById('dispJamMasuk').textContent = '--:--';
  document.getElementById('dispJamKeluar').textContent = '--:--';
  document.getElementById('absenMsg').textContent = '';
  document.getElementById('btnCheckIn').disabled = false;
  document.getElementById('btnCheckOut').disabled = true;
  document.getElementById('btnCheckOut').style.opacity = '0.4';
  document.getElementById('btnMasukApp').style.display = 'none';
  document.getElementById('btnLewati').style.display = 'block';

  // Tanggal hari ini
  const now = new Date();
  const hari = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
  const bulan = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Ags','Sep','Okt','Nov','Des'];
  document.getElementById('absenTanggal').textContent =
    `${hari[now.getDay()]}, ${now.getDate()} ${bulan[now.getMonth()]} ${now.getFullYear()}`;

  document.getElementById('loginScreen').style.display = 'none';
  document.getElementById('absenScreen').style.display = 'flex';
  startJamRealtime();
}

let jamInterval = null;
function startJamRealtime() {
  function update() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2,'0');
    const mm = String(now.getMinutes()).padStart(2,'0');
    const ss = String(now.getSeconds()).padStart(2,'0');
    document.getElementById('jamSekarang').textContent = hh + ':' + mm + ':' + ss;
    const hari = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
    const bulan = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
    document.getElementById('hariSekarang').textContent =
      hari[now.getDay()] + ', ' + now.getDate() + ' ' + bulan[now.getMonth()] + ' ' + now.getFullYear();
  }
  update();
  if (jamInterval) clearInterval(jamInterval);
  jamInterval = setInterval(update, 1000);
}

function doCheckIn() {
  if (absenState.checkedIn) return;
  const now = new Date();
  const hh = String(now.getHours()).padStart(2,'0');
  const mm = String(now.getMinutes()).padStart(2,'0');
  absenState.checkedIn = true;
  absenState.checkInTime = hh + ':' + mm;
  document.getElementById('dispJamMasuk').textContent = hh + ':' + mm;
  document.getElementById('absenMsg').textContent = '✅ Check-in berhasil! Selamat bekerja 🎉';
  document.getElementById('absenMsg').style.color = '#3B6D11';
  document.getElementById('btnCheckIn').disabled = true;
  document.getElementById('btnCheckIn').style.opacity = '0.4';
  document.getElementById('btnCheckOut').disabled = false;
  document.getElementById('btnCheckOut').style.opacity = '1';
  document.getElementById('btnMasukApp').style.display = 'block';
  document.getElementById('btnLewati').style.display = 'none';
  // Simpan ke session agar tidak absen ulang
  const todayKey2 = currentUserInfo.role + '_' + new Date().toDateString();
  localStorage.setItem('absen_' + currentUserInfo.role + '_' + new Date().toDateString(), JSON.stringify(absenState));
}

function doCheckOut() {
  if (!absenState.checkedIn || absenState.checkedOut) return;
  const now = new Date();
  const hh = String(now.getHours()).padStart(2,'0');
  const mm = String(now.getMinutes()).padStart(2,'0');
  absenState.checkedOut = true;
  absenState.checkOutTime = hh + ':' + mm;
  document.getElementById('dispJamKeluar').textContent = hh + ':' + mm;
  document.getElementById('absenMsg').textContent = '👋 Check-out berhasil! Terima kasih atas kerja kerasnya.';
  document.getElementById('absenMsg').style.color = '#0F6E56';
  document.getElementById('btnCheckOut').disabled = true;
  document.getElementById('btnCheckOut').style.opacity = '0.4';
}

function masukAplikasi() {
  if (jamInterval) clearInterval(jamInterval);
  document.getElementById('absenScreen').style.display = 'none';
  document.getElementById('appScreen').style.display = 'block';
  document.getElementById('waFloatBtn').style.display = 'flex';
  switchRole(currentUserInfo.role);
}

function doLogout() {
  if (jamInterval) clearInterval(jamInterval);
  document.getElementById('appScreen').style.display = 'none';
  document.getElementById('absenScreen').style.display = 'none';
  document.getElementById('loginScreen').style.display = 'flex';
  document.getElementById('waFloatBtn').style.display = 'none';
}