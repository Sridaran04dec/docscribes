import React, { useState } from 'react';
import {
  Container,
  Box,
  Stepper,
  Step,
  StepLabel,
  Button,
  CircularProgress,
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import useFileUpload from './useFileUpload';
import useOCR from './useOCR';
import usePDF from './usePDF';
import useSupabaseDB from './useSupabaseDB';
import ImageUploadStep from './ImageUploadStep';
import TextExtractionStep from './TextExtractionStep';
import TextEditStep from './TextEditStep';
import PDFPreviewStep from './PDFPreviewStep';

const steps = ['Upload Images', 'Extract Text', 'Edit & Review', 'Preview & Publish'];

function OCREditor({ selectedPDF, onNavigate }) {
  const [activeStep, setActiveStep] = useState(0);
  const [extractedData, setExtractedData] = useState(null);
  const [editedText, setEditedText] = useState('');
  const [generatedPDF, setGeneratedPDF] = useState(null);
  const [documentTitle, setDocumentTitle] = useState('');

  const fileUpload = useFileUpload();
  const ocr = useOCR();
  const pdf = usePDF();
  const db = useSupabaseDB();

  // If editing existing PDF, pre-populate
  React.useEffect(() => {
    if (selectedPDF && activeStep === 0) {
      setDocumentTitle(selectedPDF.title);
      setEditedText(selectedPDF.extracted_text);
      setActiveStep(2); // Skip to edit step
    }
  }, [selectedPDF]);

  const handleNextStep = async () => {
    if (activeStep === 0) {
      // Validate files
      if (fileUpload.files.length === 0) {
        toast.error('Please upload at least one image');
        return;
      }
      setActiveStep(1);
    } else if (activeStep === 1) {
      // Start OCR
      try {
        const results = await ocr.extractText(
          fileUpload.files.map(f => f.file)
        );
        setExtractedData(results);
        const fullText = results.map(r => r.extractedText).join('\n\n---\n\n');
        setEditedText(fullText);
        setActiveStep(2);
      } catch (error) {
        toast.error(error.message || 'OCR failed');
      }
    } else if (activeStep === 2) {
      // Validate title
      if (!documentTitle.trim()) {
        toast.error('Please enter a document title');
        return;
      }
      setActiveStep(3);
    } else if (activeStep === 3) {
      // Generate PDF
      try {
        const pdfData = await pdf.createPDF({
          title: documentTitle,
          extractedText: editedText,
          imageUrls: extractedData?.map(d => d.imageUrl) || [],
        });
        setGeneratedPDF(pdfData);
      } catch (error) {
        toast.error(error.message || 'PDF generation failed');
      }
    }
  };

  const handlePreviousStep = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
    }
  };

  const handlePublish = async () => {
    if (!generatedPDF) return;

    try {
      // Upload PDF to Supabase
      const filename = `${documentTitle.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}.pdf`;
      const uploadResult = await db.uploadToStorage(generatedPDF, `pdfs/${filename}`);

      // Save metadata to database
      await db.save({
        title: documentTitle,
        extractedText: editedText,
        imageUrls: extractedData?.map(d => d.imageUrl) || [],
        pdfUrl: uploadResult.publicUrl,
        fileSize: generatedPDF.size,
        pageCount: extractedData?.length || 1,
      });

      toast.success('Document published successfully');
      setTimeout(() => onNavigate('dashboard'), 1500);
    } catch (error) {
      toast.error(error.message || 'Failed to publish document');
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Stepper */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </motion.div>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {/* Step 1: Upload Images */}
          {activeStep === 0 && (
            <ImageUploadStep
              files={fileUpload.files}
              error={fileUpload.error}
              onAddFiles={fileUpload.addFiles}
              onRemoveFile={fileUpload.removeFile}
              onReorderFiles={fileUpload.reorderFiles}
              onTriggerGallery={fileUpload.triggerGalleryUpload}
              onTriggerCamera={fileUpload.triggerCameraCapture}
              fileInputRef={fileUpload.fileInputRef}
              cameraInputRef={fileUpload.cameraInputRef}
              onFileInputChange={fileUpload.handleFileInputChange}
              onCameraInputChange={fileUpload.handleCameraInputChange}
            />
          )}

          {/* Step 2: Text Extraction */}
          {activeStep === 1 && (
            <TextExtractionStep
              progress={ocr.progress}
              loading={ocr.loading}
              error={ocr.error}
            />
          )}

          {/* Step 3: Edit & Review */}
          {activeStep === 2 && (
            <TextEditStep
              title={documentTitle}
              text={editedText}
              onTitleChange={setDocumentTitle}
              onTextChange={setEditedText}
            />
          )}

          {/* Step 4: PDF Preview & Publish */}
          {activeStep === 3 && (
            <PDFPreviewStep
              title={documentTitle}
              pdf={generatedPDF}
              loading={pdf.loading}
              onDownload={() => pdf.downloadPDFFile(generatedPDF, `${documentTitle}.pdf`)}
              onShare={() => pdf.sharePDF(generatedPDF, `${documentTitle}.pdf`)}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 6, gap: 2 }}>
          <Button
            onClick={() => {
              if (activeStep === 0) {
                onNavigate('dashboard');
              } else {
                handlePreviousStep();
              }
            }}
            variant="outlined"
          >
            {activeStep === 0 ? 'Back to Dashboard' : 'Previous'}
          </Button>

          {activeStep < 3 ? (
            <Button
              onClick={handleNextStep}
              variant="contained"
              disabled={ocr.loading || pdf.loading}
              endIcon={ocr.loading || pdf.loading ? <CircularProgress size={20} /> : null}
            >
              {activeStep === 1 && ocr.progress > 0 ? `Extracting... ${ocr.progress}%` : 'Next'}
            </Button>
          ) : (
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                onClick={() => pdf.downloadPDFFile(generatedPDF, `${documentTitle}.pdf`)}
                variant="outlined"
                disabled={!generatedPDF}
              >
                Download
              </Button>
              <Button
                onClick={handlePublish}
                variant="contained"
                disabled={!generatedPDF || db.loading}
                endIcon={db.loading ? <CircularProgress size={20} /> : null}
              >
                Publish & Save
              </Button>
            </Box>
          )}
        </Box>
      </motion.div>
    </Container>
  );
}

export default OCREditor;
