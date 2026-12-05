import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Alert, Box, CircularProgress, Container } from '@mui/material';
import { Dock, ErrorBoundary, Footer, Header } from './components';
import { Account, Cart, Checkout, Home, Orders, Pay, Product, Shop, Success, Wishlist } from './pages';
import { useApp } from './lib';

function ScrollTop() { const { pathname } = useLocation(); useEffect(() => { window.scrollTo(0, 0); }, [pathname]); return null; }

export default function App() {
  const { products, error } = useApp(); const { pathname } = useLocation();
  return (
    <Box sx={{ minHeight: '100vh', overflowX: 'clip' }}>
      <Header /><ScrollTop />
      <Container maxWidth="lg" sx={{ pt: 3, minHeight: '70vh' }}>
        {error ? <Alert severity="error">Could not reach the server. Make sure the backend is running (npm start in the backend folder).</Alert>
          : !products ? <Box sx={{ display: 'grid', placeItems: 'center', py: 12 }}><CircularProgress /></Box>
          : <ErrorBoundary key={pathname}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:id" element={<Product />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/pay/:id" element={<Pay />} />
                <Route path="/success/:id" element={<Success />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/account" element={<Account />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </ErrorBoundary>}
      </Container>
      <Footer /><Dock />
    </Box>
  );
}
