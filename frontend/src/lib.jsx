import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { Alert, Box, Chip, Snackbar, Typography } from '@mui/material';

export const inr = n => '₹' + Number(n).toLocaleString('en-IN');
export const CATS = [
  { name: 'Saree', emoji: '🥻', tag: 'Bandhani, Patola and everyday cotton', colors: ['#b8326e', '#e0a526'] },
  { name: 'Ready Made Dress', emoji: '👚', tag: 'Stitched and ready to wear', colors: ['#1f7a6d', '#e0a526'] },
  { name: 'Dress Material', emoji: '🧵', tag: 'Unstitched sets, stitched to your fit', colors: ['#7f1d1d', '#1e3a8a'] },
  { name: 'Gown', emoji: '👗', tag: 'Party and festive gowns', colors: ['#4c1d95', '#e0a526'] },
  { name: 'Bedsheet', emoji: '🛏️', tag: 'Kutchi and Jaipuri prints', colors: ['#1e3a8a', '#e0a526'] }
];
export const catOf = n => CATS.find(c => c.name === n) || CATS[0];
export const SHOP = { phone: '+91 00000 00000', address: 'Your shop address, Gujarat', hours: '10:00 AM to 8:00 PM' }; // edit these
export const off = p => Math.round((1 - p.price / p.mrp) * 100);

const ls = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
export async function api(url, { method = 'GET', body, token } = {}) {
  const r = await fetch('/api' + url, { method, headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) }, body: body ? JSON.stringify(body) : undefined });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || 'Something went wrong. Please try again.');
  return d;
}

const Ctx = createContext();
export const useApp = () => useContext(Ctx);

export function AppProvider({ children }) {
  const [products, setProducts] = useState(null);
  const [cfg, setCfg] = useState({ delivery: 100 });
  const [error, setError] = useState(null);
  const [cart, setCart] = useState(() => ls('cart', []));
  const [auth, setAuth] = useState(() => ls('auth', null));
  const [snack, setSnack] = useState({ msg: '', severity: 'success' });
  const [snackOpen, setSnackOpen] = useState(false);
  const [wish, setWish] = useState(() => ls('wish', []));

  useEffect(() => localStorage.setItem('cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('auth', JSON.stringify(auth)), [auth]);
  useEffect(() => { Promise.all([api('/products'), api('/config')]).then(([p, c]) => { setProducts(p); setCfg(c); }).catch(e => setError(e.message)); }, []);

  useEffect(() => localStorage.setItem('wish', JSON.stringify(wish)), [wish]);
  const toggleWish = id => setWish(w => w.includes(id) ? w.filter(x => x !== id) : [...w, id]);
  const toast = useCallback((msg, severity = 'success') => { setSnack({ msg, severity }); setSnackOpen(true); }, []);
  const call = useCallback((url, opt = {}) => api(url, { ...opt, token: auth?.token }), [auth]);
  const addToCart = (id, size, qty) => setCart(c => {
    const x = c.find(i => i.id === id && i.size === size);
    return x ? c.map(i => i === x ? { ...i, qty: Math.min(10, i.qty + qty) } : i) : [...c, { id, size, qty }];
  });
  const setQty = (id, size, qty) => setCart(c => c.map(i => i.id === id && i.size === size ? { ...i, qty: Math.min(10, Math.max(1, qty)) } : i));
  const remove = (id, size) => setCart(c => c.filter(i => !(i.id === id && i.size === size)));
  const clearCart = () => setCart([]);

  const lines = useMemo(() => (products ? cart.map(i => ({ ...i, p: products.find(x => x.id === i.id) })).filter(l => l.p) : []), [cart, products]);
  const subtotal = lines.reduce((a, l) => a + l.p.price * l.qty, 0);
  const saved = lines.reduce((a, l) => a + (l.p.mrp - l.p.price) * l.qty, 0);
  const count = lines.reduce((a, l) => a + l.qty, 0);
  const delivery = lines.length ? cfg.delivery : 0;

  const v = { wish, toggleWish, products, cfg, error, cart, lines, subtotal, saved, count, delivery, total: subtotal + delivery, addToCart, setQty, remove, clearCart,
    user: auth?.user, login: (token, user) => setAuth({ token, user }), logout: () => setAuth(null), call, toast };
  return (
    <Ctx.Provider value={v}>
      {children}
      <Snackbar open={snackOpen} autoHideDuration={2600} onClose={(e, r) => { if (r !== 'clickaway') setSnackOpen(false); }} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
        <Alert severity={snack.severity} variant="filled" onClose={() => setSnackOpen(false)}>{snack.msg}</Alert>
      </Snackbar>
    </Ctx.Provider>
  );
}

// Product image: real photo if p.image is set, otherwise a Kachhi dot-pattern tile
export function Pic({ p, ratio = '3/4', sx, badge = true }) {
  const cat = catOf(p.category);
  return (
    <Box sx={{ position: 'relative', aspectRatio: ratio, overflow: 'hidden', bgcolor: '#eee', ...sx }}>
      {p.image
        ? <img src={p.image} alt={p.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        : <Box sx={{ width: 1, height: 1, display: 'grid', placeItems: 'center', background: `radial-gradient(circle, ${p.colors[1]}cc 2.5px, transparent 3px) 0 0/20px 20px, radial-gradient(circle at 30% 20%, #ffffff33, transparent 60%), ${p.colors[0]}` }}>
            <Typography sx={{ fontSize: '4.2rem', filter: 'drop-shadow(0 4px 10px #0005)' }}>{cat.emoji}</Typography>
          </Box>}
      {badge && off(p) > 0 && <Chip label={`${off(p)}% OFF`} size="small" color="warning" sx={{ position: 'absolute', top: 10, left: 10, fontWeight: 700 }} />}
    </Box>
  );
}

export const PriceTag = ({ p, big }) => (
  <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, flexWrap: 'wrap' }}>
    <Typography fontWeight={700} fontSize={big ? '1.9rem' : '1.1rem'}>{inr(p.price)}</Typography>
    <Typography sx={{ textDecoration: 'line-through', color: 'text.secondary' }} fontSize={big ? '1.1rem' : '.9rem'}>{inr(p.mrp)}</Typography>
    <Typography color="success.main" fontWeight={600} fontSize={big ? '1rem' : '.85rem'}>{off(p)}% off</Typography>
  </Box>
);
