import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { routes } from './routes/route';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import ScrollToTop from './components/ScrollToTop';

function App() {
  const theme = createTheme({
    palette: {
      primary: { main: '#2563eb', light: '#60a5fa', dark: '#1d4ed8' },
      secondary: { main: '#f97316', light: '#fb923c', dark: '#ea580c' },
      background: { default: '#f8fafc', paper: '#ffffff' },
      text: { primary: '#0f172a', secondary: '#64748b' },
    },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      h1: { fontWeight: 800, letterSpacing: '-0.02em' },
      h2: { fontWeight: 700, letterSpacing: '-0.01em' },
      h3: { fontWeight: 700 },
      h4: { fontWeight: 700 },
      h5: { fontWeight: 600 },
      h6: { fontWeight: 600 },
      button: { textTransform: 'none', fontWeight: 600 },
    },
    shape: { borderRadius: 12 },
    components: {
      MuiCard: {
        styleOverrides: { root: { borderRadius: 16, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' } },
      },
      MuiChip: {
        styleOverrides: { root: { fontWeight: 600 } },
      },
    },
  });

  return (
    <>
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path={routes.HOME_ENDPOINT} element={<Home/>}/>
          <Route path={routes.PRODUCT_DETAILS_ENDPOINT()} element={<ProductDetails/>}/>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
      
    </>
  )
}

export default App
