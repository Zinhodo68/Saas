import React from 'react';
import { AppBar, Toolbar, TextField, Switch, Box } from '@mui/material';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import Brightness4Icon from '@mui/icons-material/Brightness4';

const Header = ({ darkMode, setDarkMode }) => {
  const headerBackground = document.documentElement.style.getPropertyValue('--header-background') || '#1E293B';
  console.log('Theme header background:', headerBackground);
  return (
    <AppBar
      position="static"
      sx={{
        background: `${headerBackground} !important`,
        backgroundImage: 'none !important',
      }}
    >
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box sx={{ width: '50%', mx: 'auto' }}>
          <TextField
            size="small"
            variant="outlined"
            placeholder="Chercher des actions ou fonds..."
            fullWidth
            sx={(theme) => ({
              '& .MuiOutlinedInput-root': {
                backgroundColor: theme.palette.searchbar.background,
                '& fieldset': {
                  borderColor: theme.palette.searchbar.border,
                },
                '&:hover fieldset': {
                  borderColor: theme.palette.searchbar.hoverBorder,
                },
                '&.Mui-focused fieldset': {
                  borderColor: theme.palette.searchbar.focusedBorder,
                },
              },
            })}
          />
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
          <Switch checked={darkMode} onChange={() => setDarkMode(!darkMode)} />
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;