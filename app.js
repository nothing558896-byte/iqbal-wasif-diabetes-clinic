// Iqbal Wasif Diabetes Clinic — frontend (no secrets here)
const $ = s => document.querySelector(s);
const CLINIC = { jampur: { name: 'Jampur', total: 60 }, dgkhan: { name: 'DG Khan', total: 50 } };
const WA_NUM = '923333162692';
const I18N = {
  mix: { title: 'Iqbal Wasif Diabetes Clinic', book: 'Book Online Token', name: 'Patient Name', phone: 'Phone Number', getToken: 'Token Lein' },
  en: { title: 'Iqbal Wasif Diabetes Clinic', book: 'Book Online Token', name: 'Patient Name', phone: 'Phone Number', getToken: 'Get Token' },
  ur: { title: 'اقبال واصف ذیابیطس کلینک', book: 'آن لائن ٹوکن بک کریں', name: 'مریض کا نام', phone: 'فون نمبر', getToken: 'ٹوکن لیں' },
};
let lang = localStorage.getItem('site-lang') || 'mix';
let clinic = 'jampur';
let adminToken = localStorage.getItem('admin_token') || '';
let lastBooking = null;

function applyLang() {
  const t = I18N[lang] || I18N.mix;
  document.querySelectorAll('[data-i]').forEach(el => { if (t[el.dataset.i]) el.textContent = t[el.dataset.i]; });
  document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
  document.documentElement.lang = lang === 'ur' ? 'ur' : 'en';
}
function todayStr() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
function dateFromBoxes(d, m, y) {
  const dd = +d, mm = +m, yy = +y;
  if (!dd || !mm || !yy || yy < 2000 || yy > 2100 || mm < 1 || mm > 12 || dd < 1 || dd > 31) return null;
  const dt = new Date(yy, mm - 1, dd);
  if (dt.getFullYear() !== yy || dt.getMonth() !== mm - 1 || dt.getDate() !== dd) return null;
  return `${yy}-${String(mm).padStart(2, '0')}-${String(dd).padStart(2, '0')}`;
}
function fillDateBoxes(prefix, dateStr) {
  const [y, m, d] = dateStr.split('-');
  $(prefix + 'Day').value = d; $(prefix + 'Month').value = m; $(prefix + 'Year').value = y;
}
function dayName(dateStr) { return new Date(dateStr + 'T12:00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); }
function greeting(b) {
  const loc = b.clinic === 'jampur' ? 'جام پور' : 'ڈی جی خان';
  return `السلام علیکم! ڈاکٹر واصف اقبال شوگر کلینک (${loc}) میں آپ کی اپوائنٹمنٹ کنفرم ہو گئی ہے۔\nدن: ${dayName(b.date)}\nٹوکن نمبر: ${b.token_no}\nوقت: ${b.time_text}\nبراہ کرم اپنی پرانی رپورٹس اور دوائیاں ساتھ لائیں۔ اگر کوئی تبدیلی ہو تو کلینک کو مطلع کریں۔ شکریہ!\nعبد الوھاب، Communication Manager، Dr Wasif Sugar Clinic\n03333162692 / 03356091111`;
}
function waLink(phone, text) { return `https://wa.me/${phone.replace(/^0/, '92')}?text=${encodeURIComponent(text)}`; }
function smsLink(phone, text) { const sep = /iPhone|iPad/.test(navigator.userAgent) ? '&body=' : '?body='; return `sms:${phone}${sep}${encodeURIComponent(text)}`; }

// splash + falling flowers
(function () {
  const box = $('#flowers');
  for (let i = 0; i < 20; i++) {
    const f = document.createElement('span'); f.className = 'flower'; f.textContent = ['🌸', '🌺', '🌼'][i % 3];
    f.style.left = (Math.random() * 100) + '%'; f.style.animationDuration = (5 + Math.random() * 5) + 's';
    f.style.animationDelay = (Math.random() * 4) + 's'; f.style.fontSize = (18 + Math.random() * 20) + 'px';
    box.appendChild(f);
  }
  setTimeout(() => $('#splash').remove(), 3700);
  $('#splash').addEventListener('click', () => $('#splash').remove());
})();

async function loadNext() {
  const date = todayStr();
  const r = await fetch(`/api/next-token?clinic=${clinic}&date=${date}`).then(r => r.json());
  if (r.sunday) { $('#nextNum').textContent = '—'; $('#nextInfo').textContent = 'Sunday — clinic closed'; return; }
  $('#nextNum').textContent = r.token ?? '—';
  $('#nextInfo').textContent = r.token ? `${CLINIC[clinic].name} · ${r.time} · Total ${r.total}/day` : 'Tokens full for today';
}
$('#clinicJampur').onclick = () => { clinic = 'jampur'; loadNext(); };
$('#clinicDg').onclick = () => { clinic = 'dgkhan'; loadNext(); };

$('#bookForm').addEventListener('submit', async e => {
  e.preventDefault();
  const date = dateFromBoxes($('#dDay').value, $('#dMonth').value, $('#dYear').value);
  if (!date) { $('#dateErr').textContent = 'Ghalat date — Day / Month / Year sahi likhein (jaise 04 / 12 / 2026)'; return; }
  if (new Date(date + 'T12:00:00').getDay() === 0) { $('#dateErr').textContent = 'Sunday — clinic band hai'; return; }
  const r = await fetch('/api/book', { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: $('#pName').value, phone: $('#pPhone').value, clinic, date }) }).then(r => r.json());
  if (r.error) { $('#dateErr').textContent = r.error; return; }
  lastBooking = r.booking;
  $('#slip').classList.remove('hidden');
  $('#slipName').textContent = r.booking.patient_name;
  $('#slipPhone').textContent = r.booking.phone;
  $('#slipToken').textContent = 'Token ' + r.booking.token_no;
  $('#slipMeta').textContent = `${CLINIC[r.booking.clinic].name} · ${r.booking.date} · ${r.booking.time_text}`;
  $('#slipStatus').textContent = 'Booked';
  $('#waConfirm').onclick = () => window.open(waLink(WA_NUM, `Token booking: ${r.booking.patient_name}, ${r.booking.phone}, Token ${r.booking.token_no}, ${CLINIC[r.booking.clinic].name}, ${r.booking.date}, ${r.booking.time_text}`), '_blank');
  loadNext();
});
$('#liveBtn').onclick = () => { if (!lastBooking) return; $('#liveNum').textContent = lastBooking.token_no; $('#liveMeta').textContent = `${CLINIC[lastBooking.clinic].name} · ${lastBooking.time_text}`; $('#live').style.display = 'flex'; };
$('#liveClose').onclick = () => $('#live').style.display = 'none';

$('#checkBtn').onclick = async () => {
  const r = await fetch('/api/my-token', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone: $('#checkPhone').value }) }).then(r => r.json());
  const out = $('#checkOut');
  if (!r.bookings?.length) { out.textContent = 'Is number par koi token nahi mila.'; return; }
  out.innerHTML = r.bookings.map(b => `<div class="card" style="margin:8px 0"><b>Token ${b.token_no}</b> — ${CLINIC[b.clinic].name} · ${b.date} · ${b.time_text} <span class="pill ${b.status}">${b.status === 'booked' ? 'Booked' : b.status === 'pending' ? 'Pending' : 'Complete'}</span></div>`).join('');
};

// Report checker
$('#rcBtn').onclick = () => {
  const t = $('#rcType').value, v = parseFloat($('#rcVal').value);
  if (isNaN(v)) { $('#rcOut').textContent = 'Value likhein.'; return; }
  let msg = '';
  if (t === 'hba1c') msg = v < 5.7 ? 'Normal (below 5.7%)' : v <= 6.4 ? 'Pre-Diabetes (5.7–6.4%)' : 'Diabetes range (6.5% or above)';
  else if (t === 'fasting') msg = v < 100 ? 'Normal (below 100)' : v <= 125 ? 'Pre-Diabetes (100–125)' : 'Diabetes range (126 or above)';
  else if (t === 'after2h') msg = v < 140 ? 'Normal (below 140)' : v <= 199 ? 'Pre-Diabetes (140–199)' : 'Diabetes range (200 or above)';
  else msg = v >= 200 ? 'Diabetes range (200 or above)' : 'Below Diabetes range — doctor se confirm karein';
  $('#rcOut').innerHTML = `<b>${msg}</b><br><span class="muted">Ye sirf guide hai — final faisla doctor karega.</span>`;
};

// Menu / language
$('#menuBtn').onclick = () => $('#menu').classList.toggle('hidden');
document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { lang = b.dataset.lang; localStorage.setItem('site-lang', lang); applyLang(); $('#menu').classList.add('hidden'); });
$('#mDoctor').onclick = () => { $('#doctorSec').scrollIntoView({ behavior: 'smooth' }); $('#menu').classList.add('hidden'); };
$('#mGuide').onclick = () => { $('#guideSec').scrollIntoView({ behavior: 'smooth' }); $('#menu').classList.add('hidden'); };
$('#mAdmin').onclick = () => { $('#menu').classList.add('hidden'); openLogin(); };

// ---- Admin ----
function openLogin() {
  $('#loginModal').classList.remove('hidden');
  const saved = localStorage.getItem('admin_email');
  if (saved) { $('#lgEmail').value = saved; $('#lgRemember').checked = true; }
}
$('#loginClose').onclick = () => $('#loginModal').classList.add('hidden');
$('#forgotBtn').onclick = () => $('#forgotBox').classList.toggle('hidden');
$('#loginForm').addEventListener('submit', async e => {
  e.preventDefault();
  const remember = $('#lgRemember').checked;
  const r = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: $('#lgEmail').value, password: $('#lgPass').value, remember }) }).then(r => r.json());
  if (r.error) { $('#loginErr').textContent = r.error; return; }
  adminToken = r.token; localStorage.setItem('admin_token', adminToken);
  if (remember) localStorage.setItem('admin_email', $('#lgEmail').value); else localStorage.removeItem('admin_email');
  $('#loginModal').classList.add('hidden'); $('#adminSec').classList.remove('hidden'); loadAdmin();
});
$('#sendOtp').onclick = async () => {
  const r = await fetch('/api/admin/forgot', { method: 'POST' }).then(r => r.json());
  alert(r.error || 'OTP sent to drwasifdiabetes@gmail.com — check Inbox / Spam. Valid 10 minutes.');
};
$('#resetBtn').onclick = async () => {
  const r = await fetch('/api/admin/reset-password', { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ otp: $('#otpCode').value, newPassword: $('#newPass').value }) }).then(r => r.json());
  if (r.error) { $('#loginErr').textContent = r.error; return; }
  adminToken = r.token; localStorage.setItem('admin_token', adminToken);
  $('#loginModal').classList.add('hidden'); $('#adminSec').classList.remove('hidden'); loadAdmin();
};
$('#logoutBtn').onclick = () => { adminToken = ''; localStorage.removeItem('admin_token'); $('#adminSec').classList.add('hidden'); };
async function api(path, body) { return fetch(path, { method: body ? 'POST' : 'GET', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + adminToken }, body: body ? JSON.stringify(body) : undefined }).then(r => r.json()); }
function adminDate() { return dateFromBoxes($('#aDay').value, $('#aMonth').value, $('#aYear').value) || todayStr(); }

async function loadAdmin() {
  const date = adminDate();
  const data = await api(`/api/admin/register?date=${date}`);
  if (data.error) { alert(data.error); return; }
  $('#nextCards').innerHTML = ['jampur', 'dgkhan'].map(c => `<div class="card"><b>${CLINIC[c].name}</b> — Next token: <b>${data.next[c].token ?? '—'}</b> ${data.next[c].time || ''}</div>`).join('');
  const total = data.bookings.length, attended = data.bookings.filter(b => b.status === 'complete').length;
  $('#counts').innerHTML = `Total: <b>${total}</b> · Booked: <b>${data.bookings.filter(b => b.status === 'booked').length}</b> · Attended: <b>${attended}</b>`;
  const clinic = $('#aClinic').value;
  const rows = data.bookings.filter(b => b.clinic === clinic);
  const blocked = new Set(data.blocked.filter(b => b.clinic === clinic).map(b => b.token_no));
  const totalN = parseInt(data.totals['total_' + clinic] || CLINIC[clinic].total, 10);
  let html = '<table><tr><th>Token</th><th>Patient</th><th>Time</th><th>Status</th><th></th></tr>';
  for (let n = 1; n <= totalN; n++) {
    const b = rows.find(x => x.token_no === n);
    if (b) {
      const next = b.status === 'booked' ? 'pending' : b.status === 'pending' ? 'complete' : 'booked';
      html += `<tr class="st-${b.status}"><td><b>${n}</b></td><td>${b.patient_name}<br><span class="muted">${b.phone}</span></td><td>${b.time_text}<br><button class="btn small ghost" data-time="${b.id}">Time Change</button></td><td><button class="pill ${b.status}" data-status="${b.id}" data-next="${next}">${b.status === 'booked' ? 'Not Arrived' : b.status === 'pending' ? 'Pending' : 'Complete'}</button></td><td><button class="btn small" data-wa="${b.id}">WhatsApp</button> <a class="btn small sms" data-sms="${b.id}">SMS</a>${b.status === 'booked' ? ` <button class="btn small ghost" data-nahi="${b.id}">Nahi Aaye</button>` : ''}${b.status === 'complete' ? ` <button class="btn small" data-shukriya="${b.id}">Shukriya</button>` : ''}</td></tr>`;
    } else {
      html += `<tr><td><b>${n}</b></td><td class="muted">— empty —</td><td></td><td><button class="switch ${blocked.has(n) ? 'off' : ''}" data-block="${n}">${blocked.has(n) ? 'Band' : 'On'}</button></td><td></td></tr>`;
    }
  }
  html += '</table>';
  $('#register').innerHTML = html;
  $('#register').querySelectorAll('[data-status]').forEach(btn => btn.onclick = async () => {
    const id = +btn.dataset.status;
    await api('/api/admin/status', { id, status: btn.dataset.next }); loadAdmin();
  });
  $('#register').querySelectorAll('[data-block]').forEach(btn => btn.onclick = async () => {
    await api('/api/admin/block', { clinic, date, token: +btn.dataset.block, blocked: !btn.classList.contains('off') }); loadAdmin();
  });
  $('#register').querySelectorAll('[data-wa]').forEach(btn => btn.onclick = () => { const b = rows.find(x => x.id === +btn.dataset.wa); window.open(waLink(b.phone, greeting(b)), '_blank'); });
  $('#register').querySelectorAll('[data-sms]').forEach(a => { const b = rows.find(x => x.id === +a.dataset.sms); a.href = smsLink(b.phone, greeting(b)); });
  $('#register').querySelectorAll('[data-nahi]').forEach(btn => btn.onclick = () => {
    const b = rows.find(x => x.id === +btn.dataset.nahi);
    const msg = `السلام علیکم! آپ کلینک نہیں آ سکے — کیا وجہ ہوئی؟ براہ کرم بتائیں، ہم آپ کی نئی اپوائنٹمنٹ لگا دیں گے۔ شکریہ! عبد الوھاب، Dr Wasif Sugar Clinic، 03333162692`;
    window.open(waLink(b.phone, msg), '_blank');
  });
  $('#register').querySelectorAll('[data-shukriya]').forEach(btn => btn.onclick = () => {
    const b = rows.find(x => x.id === +btn.dataset.shukriya);
    const msg = `شکریہ! ڈاکٹر واصف اقبال شوگر کلینک تشریف لانے کا بہت شکریہ۔ آپ کی صحت کے لیے دعاگو ہیں۔ عبد الوھاب، Dr Wasif Sugar Clinic، 03333162692`;
    window.open(waLink(b.phone, msg), '_blank');
  });
  $('#register').querySelectorAll('[data-time]').forEach(btn => btn.onclick = async () => {
    const b = rows.find(x => x.id === +btn.dataset.time);
    const t = prompt('New time for token ' + b.token_no + ' (blank = reset to chart time):', b.time_text);
    if (t === null) return;
    await api('/api/admin/time', { clinic: b.clinic, date, token: b.token_no, time: t, reset: !t }); loadAdmin();
  });
  // Time table
  const tb = await api('/api/time-blocks');
  $('#timeTable').innerHTML = ['jampur', 'dgkhan'].map(c => `<h4>${CLINIC[c].name}</h4>` + tb.blocks.filter(b => b.clinic === c).map((b, i) => `<div class="row"><input data-tt="${c}-${i}-from" type="number" value="${b.from_token}"><input data-tt="${c}-${i}-to" type="number" value="${b.to_token}"><input data-tt="${c}-${i}-time" value="${b.time_text}"></div>`).join('')).join('');
  $('#timeTable').dataset.blocks = JSON.stringify(tb.blocks);
}
$('#aClinic').onchange = loadAdmin;
$('#wSave').onclick = async () => {
  const date = adminDate();
  const r = await api('/api/admin/add', { name: $('#wName').value, phone: $('#wPhone').value, clinic: $('#aClinic').value, date, token: $('#wToken').value || undefined });
  if (r.error) { alert(r.error); return; }
  alert('Saved — Token ' + r.booking.token_no); loadAdmin();
};
$('#wWa').onclick = () => { const b = { clinic: $('#aClinic').value, date: adminDate(), token_no: $('#wToken').value || '?', time_text: '' }; window.open(waLink($('#wPhone').value, greeting(b)), '_blank'); };
$('#wSms').onclick = () => { const b = { clinic: $('#aClinic').value, date: adminDate(), token_no: $('#wToken').value || '?', time_text: '' }; location.href = smsLink($('#wPhone').value, greeting(b)); };
$('#totSave').onclick = async () => { await api('/api/admin/settings', { total_jampur: $('#totJ').value, total_dgkhan: $('#totD').value }); loadAdmin(); };
$('#ttSave').onclick = async () => {
  const blocks = JSON.parse($('#timeTable').dataset.blocks || '[]');
  const out = blocks.map((b, i) => ({ clinic: b.clinic, from_token: +document.querySelector(`[data-tt="${b.clinic}-${i}-from"]`).value, to_token: +document.querySelector(`[data-tt="${b.clinic}-${i}-to"]`).value, time_text: document.querySelector(`[data-tt="${b.clinic}-${i}-time"]`).value }));
  await api('/api/admin/time-blocks', { blocks: out }); alert('Time Table saved'); loadAdmin();
};
$('#histBtn').onclick = async () => {
  const r = await api('/api/admin/history');
  const list = $('#histList'); list.classList.toggle('hidden');
  list.innerHTML = (r.dates || []).map(d => `<button class="btn ghost" data-hist="${d.date}" style="margin:4px 0">${d.date} · ${d.total} patients · Jampur ${d.jampur} · DG Khan ${d.dgkhan} · Attended ${d.attended}</button>`).join('') || 'No history yet.';
  list.querySelectorAll('[data-hist]').forEach(b => b.onclick = () => { const [y, m, d] = b.dataset.hist.split('-'); fillDateBoxes('#a', b.dataset.hist); list.classList.add('hidden'); loadAdmin(); });
};

// ---- Guider ----
const ANSWERS = [
  { k: ['timing', 'time', 'timings', 'khula', 'bajay', 'ٹائمنگ', 'وقت'], a: 'Jampur: 8:00 AM – 2:00 PM. DG Khan: 4:00 PM – 9:00 PM. Sunday closed.' },
  { k: ['book', 'token', 'ٹوکن', 'بک'], a: 'Book Online Token sab se upar hai: naam aur phone likhein, Jampur ya DG Khan chunein, date likhein — token mil jayega. Phir WhatsApp Confirm dabayein (0333 3162692).' },
  { k: ['check', 'mera token', 'چیک'], a: 'Apna Token Check Karein mein apna booking phone number likhein — token, clinic, date aur time dikh jayega.' },
  { k: ['hba1c', 'sugar', 'شوگر', 'report', 'رپورٹ'], a: 'Tests & Sugar Guide mein HbA1c guide hai: Normal below 5.7%, Pre-Diabetes 5.7–6.4%, Diabetes 6.5% ya zyada. Report Value Checker mein value likh kar check karein.' },
  { k: ['address', 'location', 'kahan', 'پتہ', 'جگہ'], a: 'Jampur: THQ Hospital ke paas. DG Khan: Sarwar, Street 2, Balakh, Trauma Centre ke samne, Dera Ghazi Khan.' },
  { k: ['phone', 'number', 'call', 'نمبر'], a: 'Clinic numbers: 0333 3162692 aur 0335 6091111.' },
  { k: ['sunday', 'itwar', 'اتوار', 'band'], a: 'Sunday clinic band hota hai — dono jagah.' },
];
function guiderAnswer(q) {
  const s = q.toLowerCase();
  const hit = ANSWERS.find(x => x.k.some(k => s.includes(k)));
  return hit ? hit.a : 'Main clinic ki maloomat se jawab deta hoon — token booking, timings, token check, HbA1c ya address ke baare mein poochein.';
}
function guiderSay(text, speak) {
  const msgs = $('#guiderMsgs');
  const div = document.createElement('div'); div.className = 'msg ai';
  div.textContent = text;
  const sp = document.createElement('button'); sp.className = 'btn small ghost'; sp.textContent = '🔊 Sunain';
  sp.onclick = () => { if ('speechSynthesis' in window) { const u = new SpeechSynthesisUtterance(text); u.lang = lang === 'ur' ? 'ur-PK' : 'en-US'; speechSynthesis.speak(u); } };
  div.appendChild(document.createElement('br')); div.appendChild(sp);
  msgs.appendChild(div); msgs.scrollTop = msgs.scrollHeight;
  if (speak && 'speechSynthesis' in window) { const u = new SpeechSynthesisUtterance(text); u.lang = lang === 'ur' ? 'ur-PK' : 'en-US'; speechSynthesis.speak(u); }
}
function guiderAsk(q) {
  if (!q.trim()) return;
  const msgs = $('#guiderMsgs'); const m = document.createElement('div'); m.className = 'msg me'; m.textContent = q; msgs.appendChild(m);
  guiderSay(guiderAnswer(q), false);
}
$('#gSend').onclick = () => { guiderAsk($('#gInput').value); $('#gInput').value = ''; };
$('#gInput').addEventListener('keydown', e => { if (e.key === 'Enter') $('#gSend').click(); });
$('#chips').innerHTML = ['Clinic ki timings kya hain?', 'Token kaise book karein?', 'Apna token kaise check karein?', 'HbA1c kya hota hai?'].map(c => `<button class="chip">${c}</button>`).join('');
document.querySelectorAll('#chips .chip').forEach(c => c.onclick = () => guiderAsk(c.textContent));
$('#gMic').onclick = () => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { alert('Is browser mein voice input nahi hai — sawal likh kar poochein.'); return; }
  const rec = new SR(); rec.lang = lang === 'ur' ? 'ur-PK' : 'en-US';
  rec.onresult = e => guiderAsk(e.results[0][0].transcript);
  rec.start();
};
// draggable Guider button
(function () {
  const btn = $('#guiderBtn'), panel = $('#guiderPanel');
  const saved = JSON.parse(localStorage.getItem('guider-pos') || 'null');
  if (saved) { btn.style.right = 'auto'; btn.style.left = saved.x + 'px'; btn.style.top = saved.y + 'px'; btn.style.bottom = 'auto'; }
  let sx, sy, ox, oy, moved = false;
  btn.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; const r = btn.getBoundingClientRect(); ox = r.left; oy = r.top; moved = false; btn.setPointerCapture(e.pointerId); });
  btn.addEventListener('pointermove', e => {
    if (sx === undefined) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
    if (moved) { btn.style.left = Math.max(0, Math.min(innerWidth - 64, ox + dx)) + 'px'; btn.style.top = Math.max(0, Math.min(innerHeight - 64, oy + dy)) + 'px'; btn.style.right = 'auto'; btn.style.bottom = 'auto'; }
  });
  btn.addEventListener('pointerup', () => { if (moved) { const r = btn.getBoundingClientRect(); localStorage.setItem('guider-pos', JSON.stringify({ x: r.left, y: r.top })); } else panel.classList.toggle('open'); sx = undefined; });
})();

fillDateBoxes('#d', todayStr()); fillDateBoxes('#a', todayStr());
applyLang(); loadNext();
if (adminToken) { $('#adminSec').classList.remove('hidden'); loadAdmin(); }
