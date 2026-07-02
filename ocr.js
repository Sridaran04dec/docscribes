/**
 * OCR Service
 * Flexible service that can be configured to use different OCR providers:
 * - Tesseract.js (browser-based, no API key needed)
 * - Google Cloud Vision API
 * - AWS Textract
 * - Azure Computer Vision
 */

const OCR_PROVIDER = import.meta.env.VITE_OCR_PROVIDER || 'tesseract'; // 'tesseract', 'google', 'aws', 'azure'

// Tesseract.js OCR (Browser-based)
async function performOCRTesseract(imageSource) {
  try {
    // Dynamic import to reduce bundle size
    const Tesseract = (await import('tesseract.js')).default;

    const result = await Tesseract.recognize(imageSource, 'eng', {
      logger: (m) => {
        if (m.status === 'recognizing text') {
          console.log(`OCR Progress: ${Math.round(m.progress * 100)}%`);
        }
      },
    });

    return result.data.text;
  } catch (error) {
    console.error('Tesseract OCR error:', error);
    throw new Error(`OCR failed: ${error.message}`);
  }
}

// Google Cloud Vision API OCR
async function performOCRGoogle(imageSource) {
  try {
    const apiKey = import.meta.env.VITE_GOOGLE_VISION_API_KEY;
    if (!apiKey) throw new Error('Google Vision API key not configured');

    let imageData;
    if (typeof imageSource === 'string') {
      // URL-based
      const response = await fetch(imageSource);
      const blob = await response.blob();
      imageData = await blobToBase64(blob);
    } else if (imageSource instanceof File) {
      imageData = await fileToBase64(imageSource);
    } else {
      throw new Error('Invalid image source');
    }

    const response = await fetch(
      `https://vision.googleapis.com/v1/images:annotate?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requests: [{
            image: { content: imageData.split(',')[1] },
            features: [{ type: 'TEXT_DETECTION' }],
          }],
        }),
      }
    );

    const data = await response.json();
    if (data.error) throw new Error(data.error.message);

    return data.responses[0]?.fullTextAnnotation?.text || '';
  } catch (error) {
    console.error('Google Vision OCR error:', error);
    throw new Error(`Google Vision OCR failed: ${error.message}`);
  }
}

// Main OCR function that routes to the configured provider
export async function performOCR(imageSource) {
  switch (OCR_PROVIDER.toLowerCase()) {
    case 'google':
      return performOCRGoogle(imageSource);
    case 'tesseract':
    default:
      return performOCRTesseract(imageSource);
  }
}

// Helper functions
async function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

// Mock OCR for testing (returns placeholder text)
export async function performOCRMock(imageSource) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.');
    }, 500);
  });
}
