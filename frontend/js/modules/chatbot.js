// ─── API Key Setup ───
// Set your Anthropic API key here, atau bisa di-set via console: window.ANTHROPIC_API_KEY = 'sk-ant-...'
window.ANTHROPIC_API_KEY = window.ANTHROPIC_API_KEY || '';

// ─── AI Chatbot State ───
let waBotHistory = [];
const WA_SYSTEM = `Kamu adalah SiManTap AI, asisten virtual cerdas untuk apartemen Grand Surabaya yang dikelola sistem SiManTap. Bantu penghuni dan staf dengan ramah, informatif, dan profesional dalam Bahasa Indonesia.

Info Apartemen Grand Surabaya:
- 3 Tower: Tower A (30 lantai, 120 unit), Tower B (25 lantai, 100 unit), Tower C (20 lantai, 80 unit)
- Total: 300 unit hunian

Fasilitas & Tarif:
- Kolam Renang: Rp 75.000/sesi (jam 06:00-21:00)
- Fitness Center: Rp 50.000/sesi (jam 05:00-22:00)
- Lapangan Tenis: Rp 100.000/sesi (jam 07:00-20:00)
- Game Room: Rp 30.000/sesi (jam 10:00-22:00)
- Aula Serbaguna: Rp 500.000/4 jam (booking min. H-3)
- Parkir Motor: Rp 50.000/bulan, Mobil: Rp 150.000/bulan

Tagihan & Pembayaran:
- IPL (Iuran Pengelolaan Lingkungan): Rp 1.500/m² per bulan
- Pembayaran via: BCA, GoPay, OVO, DANA, atau transfer bank
- Batas bayar: tanggal 10 setiap bulan, denda 2% per bulan jika terlambat
- Cek tagihan di menu E-Billing aplikasi

Laporan Kerusakan:
- Lapor via menu "Laporan Kerusakan" di aplikasi
- Response time: 2-4 jam (darurat), 1-3 hari kerja (umum)
- Tim teknisi bertugas: Senin-Sabtu 08:00-17:00

Peraturan Umum:
- Jam tenang: 22:00-07:00 (tidak boleh berisik)
- Hewan peliharaan: diizinkan dengan izin pengelola (maks 2 ekor)
- Tamu menginap: lapor ke resepsionis maks H-1
- Renovasi unit: ijin tertulis pengelola, jam kerja 08:00-17:00

Kontak CS: WhatsApp 085755112289 (jam 08:00-20:00)

Berikan jawaban yang singkat, jelas, dan membantu. Jika pertanyaan di luar konteks apartemen, tetap bantu semampu kamu. Selalu tawarkan untuk lanjut ke WhatsApp CS jika butuh bantuan lebih lanjut.`;

function openWAFloat() {
  const panel = document.getElementById('waChatPanel');
  const isVisible = panel.style.display !== 'none';
  panel.style.display = isVisible ? 'none' : 'flex';
  if (!isVisible) panel.style.flexDirection = 'column';
}

function closeChatbot() {
  document.getElementById('waChatPanel').style.display = 'none';
}

function nowTime() {
  const now = new Date();
  return String(now.getHours()).padStart(2,'0') + ':' + String(now.getMinutes()).padStart(2,'0');
}

function waBotAddMsg(text, isOut) {
  const wrap = document.getElementById('waBotMessages');
  const div = document.createElement('div');
  div.className = isOut ? 'wabot-msg-out' : 'wabot-msg-in';
  div.innerHTML = `<div class="${isOut?'wabot-bubble-out':'wabot-bubble-in'}">${text}</div><div class="wabot-time">${isOut?'Anda':'AI'} · ${nowTime()}</div>`;
  wrap.appendChild(div);
  wrap.scrollTop = wrap.scrollHeight;
  return div;
}

function waBotShowTyping() {
  const wrap = document.getElementById('waBotMessages');
  const div = document.createElement('div');
  div.className = 'wabot-msg-in';
  div.id = 'waBotTyping';
  div.innerHTML = `<div class="wabot-typing"><span></span><span></span><span></span></div>`;
  wrap.appendChild(div);
  wrap.scrollTop = wrap.scrollHeight;
}

function waBotRemoveTyping() {
  document.getElementById('waBotTyping')?.remove();
}

function waBotQuick(text) {
  document.getElementById('waBotQuickReply')?.remove();
  sendToAI(text);
}

function waBotSend() {
  const input = document.getElementById('waBotInput');
  const msg = input.value.trim();
  if (!msg) return;
  input.value = '';
  document.getElementById('waBotQuickReply')?.remove();
  sendToAI(msg);
}

async function sendToAI(userMsg) {
  waBotAddMsg(userMsg, true);
  waBotHistory.push({ role: 'user', content: userMsg });

  // Disable input while waiting
  const input = document.getElementById('waBotInput');
  const btn = document.getElementById('waBotSendBtn');
  input.disabled = true; btn.disabled = true; btn.style.opacity = '0.5';

  waBotShowTyping();

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': window.ANTHROPIC_API_KEY || '',
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: WA_SYSTEM,
        messages: waBotHistory
      })
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error?.message || `HTTP ${res.status}`);
    }
    const data = await res.json();
    const reply = data.content?.[0]?.text || 'Maaf, ada gangguan. Silakan coba lagi atau hubungi CS kami via WhatsApp.';

    waBotRemoveTyping();
    waBotHistory.push({ role: 'assistant', content: reply });

    // Format teks (bold, newline)
    const formatted = reply.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
    waBotAddMsg(formatted, false);

    // Tambah tombol WA yang jelas setelah setiap jawaban AI
    const wrap = document.getElementById('waBotMessages');
    const waBtn = document.createElement('div');
    waBtn.className = 'wabot-msg-in';
    waBtn.innerHTML = `<button onclick="openWA()" style="background:linear-gradient(135deg,#25D366,#128C7E);border:none;color:#fff;border-radius:14px;padding:10px 16px;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;display:flex;align-items:center;gap:8px;box-shadow:0 2px 8px rgba(37,211,102,0.4);transition:transform 0.15s" onmouseover="this.style.transform='scale(1.03)'" onmouseout="this.style.transform='scale(1)'"><span style="font-size:16px">💬</span> Lanjut Chat ke WhatsApp CS → 085755112289</button>`;
    wrap.appendChild(waBtn);
    wrap.scrollTop = wrap.scrollHeight;
  } catch(e) {
    waBotRemoveTyping();
    const isKeyMissing = !window.ANTHROPIC_API_KEY;
    const errMsg = isKeyMissing
      ? '⚠️ API key belum diset. Hubungi admin untuk mengaktifkan AI, atau <b>chat langsung ke WhatsApp CS</b>.'
      : 'Maaf, koneksi ke AI terputus. Silakan coba lagi atau <b>hubungi CS kami via WhatsApp</b>.';
    waBotAddMsg(errMsg, false);
  }

  input.disabled = false; btn.disabled = false; btn.style.opacity = '1';
  input.focus();
}

function openWA() {
  const msg = encodeURIComponent('Halo Admin SiManTap, saya ingin bertanya...');
  window.open(`https://wa.me/6285755112289?text=${msg}`, '_blank');
}