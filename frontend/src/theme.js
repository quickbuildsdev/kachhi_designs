import { createTheme } from '@mui/material';
const serif = 'Fraunces, Georgia, serif';
export default createTheme({
  palette: { primary: { main: '#23306b' }, secondary: { main: '#b8326e' }, warning: { main: '#e0a526' }, success: { main: '#1f7a4d' }, background: { default: '#faf8f5' }, text: { primary: '#1a1c2e', secondary: '#6b6f85' } },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: 'Hind, system-ui, sans-serif',
    h1: { fontFamily: serif, fontWeight: 700 }, h2: { fontFamily: serif, fontWeight: 700 }, h3: { fontFamily: serif, fontWeight: 700 },
    h4: { fontFamily: serif, fontWeight: 700 }, h5: { fontFamily: serif, fontWeight: 700 }, h6: { fontFamily: serif, fontWeight: 700 },
    button: { textTransform: 'none', fontWeight: 600 }
  },
  components: { MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { borderRadius: 12, padding: '10px 22px' } } } }
});
