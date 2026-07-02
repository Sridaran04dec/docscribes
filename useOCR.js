import { useState, useCallback } from 'react';
import { performOCR } from './ocr';

function useOCR() {
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);

  const extractText = useCallback(async (images) => {
    setLoading(true);
    setError(null);
    setProgress(0);

    try {
      const results = [];
      const totalImages = images.length;

      for (let i = 0; i < totalImages; i++) {
        const image = images[i];
        const text = await performOCR(image);
        results.push({
          imageIndex: i,
          imageUrl: typeof image === 'string' ? image : URL.createObjectURL(image),
          extractedText: text,
          originalImage: image,
        });
        setProgress(Math.round(((i + 1) / totalImages) * 100));
      }

      setLoading(false);
      return results;
    } catch (err) {
      const errorMessage = err?.message || 'OCR processing failed';
      setError(errorMessage);
      setLoading(false);
      throw err;
    }
  }, []);

  const reset = useCallback(() => {
    setLoading(false);
    setProgress(0);
    setError(null);
  }, []);

  return { extractText, loading, progress, error, reset };
}

export default useOCR;
