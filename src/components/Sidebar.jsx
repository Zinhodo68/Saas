import React, { useState, useEffect } from 'react';
import { Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography, Box } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { useGoogleLogin, googleLogout } from '@react-oauth/google';
import { useNavigate } from 'react-router-dom';
import ShowChartIcon from '@mui/icons-material/ShowChart';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import VisibilityIcon from '@mui/icons-material/Visibility';
import FilterListIcon from '@mui/icons-material/FilterList';
import BuildIcon from '@mui/icons-material/Build';
import LoginIcon from '@mui/icons-material/Login';
import LogoutIcon from '@mui/icons-material/Logout';

const Sidebar = () => {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedItem, setSelectedItem] = useState(location.pathname);

  useEffect(() => {
    setSelectedItem(location.pathname);
  }, [location.pathname]);

  const login = useGoogleLogin({
    onSuccess: (codeResponse) => {
      fetch('https://www.googleapis.com/userinfo/v2/me', {
        headers: {
          Authorization: `Bearer ${codeResponse.access_token}`,
        },
      })
        .then((res) => res.json())
        .then((data) => {
          setUser(data);
          navigate('/');
        })
        .catch((error) => console.error('Erreur lors de la récupération des infos:', error));
    },
    onError: (error) => console.error('Erreur de login:', error),
  });

  const handleLogout = () => {
    googleLogout();
    setUser(null);
    navigate('/login');
  };

  const menuItems = [
    { path: '/portefeuilles', icon: <AccountBalanceWalletIcon />, text: 'PORTEFEUILLES' },
    { path: '/watchlists', icon: <VisibilityIcon />, text: 'WATCHLISTS' },
    { path: '/screener', icon: <FilterListIcon />, text: 'SCREENER' },
    { path: '/outils', icon: <BuildIcon />, text: 'OUTILS' },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 240,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 240,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          height: '100vh',
          backgroundColor: (theme) => theme.palette.background.default, // Utilise la couleur définie dans theme.js
        },
      }}
    >
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <List>
          <ListItem disablePadding>
            <ListItemButton
              component={Link}
              to="/"
              sx={{
                '&:focus': {
                  outline: 'none',
                  boxShadow: 'none',
                },
                '&:hover': {
                  backgroundColor: 'transparent',
                },
              }}
            >
              <ListItemIcon>
                <ShowChartIcon />
              </ListItemIcon>
              <Typography variant="h5">
                INVEST
              </Typography>
            </ListItemButton>
          </ListItem>
          
          <Box sx={{ my: 8 }} />
          {menuItems.map((item) => (
            <ListItem
              key={item.path}
              disablePadding
              sx={{
                '&:hover .MuiListItemButton-root': {
                  backgroundColor: (theme) => theme.palette.mode === 'dark' ? '#404040' : '#e0e0e0', // Gris personnalisé
                  borderRadius: '8px',
                },
                ...(selectedItem === item.path && {
                  '& .MuiListItemButton-root': {
                    backgroundColor: '#4caf50',
                    color: '#ffffff',
                    '&:hover': {
                      backgroundColor: '#45a049',
                      borderRadius: '8px',
                    },
                  },
                }),
              }}
            >
              <ListItemButton
                component={Link}
                to={item.path}
                onClick={() => setSelectedItem(item.path)}
                sx={{
                  borderRadius: '8px',
                }}
              >
                <ListItemIcon sx={{ color: selectedItem === item.path ? '#ffffff' : 'inherit' }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Box sx={{ flexGrow: 1 }} />
      </Box>
      <List sx={{ mb: 1 }}>
        {user && (
          <ListItem>
            <Typography variant="body2" sx={{ color: 'text.secondary', pl: 2 }}>
              Connecté en tant que {user.name}
            </Typography>
          </ListItem>
        )}
        {user ? (
          <ListItem disablePadding>
            <ListItemButton onClick={handleLogout} sx={{ py: 0.5 }}>
              <ListItemIcon>
                <LogoutIcon />
              </ListItemIcon>
              <ListItemText primary="Déconnexion" />
            </ListItemButton>
          </ListItem>
        ) : (
          <ListItem disablePadding>
            <ListItemButton onClick={() => login()} sx={{ py: 0.5 }}>
              <ListItemIcon>
                <LoginIcon />
              </ListItemIcon>
              <ListItemText primary="Connexion" />
            </ListItemButton>
          </ListItem>
        )}
      </List>
    </Drawer>
  );
};

export default Sidebar;