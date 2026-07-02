import React from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Alert,
  Chip,
  Grid,
  Paper,
} from '@mui/material';
import {
  Upload,
  Camera,
  Plus,
  Trash2,
  GripVertical,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Reorder } from 'framer-motion';

function ImageUploadStep({
  files,
  error,
  onAddFiles,
  onRemoveFile,
  onReorderFiles,
  onTriggerGallery,
  onTriggerCamera,
  fileInputRef,
  cameraInputRef,
  onFileInputChange,
  onCameraInputChange,
}) {
  return (
    <Box>
      {/* Upload Area */}
      <Card
        onDrop={(e) => {
          e.preventDefault();
          onAddFiles(e.dataTransfer.files);
        }}
        onDragOver={(e) => e.preventDefault()}
        sx={{
          mb: 4,
          textAlign: 'center',
          p: 4,
          backgroundColor: 'action.hover',
          border: '2px dashed',
          borderColor: 'divider',
          borderRadius: 2,
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          '&:hover': {
            backgroundColor: 'action.selected',
            borderColor: 'primary.main',
          },
        }}
      >
        <CardContent>
          <Upload size={48} style={{ marginBottom: 16, opacity: 0.6 }} />
          <Typography variant="h5" sx={{ mb: 1 }}>
            Drag & drop images here
          </Typography>
          <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
            or click the buttons below to upload
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              startIcon={<Upload size={18} />}
              onClick={onTriggerGallery}
            >
              Gallery
            </Button>
            <Button
              variant="outlined"
              startIcon={<Camera size={18} />}
              onClick={onTriggerCamera}
            >
              Camera
            </Button>
          </Box>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            onChange={onFileInputChange}
            style={{ display: 'none' }}
          />
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={onCameraInputChange}
            style={{ display: 'none' }}
          />
        </CardContent>
      </Card>

      {/* Error Message */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Upload Info */}
      {files.length === 0 ? (
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="body2" color="textSecondary" align="center">
              No images uploaded yet. Start by uploading images from your gallery or camera.
            </Typography>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* File List */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              <Chip
                label={`${files.length} image${files.length !== 1 ? 's' : ''} selected`}
                color="primary"
                size="small"
              />
            </Typography>

            <Reorder.Group
              axis="y"
              values={files}
              onReorder={(reordered) => {
                files.forEach((file, idx) => {
                  const newIdx = reordered.findIndex(f => f.id === file.id);
                  if (newIdx !== idx) {
                    onReorderFiles(idx, newIdx);
                  }
                });
              }}
            >
              <Grid container spacing={2}>
                {files.map((file, idx) => (
                  <Grid item xs={12} sm={6} md={4} key={file.id}>
                    <Reorder.Item value={file} id={file.id}>
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Paper
                          sx={{
                            position: 'relative',
                            overflow: 'hidden',
                            borderRadius: 1,
                            cursor: 'grab',
                            '&:active': { cursor: 'grabbing' },
                          }}
                        >
                          {/* Image Preview */}
                          <Box
                            component="img"
                            src={file.preview}
                            alt={`Preview ${idx + 1}`}
                            sx={{
                              width: '100%',
                              height: 200,
                              objectFit: 'cover',
                            }}
                          />

                          {/* Overlay */}
                          <Box
                            sx={{
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              right: 0,
                              bottom: 0,
                              background: 'rgba(0,0,0,0)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: 1,
                              transition: 'all 0.2s ease',
                              '&:hover': {
                                background: 'rgba(0,0,0,0.5)',
                              },
                            }}
                          >
                            <Box
                              sx={{
                                opacity: 0,
                                display: 'flex',
                                gap: 1,
                                transition: 'opacity 0.2s ease',
                                '&:hover': { opacity: 1 },
                              }}
                            >
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onRemoveFile(file.id);
                                }}
                                style={{
                                  background: 'rgba(255,0,0,0.9)',
                                  border: 'none',
                                  borderRadius: '50%',
                                  width: 40,
                                  height: 40,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  cursor: 'pointer',
                                }}
                              >
                                <Trash2 size={20} color="white" />
                              </motion.button>
                            </Box>
                          </Box>

                          {/* Label */}
                          <Box
                            sx={{
                              position: 'absolute',
                              top: 8,
                              left: 8,
                              background: 'rgba(0,0,0,0.6)',
                              color: 'white',
                              px: 1,
                              py: 0.5,
                              borderRadius: 0.5,
                              fontSize: '0.75rem',
                              fontWeight: 600,
                              display: 'flex',
                              alignItems: 'center',
                              gap: 0.5,
                            }}
                          >
                            <GripVertical size={14} />
                            {idx + 1}
                          </Box>
                        </Paper>
                      </motion.div>
                    </Reorder.Item>
                  </Grid>
                ))}
              </Grid>
            </Reorder.Group>
          </Box>

          {/* Add More Button */}
          <Button
            startIcon={<Plus size={18} />}
            variant="outlined"
            onClick={onTriggerGallery}
          >
            Add More Images
          </Button>
        </>
      )}
    </Box>
  );
}

export default ImageUploadStep;
