import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Grid,
  TextField,
  Button,
  Card,
  CardContent,
  CardActions,
  Typography,
  Chip,
  CircularProgress,
  Menu,
  MenuItem,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  InputAdornment,
} from '@mui/material';
import {
  Search,
  MoreVertical,
  Download,
  Trash2,
  Copy,
  Heart,
  Share2,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import useSupabaseDB from './useSupabaseDB';
import EmptyState from './EmptyState';
import LoadingSkeleton from './LoadingSkeleton';

function Dashboard({ onNavigate }) {
  const [pdfs, setPdfs] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('created_at');
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedPDF, setSelectedPDF] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const db = useSupabaseDB();

  useEffect(() => {
    loadPDFs();
  }, [sortBy]);

  const loadPDFs = async () => {
    try {
      const result = await db.getList({ sortBy, order: 'desc', limit: 50 });
      setPdfs(result || []);
    } catch (error) {
      toast.error('Failed to load documents');
    }
  };

  const handleSearch = async (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      try {
        const results = await db.search(query);
        setPdfs(results);
      } catch (error) {
        toast.error('Search failed');
      }
    } else {
      loadPDFs();
    }
  };

  const handleMenuClick = (e, pdf) => {
    setAnchorEl(e.currentTarget);
    setSelectedPDF(pdf);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleFavorite = async () => {
    if (!selectedPDF) return;

    try {
      await db.update(selectedPDF.id, {
        is_favorite: !selectedPDF.is_favorite,
      });

      setPdfs(pdfs.map(p =>
        p.id === selectedPDF.id ? { ...p, is_favorite: !p.is_favorite } : p
      ));

      toast.success(selectedPDF.is_favorite ? 'Removed from favorites' : 'Added to favorites');
      handleMenuClose();
    } catch (error) {
      toast.error('Failed to update favorite');
    }
  };

  const handleDownload = async () => {
    if (!selectedPDF?.pdf_url) {
      toast.error('PDF not available');
      return;
    }

    try {
      const response = await fetch(selectedPDF.pdf_url);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${selectedPDF.title}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      toast.success('Downloaded successfully');
      handleMenuClose();
    } catch (error) {
      toast.error('Download failed');
    }
  };

  const handleShare = async () => {
    if (!selectedPDF?.pdf_url) {
      toast.error('PDF not available');
      return;
    }

    try {
      if (navigator.share) {
        const response = await fetch(selectedPDF.pdf_url);
        const blob = await response.blob();
        const file = new File([blob], `${selectedPDF.title}.pdf`, { type: 'application/pdf' });

        await navigator.share({
          files: [file],
          title: selectedPDF.title,
          text: 'Check out my OCR PDF document',
        });

        toast.success('Shared successfully');
      } else {
        // Fallback: Copy link to clipboard
        await navigator.clipboard.writeText(selectedPDF.pdf_url);
        toast.success('Link copied to clipboard');
      }
      handleMenuClose();
    } catch (error) {
      if (error.name !== 'AbortError') {
        toast.error('Share failed');
      }
    }
  };

  const handleDuplicate = async () => {
    if (!selectedPDF) return;

    try {
      const { duplicatePDF } = await import('./supabase');
      const duplicated = await duplicatePDF(selectedPDF.id);
      setPdfs([duplicated, ...pdfs]);
      toast.success('Document duplicated');
      handleMenuClose();
    } catch (error) {
      toast.error('Failed to duplicate');
    }
  };

  const handleDelete = () => {
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!selectedPDF) return;

    try {
      setDeletingId(selectedPDF.id);
      await db.remove(selectedPDF.id);
      setPdfs(pdfs.filter(p => p.id !== selectedPDF.id));
      toast.success('Document deleted');
      setDeleteDialogOpen(false);
      handleMenuClose();
    } catch (error) {
      toast.error('Failed to delete');
    } finally {
      setDeletingId(null);
    }
  };

  const handleRename = () => {
    // Open rename dialog - would need a separate component
    toast.info('Rename feature coming soon');
    handleMenuClose();
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Box sx={{ mb: 4 }}>
          <Typography variant="h1" sx={{ mb: 2 }}>
            Documents
          </Typography>
          <Typography variant="body1" color="textSecondary">
            Manage and organize your OCR-processed documents
          </Typography>
        </Box>
      </motion.div>

      {/* Search and Filter */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        <Box sx={{ mb: 4, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <TextField
            placeholder="Search documents..."
            startAdornment={<InputAdornment position="start"><Search size={18} style={{ marginRight: 8 }} /></InputAdornment>}
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            sx={{
              flex: 1,
              minWidth: 250,
              '& .MuiOutlinedInput-root': {
                borderRadius: '0.5rem',
              },
            }}
            size="small"
          />
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              variant={sortBy === 'created_at' ? 'contained' : 'outlined'}
              onClick={() => setSortBy('created_at')}
              size="small"
            >
              Recent
            </Button>
            <Button
              variant={sortBy === 'title' ? 'contained' : 'outlined'}
              onClick={() => setSortBy('title')}
              size="small"
            >
              Name
            </Button>
          </Box>
        </Box>
      </motion.div>

      {/* PDF Grid */}
      {db.loading && !pdfs.length ? (
        <LoadingSkeleton count={6} />
      ) : pdfs.length === 0 ? (
        <EmptyState />
      ) : (
        <Grid container spacing={3}>
          {pdfs.map((pdf, index) => (
            <Grid item xs={12} sm={6} md={4} key={pdf.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ y: -5 }}
              >
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    '&:hover': {
                      boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                    },
                  }}
                  onClick={() => onNavigate('editor', pdf)}
                >
                  <CardContent sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                      <Typography variant="h6" sx={{ flex: 1, wordBreak: 'break-word' }}>
                        {pdf.title}
                      </Typography>
                      {pdf.is_favorite && <Heart size={20} fill="currentColor" color="#8b5cf6" />}
                    </Box>

                    <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                      {formatDate(pdf.created_at)}
                    </Typography>

                    {pdf.tags && pdf.tags.length > 0 && (
                      <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                        {pdf.tags.slice(0, 3).map((tag) => (
                          <Chip key={tag} label={tag} size="small" />
                        ))}
                      </Box>
                    )}

                    <Typography variant="body2" color="textSecondary" sx={{ mt: 2 }}>
                      {pdf.page_count || 1} page{(pdf.page_count || 1) > 1 ? 's' : ''}
                    </Typography>
                  </CardContent>

                  <CardActions sx={{ justifyContent: 'space-between' }}>
                    <Button size="small" onClick={() => onNavigate('editor', pdf)}>
                      View
                    </Button>
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleMenuClick(e, pdf);
                      }}
                    >
                      <MoreVertical size={18} />
                    </IconButton>
                  </CardActions>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Context Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleFavorite}>
          <Heart size={18} style={{ marginRight: 12 }} />
          {selectedPDF?.is_favorite ? 'Remove favorite' : 'Add favorite'}
        </MenuItem>
        <MenuItem onClick={handleDownload}>
          <Download size={18} style={{ marginRight: 12 }} />
          Download
        </MenuItem>
        <MenuItem onClick={handleShare}>
          <Share2 size={18} style={{ marginRight: 12 }} />
          Share
        </MenuItem>
        <MenuItem onClick={handleDuplicate}>
          <Copy size={18} style={{ marginRight: 12 }} />
          Duplicate
        </MenuItem>
        <MenuItem onClick={handleRename}>
          Edit Name
        </MenuItem>
        <MenuItem onClick={() => { handleDelete(); handleMenuClose(); }} sx={{ color: 'error.main' }}>
          <Trash2 size={18} style={{ marginRight: 12 }} />
          Delete
        </MenuItem>
      </Menu>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Delete Document?</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete "{selectedPDF?.title}"? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={confirmDelete}
            color="error"
            variant="contained"
            disabled={deletingId === selectedPDF?.id}
          >
            {deletingId === selectedPDF?.id ? <CircularProgress size={24} /> : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

export default Dashboard;
