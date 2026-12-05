require('dotenv').config();
const express = require('express'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const bcrypt = require('bcryptjs'), jwt = require('jsonwebtoken');
const products = require('./products');

const app = express();
app.use(express.json());
const SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';
const KEY_ID = process.env.RAZORPAY_KEY_ID, KEY_SECRET = process.env.RAZORPAY_KEY_SECRET;
const DEMO = !(KEY_ID && KEY_SECRET);
const DELIVERY_CHARGE = 100; // fixed, delivered by shopkeeper

// ---- tiny JSON "database" (swap for MongoDB/Postgres later) ----
const DB_FILE = path.join(__dirname, 'data', 'db.json');
const load = () => { try { return JSON.parse(fs.readFileSync(DB_FILE)); } catch { return { users: [], orders: [] }; } };
const save = d => { fs.mkdirSync(path.dirname(DB_FILE), { recursive: true }); fs.writeFileSync(DB_FILE, JSON.stringify(d, null, 2)); };

const sign = u => jwt.sign({ id: u.id }, SECRET, { expiresIn: '30d' });
const auth = (req, res, next) => {
  try { req.uid = jwt.verify((req.headers.authorization || '').replace('Bearer ', ''), SECRET).id; next(); }
  catch { res.status(401).json({ error: 'Please log in first' }); }
};
const bad = (res, msg) => res.status(400).json({ error: msg });

// ---- products ----
app.get('/api/config', (_, res) => res.json({ delivery: DELIVERY_CHARGE, demo: DEMO, razorpayKey: KEY_ID || null }));
app.get('/api/products', (_, res) => res.json(products));
app.get('/api/products/:id', (req, res) => {
  const p = products.find(x => x.id == req.params.id);
  p ? res.json(p) : res.status(404).json({ error: 'Product not found' });
});

// ---- auth ----
app.post('/api/auth/register', (req, res) => {
  const { name, phone, password } = req.body;
  if (!name || !/^\d{10}$/.test(phone || '') || (password || '').length < 6) return bad(res, 'Enter name, 10-digit mobile number and a password of 6+ characters');
  const db = load();
  if (db.users.find(u => u.phone === phone)) return bad(res, 'This mobile number is already registered. Please log in.');
  const u = { id: crypto.randomUUID(), name, phone, hash: bcrypt.hashSync(password, 10) };
  db.users.push(u); save(db);
  res.json({ token: sign(u), user: { name, phone } });
});
app.post('/api/auth/login', (req, res) => {
  const u = load().users.find(x => x.phone === req.body.phone);
  if (!u || !bcrypt.compareSync(req.body.password || '', u.hash)) return bad(res, 'Wrong mobile number or password');
  res.json({ token: sign(u), user: { name: u.name, phone: u.phone } });
});

// ---- orders ----
app.post('/api/orders', auth, async (req, res) => {
  const { items, address } = req.body;
  if (!Array.isArray(items) || !items.length) return bad(res, 'Your cart is empty');
  const a = address || {};
  if (!a.name || !/^\d{10}$/.test(a.phone || '') || !a.line || !a.city || !/^\d{6}$/.test(a.pincode || '')) return bad(res, 'Please fill the full delivery address (10-digit mobile, 6-digit pincode)');
  let subtotal = 0; const lines = [];
  for (const it of items) {
    const p = products.find(x => x.id == it.id);
    const qty = Math.min(10, Math.max(1, parseInt(it.qty) || 1));
    if (!p || !p.sizes.includes(it.size)) return bad(res, 'An item in your cart is no longer available');
    lines.push({ id: p.id, name: p.name, size: it.size, qty, price: p.price, mrp: p.mrp });
    subtotal += p.price * qty; // price always recalculated on the server
  }
  const total = subtotal + DELIVERY_CHARGE;
  const order = { id: 'KD' + Date.now().toString().slice(-8), userId: req.uid, items: lines, subtotal, delivery: DELIVERY_CHARGE, total, address: a, status: 'Awaiting payment', createdAt: new Date().toISOString() };
  if (!DEMO) {
    try {
      const r = await fetch('https://api.razorpay.com/v1/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Basic ' + Buffer.from(KEY_ID + ':' + KEY_SECRET).toString('base64') },
        body: JSON.stringify({ amount: total * 100, currency: 'INR', receipt: order.id })
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error?.description || 'Razorpay error');
      order.razorpayOrderId = d.id;
    } catch (e) { return res.status(502).json({ error: 'Payment could not start: ' + e.message }); }
  }
  const db = load(); db.orders.push(order); save(db);
  res.json({ orderId: order.id, total, razorpayOrderId: order.razorpayOrderId || null, demo: DEMO });
});

app.post('/api/orders/verify', auth, (req, res) => {
  const db = load();
  const o = db.orders.find(x => x.id === req.body.orderId && x.userId === req.uid);
  if (!o) return res.status(404).json({ error: 'Order not found' });
  if (!DEMO) {
    const expected = crypto.createHmac('sha256', KEY_SECRET).update(o.razorpayOrderId + '|' + req.body.paymentId).digest('hex');
    if (expected !== req.body.signature) return bad(res, 'Payment verification failed');
    o.paymentId = req.body.paymentId;
  } else o.paymentId = 'DEMO-' + Date.now();
  o.status = 'Order placed'; save(db);
  res.json({ ok: true, orderId: o.id });
});

app.get('/api/orders/:id', auth, (req, res) => {
  const o = load().orders.find(x => x.id === req.params.id && x.userId === req.uid);
  if (!o) return res.status(404).json({ error: 'Order not found' });
  const { userId, ...safe } = o; res.json(safe);
});

app.get('/api/orders', auth, (req, res) => {
  res.json(load().orders.filter(o => o.userId === req.uid && o.status !== 'Awaiting payment').reverse());
});

// ---- frontend ----
const DIST = path.join(__dirname, '..', 'frontend', 'dist');
app.use(express.static(DIST));
app.use('/images', express.static(path.join(__dirname, '..', 'frontend', 'public', 'images')));
app.get(/^\/(?!api).*/, (_, res) => res.sendFile(path.join(DIST, 'index.html'), e => e && res.status(404).send('Frontend not built yet. Run: cd frontend && npm install && npm run build  (or use npm run dev on port 5173)')));
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`KachhiDesign running at http://localhost:${port}${DEMO ? '  (DEMO payment mode)' : ''}`));
