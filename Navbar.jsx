import React, { useContext } from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  IconButton,
  Container,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {
  Moon,
  Sun,
  FileText,
  Plus,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { ThemeContext } from './ThemeContext';

function Navbar({ onNavigate }) {
  const { mode, toggleTheme } = useContext(ThemeContext);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const navItems = [
    { label: 'Dashboard', id: 'dashboard' },
  ];

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: mode === 'light' ? 'rgba(255, 255, 255, 0.9)' : 'rgba(30, 41, 59, 0.9)',
        backdropFilter: 'blur(10px)',
        borderBottom: `1px solid ${mode === 'light' ? '#e5e7eb' : '#334155'}`,
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 2 }}>
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
            onClick={() => onNavigate('dashboard')}
          >
            <Box
              sx={{
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                borderRadius: '0.5rem',
                padding: '0.5rem',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <FileText size={24} color="white" />
            </Box>
            {!isMobile && (
              <Box>
                <Box
                  sx={{
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  DocScribe
                </Box>
              </Box>
            )}
          </motion.div>

          {/* Navigation */}
          <Box sx={{ flex: 1, display: 'flex', gap: 1, ml: 4 }}>
            {navItems.map((item) => (
              <motion.div key={item.id} whileHover={{ y: -2 }}>
                <Button
                  color="inherit"
                  onClick={() => onNavigate(item.id)}
                  sx={{
                    textTransform: 'none',
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    color: mode === 'light' ? '#1f2937' : '#f1f5f9',
                    '&:hover': {
                      backgroundColor: mode === 'light' ? '#f3f4f6' : '#1e293b',
                    },
                  }}
                >
                  {item.label}
                </Button>
              </motion.div>
            ))}
          </Box>

          {/* Actions */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <IconButton
                onClick={toggleTheme}
                size="small"
                sx={{
                  color: mode === 'light' ? '#1f2937' : '#f1f5f9',
                  '&:hover': {
                    backgroundColor: mode === 'light' ? '#f3f4f6' : '#1e293b',
                  },
                }}
              >
                {mode === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </IconButton>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="contained"
                startIcon={<Plus size={18} />}
                onClick={() => onNavigate('editor')}
                sx={{
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  px: isMobile ? 1.5 : 2.5,
                  borderRadius: '0.5rem',
                }}
              >
                {!isMobile && 'New Document'}
              </Button>
            </motion.div>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;
