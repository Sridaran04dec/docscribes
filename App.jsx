import React, { useState, useMemo } from 'react';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import { Toaster } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './Navbar';
import Dashboard from './Dashboard';
import OCREditor from './OCREditor';
import { ThemeContext } from './ThemeContext';
import { AuthContext } from './AuthContext';
import useLocalStorage from './useLocalStorage';
import useSupabaseInit from './useSupabaseInit';

function App() {
  const [mode, setMode] = useLocalStorage('theme-mode', 'light');
  const [currentUser, setCurrentUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedPDF, setSelectedPDF] = useState(null);

  useSupabaseInit((user) => setCurrentUser(user));

  const theme = useMemo(() => createTheme({
    palette: {
      mode,
      ...(mode === 'light' ? {
        primary: { main: '#6366f1', light: '#818cf8', dark: '#4f46e5' },
        secondary: { main: '#8b5cf6', light: '#a78bfa', dark: '#7c3aed' },
        background: { default: '#f8f9fb', paper: '#ffffff' },
        text: { primary: '#1f2937', secondary: '#6b7280' },
        divider: '#e5e7eb',
      } : {
        primary: { main: '#818cf8', light: '#a5b4fc', dark: '#6366f1' },
        secondary: { main: '#a78bfa', light: '#c4b5fd', dark: '#8b5cf6' },
        background: { default: '#0f172a', paper: '#1e293b' },
        text: { primary: '#f1f5f9', secondary: '#cbd5e1' },
        divider: '#334155',
      }),
      action: {
        hover: mode === 'light' ? '#f3f4f6' : '#1e293b',
        selected: mode === 'light' ? '#ede9fe' : '#3730a3',
      },
    },
    typography: {
      fontFamily: '"Inter", "Segoe UI", "Roboto", sans-serif',
      h1: { fontSize: '2.5rem', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.2 },
      h2: { fontSize: '2rem', fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.3 },
      h3: { fontSize: '1.5rem', fontWeight: 600, lineHeight: 1.4 },
      h4: { fontSize: '1.25rem', fontWeight: 600, lineHeight: 1.4 },
      h5: { fontSize: '1.125rem', fontWeight: 600 },
      h6: { fontSize: '1rem', fontWeight: 600 },
      body1: { fontSize: '1rem', lineHeight: 1.6, fontWeight: 400 },
      body2: { fontSize: '0.875rem', lineHeight: 1.5, fontWeight: 400 },
      button: { textTransform: 'none', fontWeight: 500, fontSize: '0.95rem' },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: '0.5rem',
            transition: 'all 0.2s ease',
            '&:hover': { transform: 'translateY(-1px)' },
          },
          contained: { boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: '0.75rem',
            border: `1px solid ${mode === 'light' ? '#e5e7eb' : '#334155'}`,
            transition: 'all 0.2s ease',
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: { '& .MuiOutlinedInput-root': { borderRadius: '0.5rem' } },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: { borderRadius: '0.375rem' },
        },
      },
    },
  }), [mode]);

  const toggleTheme = () => setMode(mode === 'light' ? 'dark' : 'light');

  const handleNavigate = (page, data = null) => {
    setCurrentPage(page);
    if (data) setSelectedPDF(data);
  };

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      <AuthContext.Provider value={{ currentUser, setCurrentUser }}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Navbar onNavigate={handleNavigate} />
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {currentPage === 'dashboard' && <Dashboard onNavigate={handleNavigate} />}
              {currentPage === 'editor' && <OCREditor selectedPDF={selectedPDF} onNavigate={handleNavigate} />}
            </motion.div>
          </AnimatePresence>
          <Toaster position="bottom-right" theme={mode} />
        </ThemeProvider>
      </AuthContext.Provider>
    </ThemeContext.Provider>
  );
}

export default App;
