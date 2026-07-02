import React from 'react';
import { Box, Card, CardContent, Typography, Button } from '@mui/material';
import { FileText, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

function EmptyState({ onCreateNew }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card sx={{ textAlign: 'center', py: 6 }}>
        <CardContent>
          <FileText size={64} style={{ margin: '0 auto 24px', opacity: 0.3 }} />
          <Typography variant="h5" sx={{ mb: 1 }}>
            No documents yet
          </Typography>
          <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
            Create your first OCR document by uploading images and extracting text
          </Typography>
          <Button
            variant="contained"
            startIcon={<Plus size={18} />}
            onClick={onCreateNew}
          >
            Create Document
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default EmptyState;
