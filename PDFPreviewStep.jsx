import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  CircularProgress,
  Tab,
  Tabs,
  Paper,
} from '@mui/material';
import {
  Download,
  Share2,
  Eye,
  FileText,
} from 'lucide-react';
import { motion } from 'framer-motion';

function TabPanel({ children, value, index }) {
  return (
    <div hidden={value !== index}>
      {value === index && <Box sx={{ py: 2 }}>{children}</Box>}
    </div>
  );
}

function PDFPreviewStep({ title, pdf, loading, onDownload, onShare }) {
  const [tabValue, setTabValue] = useState(0);
  const [pdfUrl, setPdfUrl] = useState(null);

  React.useEffect(() => {
    if (pdf && !pdfUrl) {
      const url = URL.createObjectURL(pdf);
      setPdfUrl(url);
    }
  }, [pdf, pdfUrl]);

  const fileSize = pdf ? (pdf.size / 1024).toFixed(2) : 0;

  return (
    <Box>
      {loading ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card>
            <CardContent sx={{ textAlign: 'center', py: 6 }}>
              <CircularProgress size={60} sx={{ mb: 2 }} />
              <Typography variant="h6">
                Generating PDF...
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Processing your document
              </Typography>
            </CardContent>
          </Card>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <FileText size={32} color="#6366f1" />
                  <Box>
                    <Typography variant="h6">{title}</Typography>
                    <Typography variant="caption" color="textSecondary">
                      {fileSize} KB • Ready to publish
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    variant="outlined"
                    startIcon={<Download size={18} />}
                    onClick={onDownload}
                  >
                    Download
                  </Button>
                  <Button
                    variant="outlined"
                    startIcon={<Share2 size={18} />}
                    onClick={onShare}
                  >
                    Share
                  </Button>
                </Box>
              </Box>
            </CardContent>
          </Card>

          {/* Preview Tabs */}
          <Card>
            <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)}>
              <Tab label="Preview" icon={<Eye size={18} />} iconPosition="start" />
              <Tab label="Info" icon={<FileText size={18} />} iconPosition="start" />
            </Tabs>

            <TabPanel value={tabValue} index={0}>
              {pdfUrl && (
                <Box
                  component="iframe"
                  src={pdfUrl}
                  sx={{
                    width: '100%',
                    height: 600,
                    border: 'none',
                    borderRadius: 1,
                  }}
                />
              )}
              {!pdfUrl && (
                <Typography variant="body2" color="textSecondary" align="center" sx={{ py: 4 }}>
                  PDF preview not available. You can download the PDF to view it.
                </Typography>
              )}
            </TabPanel>

            <TabPanel value={tabValue} index={1}>
              <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 2 }}>
                <Paper sx={{ p: 2 }}>
                  <Typography variant="caption" color="textSecondary">
                    Document Name
                  </Typography>
                  <Typography variant="body2">{title}</Typography>
                </Paper>

                <Paper sx={{ p: 2 }}>
                  <Typography variant="caption" color="textSecondary">
                    File Size
                  </Typography>
                  <Typography variant="body2">{fileSize} KB</Typography>
                </Paper>

                <Paper sx={{ p: 2 }}>
                  <Typography variant="caption" color="textSecondary">
                    Created
                  </Typography>
                  <Typography variant="body2">
                    {new Date().toLocaleString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </Typography>
                </Paper>

                <Paper sx={{ p: 2 }}>
                  <Typography variant="caption" color="textSecondary">
                    Format
                  </Typography>
                  <Typography variant="body2">PDF (A4)</Typography>
                </Paper>
              </Box>

              <Paper sx={{ p: 3, mt: 2, backgroundColor: 'action.hover' }}>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>
                  ✓ Your PDF is ready to publish
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Click "Publish & Save" to save this document to your library. You'll be able to access, edit, download, and share it anytime.
                </Typography>
              </Paper>
            </TabPanel>
          </Card>
        </motion.div>
      )}
    </Box>
  );
}

export default PDFPreviewStep;
