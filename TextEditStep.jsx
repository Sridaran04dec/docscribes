import React from 'react';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Typography,
  Paper,
  Button,
  Chip,
} from '@mui/material';
import { Copy, FileText } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

function TextEditStep({ title, text, onTitleChange, onTextChange }) {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('Text copied to clipboard');
    } catch (error) {
      toast.error('Failed to copy');
    }
  };

  const wordCount = text.split(/\s+/).filter(w => w.length > 0).length;
  const charCount = text.length;

  return (
    <Box>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Document Details
            </Typography>

            <TextField
              fullWidth
              label="Document Title"
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
              placeholder="e.g., Invoice 2024, Meeting Notes"
              variant="outlined"
              size="small"
              sx={{ mb: 2 }}
            />

            <Typography variant="caption" color="textSecondary">
              Give your document a meaningful title for easy identification
            </Typography>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">
                Extracted Text
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Chip
                  icon={<FileText size={16} />}
                  label={`${wordCount} words`}
                  size="small"
                  variant="outlined"
                />
                <Chip
                  label={`${charCount} chars`}
                  size="small"
                  variant="outlined"
                />
                <Button
                  size="small"
                  startIcon={<Copy size={16} />}
                  onClick={handleCopy}
                  variant="outlined"
                >
                  Copy
                </Button>
              </Box>
            </Box>

            {/* Text Editor */}
            <TextField
              fullWidth
              multiline
              rows={15}
              value={text}
              onChange={(e) => onTextChange(e.target.value)}
              variant="outlined"
              placeholder="Extracted text will appear here..."
              sx={{
                '& .MuiOutlinedInput-root': {
                  fontFamily: '"Fira Code", monospace',
                  fontSize: '0.875rem',
                },
              }}
            />

            <Typography variant="caption" color="textSecondary" sx={{ mt: 2, display: 'block' }}>
              ✓ You can edit the text above to correct any OCR errors
            </Typography>
          </CardContent>
        </Card>
      </motion.div>
    </Box>
  );
}

export default TextEditStep;
