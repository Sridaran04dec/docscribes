import { useState, useCallback } from 'react';
import { generatePDF, downloadPDF } from './pdf';

function usePDF() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const createPDF = useCallback(async (data) => {
    setLoading(true);
    setError(null);

    try {
      const pdf = await generatePDF(data);
      setLoading(false);
      return pdf;
    } catch (err) {
      const errorMessage = err?.message || 'PDF generation failed';
      setError(errorMessage);
      setLoading(false);
      throw err;
    }
  }, []);

  const downloadPDFFile = useCallback(async (pdfData, filename) => {
    try {
      await downloadPDF(pdfData, filename);
    } catch (err) {
      const errorMessage = err?.message || 'PDF download failed';
      setError(errorMessage);
      throw err;
    }
  }, []);

  const sharePDF = useCallback(async (pdfData, filename) => {
    try {
      if (!navigator.share) {
        throw new Error('Share API not supported on this device');
      }

      const blob = pdfData instanceof Blob ? pdfData : new Blob([pdfData], { type: 'application/pdf' });
      const file = new File([blob], filename, { type: 'application/pdf' });

      await navigator.share({
        files: [file],
        title: filename.replace('.pdf', ''),
        text: 'Check out my OCR PDF document',
      });
    } catch (err) {
      // Fallback to download if share fails
      if (err.name !== 'AbortError') {
        console.error('Share failed:', err);
      }
    }
  }, []);

  const reset = useCallback(() => {
    setLoading(false);
    setError(null);
  }, []);

  return { createPDF, downloadPDFFile, sharePDF, loading, error, reset };
}

export default usePDF;
