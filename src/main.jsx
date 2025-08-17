import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import App from './App';
import theme from './theme';
import LoginPage from './pages/LoginPage';
import LandingPage from './pages/LandingPage';
import Portefeuilles from './pages/Portefeuilles';
import Watchlists from './pages/Watchlists';
import Screener from './pages/Screener';
import Outils from './pages/Outils';
import { AuthProvider } from './context/authContext.jsx';
import { GoogleOAuthProvider } from '@react-oauth/google';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId="733111721028-20nl8qk6jdh2qjhk7kf3r32kdaveanll.apps.googleusercontent.com"> {/* Déplacé ici */}
      <AuthProvider>
        <ThemeProvider theme={theme}>
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/*" element={<App />} />
            </Routes>
          </BrowserRouter>
        </ThemeProvider>
      </AuthProvider>
    </GoogleOAuthProvider>
  </React.StrictMode>
);