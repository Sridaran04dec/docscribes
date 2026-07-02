import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Alert,
  CircularProgress,
} from '@mui/material';
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

function TextExtractionStep({ progress, loading, error }) {
  return (
    <Box>
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card>
          <CardContent sx={{ py: 6 }}>
            <Box sx={{ textAlign: 'center' }}>
              {loading ? (
                <>
                  <CircularProgress size={80} sx={{ mb: 3 }} />
                  <Typography variant="h5" sx={{ mb: 2 }}>
                    Extracting Text from Images
                  </Typography>
                  <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
                    Using advanced OCR technology to process your images. This may take a few moments.
                  </Typography>

                  {/* Progress Bar */}
                  <Box sx={{ mb: 2 }}>
                    <LinearProgress variant="determinate" value={progress} sx={{ height: 8 }} />
                    <Typography variant="body2" sx={{ mt: 1 }}>
                      {progress}% Complete
                    </Typography>
                  </Box>

                  <Typography variant="caption" color="textSecondary">
                    Processing images with AI-powered OCR...
                  </Typography>
                </>
              ) : progress === 100 ? (
                <>
                  <CheckCircle2 size={80} color="#10b981" style={{ marginBottom: 24 }} />
                  <Typography variant="h5" sx={{ mb: 2 }}>
                    Extraction Complete
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    All text has been successfully extracted. Click "Next" to review and edit.
                  </Typography>
                </>
              ) : null}
            </Box>
          </CardContent>
        </Card>
      </motion.div>
    </Box>
  );
}

export default TextExtractionStep;
