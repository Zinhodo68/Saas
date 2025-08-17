// src/theme.js
import { createTheme } from '@mui/material/styles';

export default function getTheme(darkMode) {
  return createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      ...(darkMode ? {
        primary: { main: '#90caf9' },
        secondary: { main: '#f48fb1' },
        background: { default: '#0F172A', paper: '#1e1e1e' },
        text: { primary: '#ffffff', secondary: '#bbbbbb' },
        header: { background: '#1E293B' },
        searchbar: { background: '#323C4C', border: '#4B5E7A', hoverBorder: '#5D728F', focusedBorder: '#6A82A6' },
        card: {
          background: '#1E293B',
          border: '#334155',
          title: '#D1D5DB',
          value: '#FFFFFF',
          variation: '#9CA3AF', // Par défaut, sera surchargé par la logique conditionnelle
          variationPositive: '#22C55E', // Vert pour positif
          variationNegative: '#EF4444', // Rouge pour négatif
        },
      } : {
        primary: { main: '#1976d2' },
        secondary: { main: '#dc004e' },
        background: { default: '#f5f5f5', paper: '#ffffff' },
        text: { primary: '#000000', secondary: '#555555' },
        header: { background: '#1E293B' },
        searchbar: { background: 'transparent', border: 'rgba(0, 0, 0, 0.23)', hoverBorder: 'rgba(0, 0, 0, 0.23)', focusedBorder: 'rgba(0, 0, 0, 0.23)' },
        card: {
          background: '#FFFFFF',
          border: '#E5E7EB',
          title: '#6B7280',
          value: '#1F2937',
          variation: '#4B5563',
          variationPositive: '#10B981',
          variationNegative: '#DC2626',
        },
      }),
    },
    components: {
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            width: '100%',
            border: (theme) => `1px solid ${theme.palette.card.border} !important`, // Force le liseré
            backgroundColor: (theme) => `${theme.palette.card.background} !important`, // Force le fond
          },
        },
      },
      MuiCardContent: {
        styleOverrides: {
          root: {
            '&:last-child': {
              paddingBottom: '16px',
            },
          },
        },
      },
    },
  });
}