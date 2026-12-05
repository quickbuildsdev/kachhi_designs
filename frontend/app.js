const $ = s => document.querySelector(s), app = $('#app');
const inr = n => '₹' + Number(n).toLocaleString('en-IN');
const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set: (k, v) => localStorage.setItem(k, JSON.stringify(v)) };
let P = [], CFG = { delivery: 100 }, cart = store.get('cart', []), token = store.get('token', null), user = store.get('user', null);
const F = { cat: 'All', q: '', sort: '' };
const CATS = ['All', 'Saree', 'Ready Made Dress', 'Dress Material', 'Gown', 'Bedsheet'];

async function api(url, opt = {}) {
  const r = await fetch('/api' + url, { ...opt, headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) }, body: opt.body ? JSON.stringify(opt.body) : undefined });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || 'Something went wrong. Please try again.');
  return d;
}
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2400); }
function saveCart() { store.set('cart', cart); $('#cc').textContent = cart.reduce((a, i) => a + i.qty, 0); }
function setAuth(t, u) { token = t; user = u; store.set('token', t); store.set('user', u); header(); }
function header() { const a = $('#acct'); a.textContent = user ? 'Hi, ' + user.name.split(' ')[0] : 'Log in'; a.href = user ? '#/orders' : '#/login'; saveCart(); }
const pid = id => P.find(p => p.id == id);

function pic(p) {
  const off = Math.round((1 - p.price / p.mrp) * 100);
  const inner = p.image ? `<img src="${p.image}" alt="${p.name}" loading="lazy">`
    : `<div class="ph" style="background:radial-gradient(circle,${p.colors[1]} 3px,transparent 3.5px) 0 0/22px 22px,${p.colors[0]}">${p.category}</div>`;
  return `<div class="pic">${inner}${off > 0 ? `<span class="badge">${off}% off</span>` : ''}</div>`;
}
const priceHtml = p => `<div class="price"><b>${inr(p.price)}</b><s>${inr(p.mrp)}</s><em>${Math.round((1 - p.price / p.mrp) * 100)}% off</em></div>`;

// ---------- views ----------
function home() {
  app.innerHTML = `
  <section class="hero"><div class="wrap"><h1>Kachhi style, delivered to your door</h1><p>Sarees, ready-made dresses, dress material, gowns and bedsheets from our shop.</p><a class="btn" href="#shop">Shop now</a></div></section>
  <div class="wrap" id="shop">
    <div class="bar" id="chips">${CATS.map(c => `<button class="chip ${F.cat === c ? 'on' : ''}" data-c="${c}">${c}</button>`).join('')}</div>
    <div class="bar"><input id="q" type="search" placeholder="Search saree, kurti, bedsheet…" value="${F.q}" aria-label="Search">
      <select id="sort" aria-label="Sort"><option value="">Sort: Featured</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option><option value="off">Biggest discount</option></select></div>
    <div class="grid" id="grid"></div></div>`;
  $('#sort').value = F.sort;
  $('#chips').onclick = e => { if (e.target.dataset.c) { F.cat = e.target.dataset.c; document.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c.dataset.c === F.cat)); grid(); } };
  $('#q').oninput = e => { F.q = e.target.value; grid(); };
  $('#sort').onchange = e => { F.sort = e.target.value; grid(); };
  grid();
}
function grid() {
  let l = P.filter(p => (F.cat === 'All' || p.category === F.cat) && p.name.toLowerCase().includes(F.q.toLowerCase()));
  if (F.sort === 'lo') l.sort((a, b) => a.price - b.price);
  if (F.sort === 'hi') l.sort((a, b) => b.price - a.price);
  if (F.sort === 'off') l.sort((a, b) => b.discount - a.discount);
  $('#grid').innerHTML = l.length ? l.map(p => `<a class="card" href="#/p/${p.id}">${pic(p)}<div class="info"><h3>${p.name}</h3>${priceHtml(p)}</div></a>`).join('') : '<p class="empty" style="grid-column:1/-1">No products match your search. Try another word or category.</p>';
}

function product(id) {
  const p = pid(id); if (!p) return home();
  let size = p.sizes.length === 1 ? p.sizes[0] : null, qty = 1;
  app.innerHTML = `<div class="wrap"><div class="pd">${pic(p)}<div>
    <p style="color:var(--mute)">${p.category}</p><h1>${p.name}</h1>${priceHtml(p)}
    <p style="margin-top:4px;color:var(--ok);font-weight:600">You save ${inr(p.mrp - p.price)}</p>
    <p style="margin:16px 0">${p.description}</p>
    <b>${p.category === 'Bedsheet' ? 'Select size' : p.category === 'Saree' || p.category === 'Dress Material' ? 'Type' : 'Select size'}</b>
    <div class="sizes" id="sizes">${p.sizes.map(s => `<button class="size ${s === size ? 'on' : ''}" data-s="${s}">${s}</button>`).join('')}</div>
    <b>Quantity</b> <div class="qty" id="qty"><button data-d="-1" aria-label="Less">−</button><span>1</span><button data-d="1" aria-label="More">+</button></div>
    <div class="row" style="margin-top:20px"><button class="btn line" id="add">Add to cart</button><button class="btn" id="buy">Buy now</button></div>
    <div class="note">Delivered by our shop · ${inr(CFG.delivery)} flat delivery · Online payment</div>
    <table class="at">${Object.entries(p.attrs).map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')}</table></div></div></div>`;
  $('#sizes').onclick = e => { if (e.target.dataset.s) { size = e.target.dataset.s; document.querySelectorAll('.size').forEach(b => b.classList.toggle('on', b.dataset.s === size)); } };
  $('#qty').onclick = e => { const d = +e.target.dataset.d; if (d) { qty = Math.min(10, Math.max(1, qty + d)); $('#qty span').textContent = qty; } };
  const add = () => { if (!size) { toast('Please select a size first'); return false; } const x = cart.find(i => i.id == p.id && i.size === size); x ? x.qty = Math.min(10, x.qty + qty) : cart.push({ id: p.id, size, qty }); saveCart(); return true; };
  $('#add').onclick = () => add() && toast('Added to cart');
  $('#buy').onclick = () => add() && (location.hash = '#/checkout');
}

const totals = () => { const sub = cart.reduce((a, i) => a + pid(i.id).price * i.qty, 0); return { sub, del: cart.length ? CFG.delivery : 0, total: sub + (cart.length ? CFG.delivery : 0) }; };
const sumHtml = t => `<div class="sum"><div><span>Items total</span><span>${inr(t.sub)}</span></div><div><span>Delivery</span><span>${inr(t.del)}</span></div><div class="t"><span>You pay</span><span>${inr(t.total)}</span></div></div>`;

function cartView() {
  cart = cart.filter(i => pid(i.id)); saveCart();
  if (!cart.length) return app.innerHTML = `<div class="wrap empty"><h2>Your cart is empty</h2><p style="margin:10px 0 20px">Pick something you like from the shop.</p><a class="btn" href="#/">Browse products</a></div>`;
  app.innerHTML = `<div class="wrap"><h1 style="margin-top:28px">Your cart</h1><div class="two"><div class="box">${cart.map((i, n) => { const p = pid(i.id); return `<div class="item">${pic(p)}<div><b>${p.name}</b><br><small>${i.size}</small><div class="price"><b>${inr(p.price)}</b><s>${inr(p.mrp)}</s></div>
    <div class="qty" data-n="${n}" style="margin-top:6px"><button data-d="-1" aria-label="Less">−</button><span>${i.qty}</span><button data-d="1" aria-label="More">+</button></div></div><button class="link" data-rm="${n}">Remove</button></div>`; }).join('')}</div>
    <div class="box">${sumHtml(totals())}<a class="btn full" href="#/checkout" style="margin-top:14px">Checkout</a></div></div></div>`;
  app.onclick = e => {
    if (e.target.dataset.rm !== undefined) { cart.splice(+e.target.dataset.rm, 1); saveCart(); cartView(); }
    const d = +e.target.dataset.d, q = e.target.closest('.qty[data-n]');
    if (d && q) { const i = cart[+q.dataset.n]; i.qty = Math.min(10, Math.max(1, i.qty + d)); saveCart(); cartView(); }
  };
}

function checkout() {
  if (!cart.length) return (location.hash = '#/cart');
  if (!user) { sessionStorage.next = '#/checkout'; toast('Please log in to place your order'); return (location.hash = '#/login'); }
  const a = store.get('addr', { name: user.name, phone: user.phone, line: '', city: '', pincode: '' });
  const fld = (k, l, t = 'text') => `<div class="field"><label for="a_${k}">${l}</label><input id="a_${k}" type="${t}" value="${a[k] || ''}" ${k === 'phone' ? 'inputmode="numeric" maxlength="10"' : ''} ${k === 'pincode' ? 'inputmode="numeric" maxlength="6"' : ''}></div>`;
  app.innerHTML = `<div class="wrap"><h1 style="margin-top:28px">Delivery details</h1><div class="two"><div class="box">
    ${fld('name', 'Full name')}${fld('phone', 'Mobile number')}${fld('line', 'House no, street, area')}<div class="f2">${fld('city', 'City / Village')}${fld('pincode', 'Pincode')}</div></div>
    <div class="box"><b>Order summary</b> <p style="color:var(--mute);margin:4px 0 10px">${cart.reduce((x, i) => x + i.qty, 0)} item(s)</p>${sumHtml(totals())}
    <p class="note">Payment: online only (UPI, cards, net banking).${CFG.demo ? ' <b>Demo mode: no real money is charged.</b>' : ''}</p>
    <button class="btn full" id="pay" style="margin-top:14px">Pay ${inr(totals().total)}</button></div></div></div>`;
  $('#pay').onclick = async () => {
    const addr = {}; ['name', 'phone', 'line', 'city', 'pincode'].forEach(k => addr[k] = $('#a_' + k).value.trim());
    store.set('addr', addr); const btn = $('#pay'); btn.disabled = true;
    try {
      const o = await api('/orders', { method: 'POST', body: { items: cart, address: addr } });
      if (o.demo) { if (!confirm('DEMO payment of ' + inr(o.total) + '. Press OK to simulate a successful payment.')) throw new Error('Payment cancelled. Your order was not placed.'); return done(await api('/orders/verify', { method: 'POST', body: { orderId: o.orderId } })); }
      await new Promise((ok, no) => { if (window.Razorpay) return ok(); const s = document.createElement('script'); s.src = 'https://checkout.razorpay.com/v1/checkout.js'; s.onload = ok; s.onerror = () => no(new Error('Could not load payment page. Check your internet.')); document.head.appendChild(s); });
      new Razorpay({ key: CFG.razorpayKey, amount: o.total * 100, currency: 'INR', name: 'KachhiDesign', order_id: o.razorpayOrderId, prefill: { name: addr.name, contact: addr.phone },
        handler: async r => { try { done(await api('/orders/verify', { method: 'POST', body: { orderId: o.orderId, paymentId: r.razorpay_payment_id, signature: r.razorpay_signature } })); } catch (e) { toast(e.message); } },
        modal: { ondismiss: () => { btn.disabled = false; } }, theme: { color: '#23306b' } }).open();
    } catch (e) { toast(e.message); btn.disabled = false; }
  };
}
function done(r) { cart = []; saveCart(); location.hash = '#/done/' + r.orderId; }
function doneView(id) { app.innerHTML = `<div class="wrap ok"><div class="tick">✓</div><h1>Thank you! Order placed</h1><p style="margin:10px 0">Order number <b>${id}</b>. The shop will deliver it to your address soon.</p><a class="btn" href="#/orders">View my orders</a></div>`; }

async function orders() {
  if (!user) { sessionStorage.next = '#/orders'; return (location.hash = '#/login'); }
  app.innerHTML = '<div class="wrap empty">Loading…</div>';
  try {
    const l = await api('/orders');
    app.innerHTML = `<div class="wrap"><div class="bar" style="justify-content:space-between"><h1>My orders</h1><button class="link" id="out">Log out</button></div>${l.length ? l.map(o => `<div class="box" style="margin-bottom:16px"><div class="bar" style="margin:0 0 8px;justify-content:space-between"><b>#${o.id}</b><span class="status">${o.status}</span></div>
      ${o.items.map(i => `<div>${i.name} · ${i.size} × ${i.qty} <span style="float:right">${inr(i.price * i.qty)}</span></div>`).join('')}
      <div style="margin-top:8px;border-top:1px solid var(--line);padding-top:8px">Delivery ${inr(o.delivery)} · <b>Total ${inr(o.total)}</b></div>
      <small style="color:var(--mute)">${new Date(o.createdAt).toLocaleDateString('en-IN')} · ${o.address.line}, ${o.address.city} ${o.address.pincode}</small></div>`).join('') : '<p class="empty">You have not placed any orders yet.</p>'}</div>`;
    $('#out').onclick = () => { setAuth(null, null); location.hash = '#/'; };
  } catch (e) { if (/log in/i.test(e.message)) { setAuth(null, null); location.hash = '#/login'; } else toast(e.message); }
}

function login(mode = 'login') {
  const reg = mode === 'register';
  app.innerHTML = `<div class="auth box"><h1>${reg ? 'Create account' : 'Log in'}</h1>
    ${reg ? '<div class="field"><label for="n">Your name</label><input id="n"></div>' : ''}
    <div class="field"><label for="ph">Mobile number</label><input id="ph" inputmode="numeric" maxlength="10"></div>
    <div class="field"><label for="pw">Password</label><input id="pw" type="password" placeholder="At least 6 characters"></div>
    <button class="btn full" id="go">${reg ? 'Create account' : 'Log in'}</button>
    <p style="margin-top:14px;text-align:center">${reg ? 'Already have an account?' : 'New here?'} <button class="link" id="sw">${reg ? 'Log in' : 'Create account'}</button></p></div>`;
  $('#sw').onclick = () => login(reg ? 'login' : 'register');
  $('#go').onclick = async () => {
    try {
      const d = await api('/auth/' + mode, { method: 'POST', body: { name: reg ? $('#n').value.trim() : undefined, phone: $('#ph').value.trim(), password: $('#pw').value } });
      setAuth(d.token, d.user); toast('Welcome, ' + d.user.name.split(' ')[0]);
      const next = sessionStorage.next || '#/'; sessionStorage.removeItem('next'); location.hash = next;
    } catch (e) { toast(e.message); }
  };
}

// ---------- router ----------
function route() {
  app.onclick = null; window.scrollTo(0, 0);
  const [, r, a] = location.hash.split('/');
  ({ p: () => product(a), cart: cartView, checkout, orders, login: () => login(), done: () => doneView(a) }[r] || home)();
}
(async function init() {
  app.innerHTML = '<div class="wrap empty">Loading…</div>'; header();
  try { [P, CFG] = await Promise.all([api('/products'), api('/config')]); route(); window.onhashchange = route; }
  catch { app.innerHTML = '<div class="wrap empty">Could not reach the server. Make sure the backend is running (npm start).</div>'; }
})();
