// Iqbal Wasif Diabetes Clinic — server
// Node + Express + Postgres (Neon). All secrets come from environment variables only.
require('dotenv').config?.() || null;
const express = require('express');
const path = require('path');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const nodemailer = require('nodemailer');
const { Pool } = require('pg');

// Build number — bump on every deploy, together with the ?v= in
// index.html and the BUILD const in public/app.js. The app checks
// /api/version on load and reloads once if the running code is stale.
const BUILD = '6';

const app = express();
app.use(express.json({ limit: '1mb' }));
// Never let a browser keep a stale copy of the site's own files after a
// deploy: revalidate every time (ETag still gives a cheap 304 when
// nothing changed). This is what stops a phone that had the site open
// from running yesterday's app.js against today's index.html.
app.use((req, res, next) => {
  if (req.path === '/' || /\.(js|css|html)$/.test(req.path)) res.set('Cache-Control', 'no-cache');
  next();
});
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(__dirname)); // also serve index.html/app.js/style.css if uploaded at repo root

app.get('/api/version', (req, res) => res.json({ build: BUILD }));

const PORT = process.env.PORT || 3000;
const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'drwasifdiabetes@gmail.com').toLowerCase();
const ADMIN_HASH = process.env.ADMIN_PASSWORD_HASH || '';
const SESSION_SECRET = process.env.SESSION_SECRET || 'dev-secret-change-me';
const DATABASE_URL = process.env.DATABASE_URL || '';

if (!DATABASE_URL) console.warn('[warn] DATABASE_URL is not set — API will fail until it is set.');
if (!ADMIN_HASH) console.warn('[warn] ADMIN_PASSWORD_HASH is not set — admin login is disabled until it is set. See README.');

// ---- DB ----
const pool = new Pool({ connectionString: DATABASE_URL || undefined, ssl: DATABASE_URL ? { rejectUnauthorized: false } : false });
let dbReady = false;

const DEFAULT_BLOCKS = {
  jampur: [
    [11, 21, '9:00 - 10:00 AM'], [22, 32, '10:00 - 11:00 AM'], [33, 43, '11:00 AM - 12:00 PM'],
    [44, 54, '12:00 - 1:00 PM'], [55, 65, '1:00 - 2:00 PM'],
  ],
  dgkhan: [
    [1, 12, '4:30 - 5:30 PM'], [13, 23, '5:00 - 6:00 PM'], [24, 34, '6:00 - 7:00 PM'],
    [35, 46, '7:00 - 8:00 PM'], [47, 55, '8:00 - 9:00 PM'],
  ],
};
const DAILY_TOTAL = { jampur: 60, dgkhan: 50 };

// ---- WhatsApp message templates (per clinic, admin-editable) ----
// Defaults are Faisal's original texts, exactly as the site has always
// sent them. {name} {token} {clinic} {time} {date} {phone} are filled
// in automatically by the client. The admin edits any of the 8
// templates (4 types x 2 clinics) in the Messages editor below the
// Time Table; edited texts are stored in the settings table
// (msg_<clinic>_<type>) and served by GET /api/messages.
const MSG_TYPES = ['greet', 'share', 'thanks', 'missed'];
const MSG_DEFAULT = {
  jampur: {
    greet: `السلام علیکم! ڈاکٹر واصف اقبال شوگر کلینک (جام پور) میں آپ کی اپوائنٹمنٹ کنفرم ہو گئی ہے۔
دن: {date}
ٹوکن نمبر: {token}
متوقع وقت: {time}

براہ کرم اپنی پرانی رپورٹس اور ادویات ساتھ لائیں۔ اپوائنٹمنٹ میں کسی بھی تبدیلی کی صورت میں ہمیں مطلع کریں۔ شکریہ!

*عبد الوھاب*
کمیونیکیشن منیجر ڈاکٹر واصف شوگر کلینک
03333162692
03356091111`,
    share: `Assalam-o-Alaikum! Meri online token booking hai:
Name: {name}
Phone: {phone}
Token No: {token}
Location: Jampur
Time: {time}`,
    thanks: `السلام علیکم! ڈاکٹر واصف اقبال شوگر کلینک (جام پور) میں تشریف لانے کا بہت بہت شکریہ۔
آپ کی آج ({date}) کی وزٹ مکمل ہو گئی ہے — ٹوکن نمبر: {token}۔
امید ہے آپ کو ڈاکٹر صاحب سے مل کر تسلی ہوئی ہوگی۔ براہ کرم دوائیں وقت پر اور باقاعدگی سے استعمال کریں، پرہیز کا خاص خیال رکھیں، اور اگلی وزٹ پر اپنی رپورٹس ضرور ساتھ لائیں۔
اللہ تعالیٰ آپ کو مکمل صحت و تندرستی عطا فرمائے۔ کسی بھی رہنمائی کے لیے ہم سے رابطہ کریں۔ شکریہ!

*عبد الوھاب*
کمیونیکیشن منیجر ڈاکٹر واصف شوگر کلینک
03333162692
03356091111`,
    missed: `السلام علیکم! ڈاکٹر واصف اقبال شوگر کلینک (جام پور) سے رابطہ کیا جا رہا ہے۔
ہماری معلومات کے مطابق آپ کی اپوائنٹمنٹ {date} کو تھی — ٹوکن نمبر: {token}۔
متوقع وقت: {time} تھا۔
ہمیں معلوم ہوا کہ آپ آج کلینک تشریف نہیں لا سکے۔ امید ہے خیریت ہوگی۔ براہ کرم ہمیں بتائیں کہ آپ کس وجہ سے نہیں آ سکے، تاکہ ہم آپ کے لیے نئی اپوائنٹمنٹ کا بہتر بندوبست کر سکیں۔
آپ اسی نمبر پر جواب دے کر یا کال کر کے نئی اپوائنٹمنٹ بک کرا سکتے ہیں۔ آپ کی صحت ہماری پہلی ترجیح ہے۔ شکریہ!

*عبد الوھاب*
کمیونیکیشن منیجر ڈاکٹر واصف شوگر کلینک
03333162692
03356091111`,
  },
  dgkhan: {
    greet: `السلام علیکم! ڈاکٹر واصف اقبال شوگر کلینک (ڈی جی خان) میں آپ کی اپوائنٹمنٹ کنفرم ہو گئی ہے۔
دن: {date}
ٹوکن نمبر: {token}
متوقع وقت: {time}

براہ کرم اپنی پرانی رپورٹس اور ادویات ساتھ لائیں۔ اپوائنٹمنٹ میں کسی بھی تبدیلی کی صورت میں ہمیں مطلع کریں۔ شکریہ!

*عبد الوھاب*
کمیونیکیشن منیجر ڈاکٹر واصف شوگر کلینک
03333162692
03356091111`,
    share: `Assalam-o-Alaikum! Meri online token booking hai:
Name: {name}
Phone: {phone}
Token No: {token}
Location: DG Khan
Time: {time}`,
    thanks: `السلام علیکم! ڈاکٹر واصف اقبال شوگر کلینک (ڈی جی خان) میں تشریف لانے کا بہت بہت شکریہ۔
آپ کی آج ({date}) کی وزٹ مکمل ہو گئی ہے — ٹوکن نمبر: {token}۔
امید ہے آپ کو ڈاکٹر صاحب سے مل کر تسلی ہوئی ہوگی۔ براہ کرم دوائیں وقت پر اور باقاعدگی سے استعمال کریں، پرہیز کا خاص خیال رکھیں، اور اگلی وزٹ پر اپنی رپورٹس ضرور ساتھ لائیں۔
اللہ تعالیٰ آپ کو مکمل صحت و تندرستی عطا فرمائے۔ کسی بھی رہنمائی کے لیے ہم سے رابطہ کریں۔ شکریہ!

*عبد الوھاب*
کمیونیکیشن منیجر ڈاکٹر واصف شوگر کلینک
03333162692
03356091111`,
    missed: `السلام علیکم! ڈاکٹر واصف اقبال شوگر کلینک (ڈی جی خان) سے رابطہ کیا جا رہا ہے۔
ہماری معلومات کے مطابق آپ کی اپوائنٹمنٹ {date} کو تھی — ٹوکن نمبر: {token}۔
متوقع وقت: {time} تھا۔
ہمیں معلوم ہوا کہ آپ آج کلینک تشریف نہیں لا سکے۔ امید ہے خیریت ہوگی۔ براہ کرم ہمیں بتائیں کہ آپ کس وجہ سے نہیں آ سکے، تاکہ ہم آپ کے لیے نئی اپوائنٹمنٹ کا بہتر بندوبست کر سکیں۔
آپ اسی نمبر پر جواب دے کر یا کال کر کے نئی اپوائنٹمنٹ بک کرا سکتے ہیں۔ آپ کی صحت ہماری پہلی ترجیح ہے۔ شکریہ!

*عبد الوھاب*
کمیونیکیشن منیجر ڈاکٹر واصف شوگر کلینک
03333162692
03356091111`,
  },
};
function msgKey(clinic, type) { return 'msg_' + clinic + '_' + type; }
async function getMessages() {
  const out = { jampur: {}, dgkhan: {} };
  let rows = [];
  try { const r = await pool.query("SELECT key, value FROM settings WHERE key LIKE 'msg_%'"); rows = r.rows; } catch { /* defaults */ }
  const saved = Object.fromEntries(rows.map(r => [r.key, r.value]));
  for (const c of ['jampur', 'dgkhan']) for (const ty of MSG_TYPES) {
    out[c][ty] = saved[msgKey(c, ty)] ?? MSG_DEFAULT[c][ty];
  }
  return out;
}

// ---- Booking rules (fake appointments rokne ke liye) ----
// 1) Phone number must be EXACTLY 11 digits (0 + 10 digits).
// 2) Same name + same phone cannot book again on the same date —
//    a second token needs the name OR the number to be different.
// 3) Max 3 tokens per phone number per date, Jampur + DG Khan combined.
function normName(s) { return String(s || '').trim().toLowerCase().replace(/\s+/g, ' '); }
function isPhone11(phone) { return /^0\d{10}$/.test(normPhone(phone)); }
async function countPhoneOnDate(phone, date, excludeId) {
  const params = [phone, date];
  let sql = 'SELECT COUNT(*) AS n FROM bookings WHERE phone=$1 AND date=$2';
  if (excludeId) { sql += ' AND id<>$3'; params.push(excludeId); }
  const r = await pool.query(sql, params);
  return parseInt(r.rows[0].n, 10);
}
async function hasExactBooking(phone, name, date, excludeId) {
  const params = [phone, date];
  let sql = 'SELECT patient_name FROM bookings WHERE phone=$1 AND date=$2';
  if (excludeId) { sql += ' AND id<>$3'; params.push(excludeId); }
  const r = await pool.query(sql, params);
  const want = normName(name);
  return r.rows.some(x => normName(x.patient_name) === want);
}
// Returns an error code ('phone_11' | 'same_name_phone' | 'max_3') or null.
async function bookingRuleError(phone, name, date, excludeId) {
  if (!isPhone11(phone)) return 'phone_11';
  if (await hasExactBooking(phone, name, date, excludeId)) return 'same_name_phone';
  if (await countPhoneOnDate(phone, date, excludeId) >= 3) return 'max_3';
  return null;
}

async function initDb() {
  await pool.query(`CREATE TABLE IF NOT EXISTS bookings(
    id SERIAL PRIMARY KEY, clinic TEXT NOT NULL, token_no INT NOT NULL,
    patient_name TEXT NOT NULL, phone TEXT NOT NULL, date TEXT NOT NULL,
    time_text TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'booked',
    source TEXT NOT NULL DEFAULT 'online', created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(clinic, date, token_no))`);
  await pool.query(`CREATE TABLE IF NOT EXISTS blocked_tokens(
    clinic TEXT NOT NULL, date TEXT NOT NULL, token_no INT NOT NULL, PRIMARY KEY(clinic,date,token_no))`);
  await pool.query(`CREATE TABLE IF NOT EXISTS token_times(
    clinic TEXT NOT NULL, date TEXT NOT NULL, token_no INT NOT NULL, time_text TEXT NOT NULL,
    PRIMARY KEY(clinic,date,token_no))`);
  await pool.query(`CREATE TABLE IF NOT EXISTS time_blocks(
    id SERIAL PRIMARY KEY, clinic TEXT NOT NULL, from_token INT NOT NULL, to_token INT NOT NULL,
    time_text TEXT NOT NULL, UNIQUE(clinic, from_token, to_token))`);
  await pool.query(`CREATE TABLE IF NOT EXISTS settings(
    key TEXT PRIMARY KEY, value TEXT NOT NULL)`);
  await pool.query(`CREATE TABLE IF NOT EXISTS otps(
    email TEXT PRIMARY KEY, code_hash TEXT NOT NULL, expires_at TIMESTAMPTZ NOT NULL)`);
  for (const clinic of ['jampur', 'dgkhan']) {
    for (const [from, to, time] of DEFAULT_BLOCKS[clinic]) {
      await pool.query(
        'INSERT INTO time_blocks(clinic,from_token,to_token,time_text) VALUES($1,$2,$3,$4) ON CONFLICT DO NOTHING',
        [clinic, from, to, time]);
    }
    await pool.query(
      "INSERT INTO settings(key,value) VALUES($1,$2) ON CONFLICT DO NOTHING",
      ['total_' + clinic, String(DAILY_TOTAL[clinic])]);
  }
  dbReady = true;
  console.log('[ok] database ready');
}
initDb().catch(e => console.error('[db error]', e.message));

// ---- helpers ----
function normPhone(p) {
  let s = String(p || '').replace(/[^0-9+]/g, '');
  if (s.startsWith('+92')) s = '0' + s.slice(3);
  else if (s.startsWith('92') && s.length >= 11) s = '0' + s.slice(2);
  return s;
}
function isSunday(dateStr) { return new Date(dateStr + 'T12:00:00').getDay() === 0; }
function sign(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(body).digest('base64url');
  return body + '.' + sig;
}
function verify(token) {
  try {
    const [body, sig] = String(token || '').split('.');
    if (crypto.createHmac('sha256', SESSION_SECRET).update(body).digest('base64url') !== sig) return null;
    const p = JSON.parse(Buffer.from(body, 'base64url').toString());
    return p.exp > Date.now() ? p : null;
  } catch { return null; }
}
function requireAdmin(req, res, next) {
  const t = (req.headers.authorization || '').replace('Bearer ', '');
  const s = verify(t);
  if (!s || s.email !== ADMIN_EMAIL) return res.status(401).json({ error: 'unauthorized' });
  req.admin = s; next();
}
async function timeFor(clinic, date, tokenNo) {
  const custom = await pool.query(
    'SELECT time_text FROM token_times WHERE clinic=$1 AND date=$2 AND token_no=$3', [clinic, date, tokenNo]);
  if (custom.rows.length) return { time: custom.rows[0].time_text, admin: true };
  const blk = await pool.query(
    'SELECT time_text FROM time_blocks WHERE clinic=$1 AND $2 BETWEEN from_token AND to_token ORDER BY from_token LIMIT 1',
    [clinic, tokenNo]);
  if (blk.rows.length) return { time: blk.rows[0].time_text, admin: false };
  const fb = DEFAULT_BLOCKS[clinic].find(([a, b]) => tokenNo >= a && tokenNo <= b);
  return { time: fb ? fb[2] : '', admin: false };
}
async function nextToken(clinic, date) {
  const totalRow = await pool.query("SELECT value FROM settings WHERE key=$1", ['total_' + clinic]);
  const total = parseInt(totalRow.rows[0]?.value || DAILY_TOTAL[clinic], 10);
  const booked = await pool.query(
    'SELECT token_no FROM bookings WHERE clinic=$1 AND date=$2', [clinic, date]);
  const blocked = await pool.query(
    'SELECT token_no FROM blocked_tokens WHERE clinic=$1 AND date=$2', [clinic, date]);
  const used = new Set([...booked.rows.map(r => r.token_no), ...blocked.rows.map(r => r.token_no)]);
  // Build 6: tokens are ALWAYS sequential — the smallest free number from 11 up.
  // An admin may still give any patient any number by hand (admin/add takes an
  // explicit token), but the automatic number never jumps past a gap: if the
  // admin gave someone 35, the next patient still gets 11 (or 12, 13 ... —
  // the smallest free one), never 36 while 11..34 are free.
  for (let n = 11; n <= total; n++) if (!used.has(n)) return { token: n, total };
  return { token: null, total };
}
function mailer() {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) return null;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST, port: parseInt(process.env.SMTP_PORT || '587', 10),
    secure: parseInt(process.env.SMTP_PORT || '587', 10) === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
}

// ---- public API ----
app.get('/api/health', (req, res) => res.json({ ok: true, db: dbReady }));
app.get('/api/next-token', async (req, res) => {
  try {
    const { clinic, date } = req.query;
    if (!['jampur', 'dgkhan'].includes(clinic)) return res.status(400).json({ error: 'bad clinic' });
    if (isSunday(date)) return res.json({ sunday: true });
    const n = await nextToken(clinic, date);
    if (!n.token) return res.json({ token: null, total: n.total, full: true });
    const t = await timeFor(clinic, date, n.token);
    res.json({ token: n.token, time: t.time, total: n.total });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/book', async (req, res) => {
  try {
    const { name, phone, clinic, date } = req.body || {};
    if (!name || !phone || !['jampur', 'dgkhan'].includes(clinic) || !date) return res.status(400).json({ error: 'missing fields' });
    if (isSunday(date)) return res.status(400).json({ error: 'Sunday closed' });
    const ph = normPhone(phone);
    const ruleErr = await bookingRuleError(ph, name, date, null);
    if (ruleErr) return res.status(400).json({ error: ruleErr });
    // Two patients booking at the same instant must not collide on one token:
    // retry with a freshly computed next token instead of failing.
    let r = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      const n = await nextToken(clinic, date);
      if (!n.token) return res.status(400).json({ error: 'Tokens full for today' });
      const t = await timeFor(clinic, date, n.token);
      r = await pool.query(
        'INSERT INTO bookings(clinic,token_no,patient_name,phone,date,time_text,status,source) VALUES($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT(clinic,date,token_no) DO NOTHING RETURNING *',
        [clinic, n.token, String(name).trim(), ph, date, t.time, 'booked', 'online']);
      if (r.rows.length) break;
    }
    if (!r.rows.length) return res.status(500).json({ error: 'Token clash, please try again' });
    res.json({ booking: r.rows[0] });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/my-token', async (req, res) => {
  try {
    const phone = normPhone(req.body?.phone);
    if (!phone) return res.status(400).json({ error: 'phone required' });
    const r = await pool.query(
      'SELECT * FROM bookings WHERE phone=$1 ORDER BY date DESC, token_no DESC LIMIT 10', [phone]);
    res.json({ bookings: r.rows });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/time-blocks', async (req, res) => {
  try {
    const r = await pool.query('SELECT * FROM time_blocks ORDER BY clinic, from_token');
    res.json({ blocks: r.rows });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// WhatsApp message templates: public read (the patient confirm button
// uses the token-share template); only an admin can save them.
app.get('/api/messages', async (req, res) => {
  try { res.json({ messages: await getMessages() }); }
  catch (e) { res.status(500).json({ error: e.message }); }
});
app.post('/api/admin/messages', requireAdmin, async (req, res) => {
  try {
    const { clinic, type, text, reset } = req.body || {};
    if (!['jampur', 'dgkhan'].includes(clinic) || !MSG_TYPES.includes(type)) {
      return res.status(400).json({ error: 'bad clinic or message type' });
    }
    if (reset) {
      await pool.query('DELETE FROM settings WHERE key=$1', [msgKey(clinic, type)]);
      return res.json({ ok: true, text: MSG_DEFAULT[clinic][type] });
    }
    if (typeof text !== 'string' || !text.trim() || text.length > 2000) {
      return res.status(400).json({ error: 'message text required (max 2000 characters)' });
    }
    await pool.query("INSERT INTO settings(key,value) VALUES($1,$2) ON CONFLICT(key) DO UPDATE SET value=$2",
      [msgKey(clinic, type), text]);
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ---- admin auth ----
app.post('/api/admin/login', async (req, res) => {
  const { email, password, remember } = req.body || {};
  // A hash set via OTP reset (stored in settings) takes priority over the env hash.
  let hash = ADMIN_HASH;
  try {
    const s = await pool.query("SELECT value FROM settings WHERE key='admin_password_hash'");
    if (s.rows.length) hash = s.rows[0].value;
  } catch { /* db not ready — fall back to env hash */ }
  if (!hash) return res.status(503).json({ error: 'Admin password not set on server (ADMIN_PASSWORD_HASH). See README.' });
  if (String(email || '').toLowerCase() !== ADMIN_EMAIL) return res.status(401).json({ error: 'Wrong Gmail or password' });
  if (!bcrypt.compareSync(String(password || ''), hash)) return res.status(401).json({ error: 'Wrong Gmail or password' });
  // Build 6 (Faisal 2026-12-10): Remember Me remembers the Gmail only —
  // it must NOT keep the login. Token is always short-lived (1 day);
  // the browser keeps it in sessionStorage only, so closing the tab ends it.
  res.json({ token: sign({ email: ADMIN_EMAIL, exp: Date.now() + 864e5 }) });
});

app.post('/api/admin/forgot', async (req, res) => {
  try {
    const m = mailer();
    if (!m) return res.status(503).json({ error: 'OTP email is not configured (SMTP). Set SMTP_HOST/USER/PASS in Render env vars.' });
    const code = String(Math.floor(100000 + Math.random() * 900000));
    await pool.query(
      'INSERT INTO otps(email,code_hash,expires_at) VALUES($1,$2,NOW()+INTERVAL \'10 minutes\') ON CONFLICT(email) DO UPDATE SET code_hash=$2, expires_at=NOW()+INTERVAL \'10 minutes\'',
      [ADMIN_EMAIL, bcrypt.hashSync(code, 10)]);
    await m.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER, to: ADMIN_EMAIL,
      subject: 'Iqbal Wasif Diabetes Clinic — password reset OTP',
      text: `Your password reset code is ${code}. It is valid for 10 minutes. Do not share it.`,
    });
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/admin/reset-password', async (req, res) => {
  try {
    const { otp, newPassword } = req.body || {};
    if (!newPassword || newPassword.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters' });
    const r = await pool.query('SELECT * FROM otps WHERE email=$1 AND expires_at > NOW()', [ADMIN_EMAIL]);
    if (!r.rows.length || !bcrypt.compareSync(String(otp || ''), r.rows[0].code_hash)) {
      return res.status(400).json({ error: 'Wrong or expired OTP' });
    }
    // NOTE: the new hash is stored in the database and used from now on.
    // Also update the in-memory hash so the current server accepts it immediately.
    const hash = bcrypt.hashSync(newPassword, 10);
    await pool.query("INSERT INTO settings(key,value) VALUES('admin_password_hash',$1) ON CONFLICT(key) DO UPDATE SET value=$1", [hash]);
    await pool.query('DELETE FROM otps WHERE email=$1', [ADMIN_EMAIL]);
    res.json({ ok: true, token: sign({ email: ADMIN_EMAIL, exp: Date.now() + 864e5 }) });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ---- admin presence (LIVE indicator) ----
// In-memory only: each admin client heartbeats every 15s with its clinic
// and a per-device id (one id per browser tab). Entries expire after 45s
// of silence, so the LIVE list only shows admins who are actually online
// right now. `since` is when that device first heartbeated (went live).
// Keyed by device id so two admins sharing one account still count as
// two devices, even from the same clinic.
// LOCATION IS MANDATORY: the client only opens the admin panel after the
// admin allows location. The heartbeat therefore carries the admin's
// approximate location — rounded coordinates (2 decimals, area-level
// only) plus an approximate area/city name from client-side reverse
// geocoding. Never an exact address, never precise coordinates, and
// nothing is stored in the database — memory only, 45s expiry.
const presence = new Map();
function round2(v) {
  const n = Number(v);
  if (!Number.isFinite(n)) return null;
  return Math.round(n * 100) / 100;
}
app.post('/api/admin/presence', requireAdmin, (req, res) => {
  const { clinic, device, deviceId, lat, lng, area } = req.body || {};
  const now = Date.now();
  if ((clinic === 'jampur' || clinic === 'dgkhan') && deviceId) {
    const prev = presence.get(deviceId);
    const rlat = round2(lat), rlng = round2(lng);
    const loc = (rlat !== null && rlng !== null && Math.abs(rlat) <= 90 && Math.abs(rlng) <= 180)
      ? { lat: rlat, lng: rlng } : null;
    const cleanArea = typeof area === 'string' && area.trim() ? area.trim().slice(0, 80) : '';
    presence.set(deviceId, {
      clinic, device: device || '', since: prev ? prev.since : now, lastSeen: now,
      lat: loc ? loc.lat : (prev ? prev.lat : null),
      lng: loc ? loc.lng : (prev ? prev.lng : null),
      area: cleanArea || (prev ? prev.area : ''),
    });
  }
  for (const [k, v] of presence) if (now - v.lastSeen > 45000) presence.delete(k);
  const admins = [...presence.values()].map(v => ({ clinic: v.clinic, device: v.device, since: v.since, lat: v.lat ?? null, lng: v.lng ?? null, area: v.area || '' }));
  res.json({ online: [...new Set(admins.map(a => a.clinic))], admins });
});

// ---- admin API ----
app.get('/api/admin/register', requireAdmin, async (req, res) => {
  try {
    const { date, clinic } = req.query;
    const b = await pool.query('SELECT * FROM bookings WHERE date=$1 AND ($2::text IS NULL OR clinic=$2) ORDER BY clinic, token_no', [date, clinic || null]);
    const bl = await pool.query('SELECT token_no, clinic FROM blocked_tokens WHERE date=$1', [date]);
    const totals = await pool.query("SELECT key, value FROM settings WHERE key LIKE 'total_%'");
    const nextJ = await nextToken('jampur', date); const nextD = await nextToken('dgkhan', date);
    const tJ = nextJ.token ? await timeFor('jampur', date, nextJ.token) : null;
    const tD = nextD.token ? await timeFor('dgkhan', date, nextD.token) : null;
    res.json({ bookings: b.rows, blocked: bl.rows, totals: Object.fromEntries(totals.rows.map(r => [r.key, r.value])),
      next: { jampur: { token: nextJ.token, time: tJ?.time || '' }, dgkhan: { token: nextD.token, time: tD?.time || '' } } });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/admin/add', requireAdmin, async (req, res) => {
  try {
    const { name, phone, clinic, date, token } = req.body || {};
    if (!name || !phone || !['jampur', 'dgkhan'].includes(clinic) || !date) return res.status(400).json({ error: 'missing fields' });
    const ph = normPhone(phone);
    const ruleErr = await bookingRuleError(ph, name, date, null);
    if (ruleErr) return res.status(400).json({ error: ruleErr });
    let tokenNo = parseInt(token, 10);
    if (!tokenNo) { const n = await nextToken(clinic, date); if (!n.token) return res.status(400).json({ error: 'Tokens full' }); tokenNo = n.token; }
    const requested = tokenNo;
    // Never overwrite another admin's patient: if this token was just taken
    // (e.g. Bahawalpur + DG Khan admins adding at the same moment), give the
    // next free token instead of replacing the first patient.
    let r = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      const t = await timeFor(clinic, date, tokenNo);
      r = await pool.query(
        'INSERT INTO bookings(clinic,token_no,patient_name,phone,date,time_text,status,source) VALUES($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT(clinic,date,token_no) DO NOTHING RETURNING *',
        [clinic, tokenNo, String(name).trim(), ph, date, t.time, 'booked', 'walkin']);
      if (r.rows.length) break;
      const n = await nextToken(clinic, date);
      if (!n.token) return res.status(400).json({ error: 'Tokens full' });
      tokenNo = n.token;
    }
    if (!r.rows.length) return res.status(409).json({ error: 'Token already taken, please refresh and try again' });
    res.json({ booking: r.rows[0], tokenTaken: tokenNo !== requested, requestedToken: requested });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/admin/status', requireAdmin, async (req, res) => {
  try {
    const { id, status } = req.body || {};
    if (!['booked', 'pending', 'complete'].includes(status)) return res.status(400).json({ error: 'bad status' });
    const r = await pool.query('UPDATE bookings SET status=$1 WHERE id=$2 RETURNING *', [status, id]);
    res.json({ booking: r.rows[0] });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/admin/edit', requireAdmin, async (req, res) => {
  try {
    const { id, name, phone } = req.body || {};
    if (!id || !name || String(name).trim().length < 2 || !phone) return res.status(400).json({ error: 'missing fields' });
    const cur = await pool.query('SELECT date FROM bookings WHERE id=$1', [id]);
    if (!cur.rows.length) return res.status(404).json({ error: 'booking not found' });
    const ph = normPhone(phone);
    // Same booking rules as a new booking — but the row being edited
    // does not count against itself.
    const ruleErr = await bookingRuleError(ph, name, cur.rows[0].date, id);
    if (ruleErr) return res.status(400).json({ error: ruleErr });
    const r = await pool.query('UPDATE bookings SET patient_name=$1, phone=$2 WHERE id=$3 RETURNING *',
      [String(name).trim(), ph, id]);
    if (!r.rows.length) return res.status(404).json({ error: 'booking not found' });
    res.json({ booking: r.rows[0] });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/admin/delete', requireAdmin, async (req, res) => {
  try { await pool.query('DELETE FROM bookings WHERE id=$1', [req.body?.id]); res.json({ ok: true }); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/admin/block', requireAdmin, async (req, res) => {
  try {
    const { clinic, date, token, blocked } = req.body || {};
    if (blocked) await pool.query('INSERT INTO blocked_tokens VALUES($1,$2,$3) ON CONFLICT DO NOTHING', [clinic, date, token]);
    else await pool.query('DELETE FROM blocked_tokens WHERE clinic=$1 AND date=$2 AND token_no=$3', [clinic, date, token]);
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/admin/time', requireAdmin, async (req, res) => {
  try {
    const { clinic, date, token, time, reset } = req.body || {};
    if (reset) await pool.query('DELETE FROM token_times WHERE clinic=$1 AND date=$2 AND token_no=$3', [clinic, date, token]);
    else await pool.query(
      'INSERT INTO token_times VALUES($1,$2,$3,$4) ON CONFLICT(clinic,date,token_no) DO UPDATE SET time_text=$4',
      [clinic, date, token, time]);
    await pool.query('UPDATE bookings SET time_text=$4 WHERE clinic=$1 AND date=$2 AND token_no=$3', [clinic, date, token, time || '']);
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/admin/settings', requireAdmin, async (req, res) => {
  try {
    const { total_jampur, total_dgkhan } = req.body || {};
    if (total_jampur) await pool.query("INSERT INTO settings VALUES('total_jampur',$1) ON CONFLICT(key) DO UPDATE SET value=$1", [String(total_jampur)]);
    if (total_dgkhan) await pool.query("INSERT INTO settings VALUES('total_dgkhan',$1) ON CONFLICT(key) DO UPDATE SET value=$1", [String(total_dgkhan)]);
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/admin/history', requireAdmin, async (req, res) => {
  try {
    const r = await pool.query(
      `SELECT date, COUNT(*) AS total,
       COUNT(*) FILTER (WHERE clinic='jampur') AS jampur,
       COUNT(*) FILTER (WHERE clinic='dgkhan') AS dgkhan,
       COUNT(*) FILTER (WHERE status='complete') AS attended,
       COUNT(*) FILTER (WHERE clinic='jampur' AND status='complete') AS jatt,
       COUNT(*) FILTER (WHERE clinic='dgkhan' AND status='complete') AS datt
       FROM bookings GROUP BY date ORDER BY date DESC`);
    res.json({ dates: r.rows });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/admin/time-blocks', requireAdmin, async (req, res) => {
  try {
    const { blocks } = req.body || {};
    if (!Array.isArray(blocks)) return res.status(400).json({ error: 'blocks array required' });
    await pool.query('DELETE FROM time_blocks');
    for (const b of blocks) {
      await pool.query('INSERT INTO time_blocks(clinic,from_token,to_token,time_text) VALUES($1,$2,$3,$4)',
        [b.clinic, b.from_token, b.to_token, b.time_text]);
    }
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});


app.get('*', (req, res) => {
  const fs = require('fs');
  const pub = path.join(__dirname, 'public', 'index.html');
  res.sendFile(fs.existsSync(pub) ? pub : path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => console.log(`Clinic site running on port ${PORT}`));
