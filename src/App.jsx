import React, { useState } from 'react';
import { Outlet, Navigate, Routes, Route } from 'react-router-dom';
import { CssBaseline, Box, ThemeProvider } from '@mui/material';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import { useAuth } from './context/useAuth';
import LandingPage from './pages/LandingPage';
import Portefeuilles from './pages/Portefeuilles';
import Watchlists from './pages/Watchlists';
import Screener from './pages/Screener';
import Outils from './pages/Outils';
import getTheme from './theme';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const { user } = useAuth();

  const theme = getTheme(darkMode);

  const ProtectedRoute = ({ children }) => {
    if (!user) {
      return <Navigate to="/login" replace />;
    }
    return children;
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          '& .MuiAppBar-root': {
            backgroundColor: '#1E293B !important', // Force la couleur globalement
          },
        }}
      >
        <ProtectedRoute>
          <Box sx={{ display: 'flex' }}>
            <Sidebar />
            <Box component="main" sx={{ flexGrow: 1 }}>
              <Header darkMode={darkMode} setDarkMode={setDarkMode} />
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/portefeuilles" element={<Portefeuilles />} />
                <Route path="/watchlists" element={<Watchlists />} />
                <Route path="/screener" element={<Screener />} />
                <Route path="/outils" element={<Outils />} />
              </Routes>
            </Box>
          </Box>
        </ProtectedRoute>
      </Box>
    </ThemeProvider>
  );
}

export default App;