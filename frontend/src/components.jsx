import { Component, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AppBar, Badge, Box, Button, Card, CardActionArea, Container, IconButton, InputAdornment, Paper, TextField, Toolbar, Typography } from '@mui/material';
import SearchRounded from '@mui/icons-material/SearchRounded';
import HomeRounded from '@mui/icons-material/HomeRounded';
import GridViewRounded from '@mui/icons-material/GridViewRounded';
import ShoppingBagRounded from '@mui/icons-material/ShoppingBagRounded';
import ReceiptLongRounded from '@mui/icons-material/ReceiptLongRounded';
import PersonRounded from '@mui/icons-material/PersonRounded';
import FavoriteRounded from '@mui/icons-material/FavoriteRounded';
import FavoriteBorderRounded from '@mui/icons-material/FavoriteBorderRounded';
import { CATS, Pic, PriceTag, SHOP, catOf, useApp } from './lib';

export function Header() {
  const nav = useNavigate(); const loc = useLocation(); const { wish } = useApp(); const [q, setQ] = useState('');
  const cat = new URLSearchParams(loc.search).get('cat');
  return (
    <>
      <Box sx={{ bgcolor: 'primary.main', color: '#fff', textAlign: 'center', py: 0.7, px: 1, fontSize: { xs: '.72rem', sm: '.82rem' }, fontWeight: 500 }}>
        Flat ₹100 delivery by our own shop · Online payment only · Kachhi sarees, dresses and bedsheets
      </Box>
      <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'divider', bgcolor: 'rgba(250,248,245,.94)', backdropFilter: 'blur(10px)' }}>
        <Toolbar sx={{ gap: 2, maxWidth: 1200, width: 1, mx: 'auto' }}>
          <Box component={Link} to="/" sx={{ display: 'flex', alignItems: 'center', gap: 1, textDecoration: 'none', color: 'primary.main' }}>
            <Box sx={{ width: 38, height: 38, borderRadius: '50%', bgcolor: 'primary.main', color: 'warning.main', display: 'grid', placeItems: 'center', fontFamily: 'Fraunces', fontWeight: 700, fontSize: '1.2rem' }}>K</Box>
            <Typography variant="h6" component="span" sx={{ display: { xs: 'none', sm: 'block' } }}>KachhiDesign</Typography>
          </Box>
          <Box component="form" onSubmit={e => { e.preventDefault(); nav('/shop?q=' + encodeURIComponent(q)); }} sx={{ flex: 1, maxWidth: 480, ml: 'auto' }}>
            <TextField fullWidth size="small" placeholder="Search sarees, kurti, bedsheets" value={q} onChange={e => setQ(e.target.value)}
              InputProps={{ startAdornment: <InputAdornment position="start"><SearchRounded /></InputAdornment>, sx: { borderRadius: 8, bgcolor: '#fff' } }} />
          </Box>
          <IconButton component={Link} to="/wishlist" aria-label="Wishlist" color="secondary"><Badge badgeContent={wish.length} color="primary"><FavoriteBorderRounded /></Badge></IconButton>
        </Toolbar>
        <Box sx={{ display: { xs: 'none', md: 'flex' }, justifyContent: 'center', gap: 4, pb: 1 }}>
          {CATS.map(c => {
            const on = loc.pathname === '/shop' && cat === c.name;
            return <Typography key={c.name} component={Link} to={'/shop?cat=' + encodeURIComponent(c.name)} sx={{ fontWeight: 600, fontSize: '.92rem', textDecoration: 'none', color: on ? 'secondary.main' : 'text.primary', borderBottom: '2px solid', borderColor: on ? 'secondary.main' : 'transparent', '&:hover': { color: 'secondary.main' } }}>{c.name}</Typography>;
          })}
        </Box>
      </AppBar>
    </>
  );
}

// iPad-style floating dock: bottom center, icon + name
export function Dock() {
  const { count, user } = useApp(); const { pathname } = useLocation();
  const items = [
    { to: '/', label: 'Home', icon: <HomeRounded /> },
    { to: '/shop', label: 'Shop', icon: <GridViewRounded />, also: '/product' },
    { to: '/cart', label: 'Cart', icon: <ShoppingBagRounded />, badge: count },
    { to: '/orders', label: 'Orders', icon: <ReceiptLongRounded /> },
    { to: '/account', label: user ? 'Me' : 'Login', icon: <PersonRounded /> }
  ];
  const active = it => it.to === '/' ? pathname === '/' : pathname.startsWith(it.to) || (it.also && pathname.startsWith(it.also));
  return (
    <Paper component="nav" aria-label="Main" elevation={0} sx={{ position: 'fixed', bottom: 14, left: '50%', transform: 'translateX(-50%)', zIndex: 1200, display: 'flex', gap: 0.5, p: 0.75, borderRadius: 8,
      bgcolor: 'rgba(255,255,255,.78)', backdropFilter: 'blur(20px) saturate(1.7)', border: '1px solid rgba(35,48,107,.14)', boxShadow: '0 14px 44px rgba(35,48,107,.28)' }}>
      {items.map(it => (
        <Box key={it.to} component={Link} to={it.to} sx={{ width: { xs: 58, sm: 74 }, py: 0.8, borderRadius: 6, textAlign: 'center', textDecoration: 'none', transition: 'background .2s',
          color: active(it) ? '#fff' : 'primary.main', bgcolor: active(it) ? 'primary.main' : 'transparent', '&:hover': { bgcolor: active(it) ? 'primary.main' : 'rgba(35,48,107,.08)' },
          '&:hover .ico': { transform: 'translateY(-4px) scale(1.18)' } }}>
          <Badge badgeContent={it.badge} color="secondary" max={9}>
            <Box className="ico" sx={{ display: 'flex', transition: 'transform .2s' }}>{it.icon}</Box>
          </Badge>
          <Typography sx={{ fontSize: '.7rem', fontWeight: 600, lineHeight: 1.2, mt: 0.2 }}>{it.label}</Typography>
        </Box>
      ))}
    </Paper>
  );
}

export const BANNERS = [
  { cat: 'Saree', title: 'The Festive Saree Edit', sub: 'Bandhani, Patola and cotton sarees, up to 35% off', cta: 'Shop sarees', e: '🥻', c: ['#23306b', '#b8326e'] },
  { cat: 'Ready Made Dress', title: 'Ready to wear. Ready to go.', sub: 'Kurti sets and anarkali suits, sizes S to XXL', cta: 'Shop dresses', e: '👚', c: ['#134e4a', '#1f7a6d'] },
  { cat: 'Dress Material', title: 'Stitch it your way', sub: 'Ajrakh and embroidered 3-piece dress material', cta: 'Shop dress material', e: '🧵', c: ['#7f1d1d', '#1e3a8a'] },
  { cat: 'Bedsheet', title: 'Fresh bedsheets for every room', sub: 'Cotton bedsheets with matching pillow covers', cta: 'Shop bedsheets', e: '🛏️', c: ['#1e3a8a', '#4c1d95'] }
];

export function Banners() {
  const [i, setI] = useState(0); const nav = useNavigate();
  useEffect(() => { const t = setInterval(() => setI(x => (x + 1) % BANNERS.length), 5000); return () => clearInterval(t); }, []);
  return (
    <Box sx={{ position: 'relative', borderRadius: 5, overflow: 'hidden', height: { xs: 230, md: 340 }, color: '#fff' }}>
      {BANNERS.map((b, k) => (
        <Box key={b.cat} aria-hidden={k !== i} sx={{ position: 'absolute', inset: 0, opacity: k === i ? 1 : 0, pointerEvents: k === i ? 'auto' : 'none', transition: 'opacity .8s', display: 'flex', alignItems: 'center', px: { xs: 3, md: 8 },
          background: `radial-gradient(circle, #ffffff40 2px, transparent 2.5px) 0 0/26px 26px, linear-gradient(120deg, ${b.c[0]}, ${b.c[1]})` }}>
          <Box sx={{ maxWidth: { xs: '66%', md: '55%' }, zIndex: 1 }}>
            <Typography variant="h3" sx={{ fontSize: { xs: '1.55rem', md: '2.8rem' }, lineHeight: 1.1 }}>{b.title}</Typography>
            <Typography sx={{ my: 1.5, opacity: 0.92, fontSize: { xs: '.9rem', md: '1.1rem' } }}>{b.sub}</Typography>
            <Button variant="contained" color="warning" onClick={() => nav('/shop?cat=' + encodeURIComponent(b.cat))}>{b.cta}</Button>
          </Box>
          <Typography sx={{ position: 'absolute', right: { xs: 12, md: 90 }, bottom: { xs: 30, md: 40 }, fontSize: { xs: '6rem', md: '12rem' }, lineHeight: 1, filter: 'drop-shadow(0 12px 24px #0006)' }}>{b.e}</Typography>
        </Box>
      ))}
      <Box sx={{ position: 'absolute', bottom: 12, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 1, zIndex: 2 }}>
        {BANNERS.map((b, k) => <Box key={b.cat} component="button" aria-label={`Banner ${k + 1}`} onClick={() => setI(k)} sx={{ width: k === i ? 24 : 8, height: 8, border: 0, p: 0, borderRadius: 4, cursor: 'pointer', bgcolor: k === i ? 'warning.main' : '#ffffff99', transition: 'width .3s' }} />)}
      </Box>
    </Box>
  );
}

export function SectionHead({ cat, count }) {
  const nav = useNavigate(); const m = catOf(cat);
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, p: { xs: 2, md: 3 }, borderRadius: 4, color: '#fff', mb: 2, mt: 5,
      background: `radial-gradient(circle, #ffffff33 1.5px, transparent 2px) 0 0/18px 18px, linear-gradient(110deg, ${m.colors[0]}, ${m.colors[0]}dd 55%, ${m.colors[1]})` }}>
      <Typography sx={{ fontSize: { xs: '2.2rem', md: '3rem' } }}>{m.emoji}</Typography>
      <Box sx={{ flex: 1 }}>
        <Typography variant="h5" sx={{ fontSize: { xs: '1.2rem', md: '1.6rem' } }}>{cat}</Typography>
        <Typography sx={{ opacity: 0.9, fontSize: '.9rem' }}>{m.tag}</Typography>
      </Box>
      <Button variant="contained" color="inherit" sx={{ color: 'primary.main', bgcolor: '#fff' }} onClick={() => nav('/shop?cat=' + encodeURIComponent(cat))}>View all</Button>
    </Box>
  );
}

export function ProductCard({ p }) {
  const { wish, toggleWish, toast } = useApp(); const liked = wish.includes(p.id);
  return (
    <Card variant="outlined" sx={{ position: 'relative', borderRadius: 3, overflow: 'hidden', height: 1, transition: 'box-shadow .2s, transform .2s', '&:hover': { boxShadow: '0 10px 28px rgba(35,48,107,.18)', transform: 'translateY(-3px)' } }}>
      <CardActionArea component={Link} to={`/product/${p.id}`} sx={{ height: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch', justifyContent: 'flex-start' }}>
        <Pic p={p} />
        <Box sx={{ p: 1.5 }}>
          <Typography variant="caption" color="text.secondary">{p.category}</Typography>
          <Typography sx={{ fontWeight: 500, lineHeight: 1.3, minHeight: '2.6em', mb: 0.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{p.name}</Typography>
          <PriceTag p={p} />
        </Box>
      </CardActionArea>
      <IconButton size="small" aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'} onClick={() => { toggleWish(p.id); toast(liked ? 'Removed from wishlist' : 'Saved to wishlist'); }}
        sx={{ position: 'absolute', top: 8, right: 8, bgcolor: 'rgba(255,255,255,.92)', color: 'secondary.main', '&:hover': { bgcolor: '#fff' } }}>
        {liked ? <FavoriteRounded fontSize="small" /> : <FavoriteBorderRounded fontSize="small" />}
      </IconButton>
    </Card>
  );
}

export const ProductRow = ({ list }) => (
  <Box sx={{ display: 'flex', gap: 2, overflowX: 'auto', pb: 1.5, scrollSnapType: 'x proximity', scrollbarWidth: 'thin' }}>
    {list.map(p => <Box key={p.id} sx={{ flex: '0 0 auto', width: { xs: 160, sm: 200, md: 220 }, scrollSnapAlign: 'start' }}><ProductCard p={p} /></Box>)}
  </Box>
);

export const ProductGrid = ({ list }) => (
  <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: 'repeat(2,minmax(0,1fr))', sm: 'repeat(3,minmax(0,1fr))', md: 'repeat(4,minmax(0,1fr))' } }}>
    {list.map(p => <ProductCard key={p.id} p={p} />)}
  </Box>
);

export function Footer() {
  const col = { display: 'grid', gap: 0.8, alignContent: 'start' };
  const lk = { color: '#dfe3f7', textDecoration: 'none', '&:hover': { color: '#e0a526' } };
  return (
    <Box component="footer" sx={{ bgcolor: 'primary.main', color: '#dfe3f7', mt: 7, pt: 5, pb: 16 }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: 'minmax(0,1fr)', md: '1.4fr 1fr 1fr' } }}>
          <Box sx={col}><Typography variant="h5" sx={{ color: '#fff' }}>Kachhi<span style={{ color: '#e0a526' }}>Design</span></Typography>
            <Typography sx={{ maxWidth: 340, opacity: 0.85 }}>Sarees, ready-made dresses, dress material, gowns and bedsheets, delivered to your door by our own shop.</Typography></Box>
          <Box sx={col}><Typography sx={{ fontWeight: 700, color: '#fff' }}>Shop</Typography>{CATS.map(c => <Typography key={c.name} component={Link} to={'/shop?cat=' + encodeURIComponent(c.name)} sx={lk}>{c.name}</Typography>)}</Box>
          <Box sx={col}><Typography sx={{ fontWeight: 700, color: '#fff' }}>Help</Typography>
            <Typography>Delivery by our shop, flat ₹100</Typography><Typography>Online payment only</Typography>
            <Typography>{SHOP.phone}</Typography><Typography>{SHOP.address}</Typography><Typography>{SHOP.hours}</Typography></Box>
        </Box>
        <Typography variant="caption" sx={{ display: 'block', textAlign: 'center', mt: 4, opacity: 0.7 }}>© {new Date().getFullYear()} KachhiDesign. All rights reserved.</Typography>
      </Container>
    </Box>
  );
}

export class ErrorBoundary extends Component {
  state = { e: null };
  static getDerivedStateFromError(e) { return { e }; }
  componentDidCatch(e) { console.error(e); }
  render() {
    if (!this.state.e) return this.props.children;
    return <Box sx={{ textAlign: 'center', py: 10 }}><Typography variant="h5" sx={{ mb: 1 }}>Something went wrong on this page</Typography><Typography color="text.secondary" sx={{ mb: 3 }}>Please try again.</Typography>
      <Button variant="contained" onClick={() => this.setState({ e: null })} sx={{ mr: 1 }}>Try again</Button><Button variant="outlined" href="/">Go to home</Button></Box>;
  }
}
