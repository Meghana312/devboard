import React from 'react';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import App from './App';

const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#1a1a2e',
      paper: '#16213e',
    },
    primary: {
      main: '#b19cd9', // light lavender
      light: '#d4b3e5',
      dark: '#9b7ab8',
    },
    secondary: {
      main: '#ffd700', // yellow
      light: '#ffed4e',
      dark: '#d4a900',
    },
    success: {
      main: '#90ee90', // light green
      light: '#a8f5a8',
      dark: '#6bc76b',
    },
    error: {
      main: '#ff6b6b',
      light: '#ff8787',
      dark: '#d63031',
    },
    info: {
      main: '#87ceeb', // sky blue
    },
    text: {
      primary: '#e8e8e8',
      secondary: '#b8b8b8',
    },
    divider: '#404066',
  },
  typography: {
    fontFamily: '"Times New Roman", "Dongle", serif',
    fontSize: 14,
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
      letterSpacing: '-0.5px',
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 700,
      letterSpacing: '-0.5px',
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 700,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 700,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 600,
    },
    h6: {
      fontSize: '1.1rem',
      fontWeight: 700,
      color: '#d4b3e5',
      letterSpacing: '0.5px',
    },
    subtitle1: {
      fontSize: '1rem',
      fontWeight: 600,
      color: '#d4b3e5',
      letterSpacing: '0.3px',
    },
    subtitle2: {
      fontSize: '0.95rem',
      fontWeight: 600,
      color: '#d4b3e5',
    },
    body1: {
      fontSize: '0.95rem',
      fontWeight: 400,
      lineHeight: 1.6,
    },
    body2: {
      fontSize: '0.9rem',
      fontWeight: 500,
      lineHeight: 1.5,
    },
    button: {
      fontSize: '0.95rem',
      fontWeight: 600,
      textTransform: 'none',
      letterSpacing: '0.3px',
    },
    caption: {
      fontSize: '0.8rem',
      fontWeight: 500,
    },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#0f1419',
          backgroundImage: 'linear-gradient(to right, #0f1419, #1a1a3a)',
          boxShadow: '0 4px 12px rgba(177, 156, 217, 0.15)',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: '#16213e',
          borderRight: '1px solid #404066',
          backgroundImage: 'linear-gradient(to bottom, #16213e, #0f1419)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#16213e',
          border: '1px solid #404066',
          borderRadius: '8px',
          transition: 'all 0.3s ease',
          '&:hover': {
            borderColor: '#b19cd9',
            boxShadow: '0 8px 16px rgba(177, 156, 217, 0.2)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: '#16213e',
          border: '1px solid #404066',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        contained: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: '6px',
        },
        containedPrimary: {
          background: 'linear-gradient(to right, #b19cd9, #d4b3e5)',
          color: '#1a1a2e',
          '&:hover': {
            background: 'linear-gradient(to right, #9b7ab8, #b19cd9)',
          },
        },
        containedSecondary: {
          background: 'linear-gradient(to right, #ffd700, #ffed4e)',
          color: '#1a1a2e',
          '&:hover': {
            background: 'linear-gradient(to right, #d4a900, #ffd700)',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: '4px',
          fontWeight: 500,
        },
        outlined: {
          borderColor: '#b19cd9',
          color: '#d4b3e5',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            color: '#e8e8e8',
            '& fieldset': {
              borderColor: '#404066',
            },
            '&:hover fieldset': {
              borderColor: '#b19cd9',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#d4b3e5',
            },
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          color: '#e8e8e8',
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          '&:hover': {
            backgroundColor: 'rgba(177, 156, 217, 0.1)',
          },
          '&.Mui-selected': {
            backgroundColor: 'rgba(177, 156, 217, 0.2)',
            color: '#d4b3e5',
          },
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundColor: '#16213e',
          backgroundImage: 'linear-gradient(to bottom, #16213e, #0f1419)',
          border: '1px solid #404066',
        },
      },
    },
  },
});

const Root: React.FC = () => {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <App />
      </ThemeProvider>
    </Provider>
  );
};

export default Root;
