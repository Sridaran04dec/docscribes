/**
 * PDF Service
 * Handles PDF generation, formatting, and download
 */

/**
 * Generate PDF from text and images
 * @param {Object} data - PDF content data
 * @param {string} data.title - PDF title
 * @param {string} data.extractedText - Extracted text content
 * @param {Array<string>} data.imageUrls - URLs or data URIs of original images
 * @param {Object} options - Generation options
 * @returns {Blob} PDF blob
 */
export async function generatePDF(data, options = {}) {
  try {
    const { jsPDF } = await import('jspdf');

    const {
      title = 'Document',
      extractedText = '',
      imageUrls = [],
    } = data;

    const {
      pageWidth = 210, // A4 width in mm
      pageHeight = 297, // A4 height in mm
      fontSize = 11,
      margin = 15,
      includeImages = true,
    } = options;

    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pageWidth_inner = pageWidth - 2 * margin;
    const lineHeight = fontSize * 0.5;
    let yPosition = margin;

    // Add title
    doc.setFontSize(18);
    doc.setFont(undefined, 'bold');
    doc.text(title, margin, yPosition);
    yPosition += 10;

    // Add creation date
    doc.setFontSize(9);
    doc.setFont(undefined, 'normal');
    doc.setTextColor(128, 128, 128);
    const createdDate = new Date().toLocaleString();
    doc.text(`Created: ${createdDate}`, margin, yPosition);
    yPosition += 8;

    // Add divider
    doc.setDrawColor(200, 200, 200);
    doc.line(margin, yPosition, pageWidth - margin, yPosition);
    yPosition += 5;

    // Add images if requested
    if (includeImages && imageUrls && imageUrls.length > 0) {
      doc.setFontSize(10);
      doc.setFont(undefined, 'bold');
      doc.text('Original Images:', margin, yPosition);
      yPosition += 7;

      for (let i = 0; i < imageUrls.length; i++) {
        try {
          const imgUrl = imageUrls[i];
          const imgHeight = 50; // Image height in mm
          const imgWidth = pageWidth_inner;

          // Check if we need a new page
          if (yPosition + imgHeight + 5 > pageHeight - margin) {
            doc.addPage();
            yPosition = margin;
          }

          // Add image
          doc.addImage(imgUrl, 'JPEG', margin, yPosition, imgWidth, imgHeight);
          yPosition += imgHeight + 5;

          // Add image caption
          doc.setFontSize(8);
          doc.setTextColor(128, 128, 128);
          doc.text(`Image ${i + 1} of ${imageUrls.length}`, margin, yPosition);
          yPosition += 3;
        } catch (error) {
          console.error(`Failed to add image ${i}:`, error);
        }
      }

      // Add page break before extracted text
      doc.addPage();
      yPosition = margin;
    }

    // Add extracted text section
    doc.setFontSize(10);
    doc.setFont(undefined, 'bold');
    doc.setTextColor(0, 0, 0);
    doc.text('Extracted Text:', margin, yPosition);
    yPosition += 7;

    // Add text content
    doc.setFontSize(fontSize);
    doc.setFont(undefined, 'normal');

    const splitText = doc.splitTextToSize(extractedText, pageWidth_inner);
    splitText.forEach((line) => {
      if (yPosition > pageHeight - margin - 5) {
        doc.addPage();
        yPosition = margin;
      }
      doc.text(line, margin, yPosition);
      yPosition += lineHeight;
    });

    // Add footer to all pages
    const totalPages = doc.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      doc.text(
        `Page ${i} of ${totalPages}`,
        pageWidth / 2,
        pageHeight - 8,
        { align: 'center' }
      );
    }

    // Return as blob
    const pdfBlob = doc.output('blob');
    return pdfBlob;
  } catch (error) {
    console.error('PDF generation error:', error);
    throw new Error(`PDF generation failed: ${error.message}`);
  }
}

/**
 * Download PDF to user's device
 * @param {Blob} pdfData - PDF blob or data
 * @param {string} filename - Filename for download
 */
export async function downloadPDF(pdfData, filename = 'document.pdf') {
  try {
    const blob = pdfData instanceof Blob ? pdfData : new Blob([pdfData], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename.endsWith('.pdf') ? filename : `${filename}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('PDF download error:', error);
    throw new Error(`PDF download failed: ${error.message}`);
  }
}

/**
 * Get PDF file size in MB
 * @param {Blob} pdfData - PDF blob
 * @returns {number} File size in MB
 */
export function getPDFFileSize(pdfData) {
  if (pdfData instanceof Blob) {
    return (pdfData.size / (1024 * 1024)).toFixed(2);
  }
  return 0;
}

/**
 * Create preview URL for PDF
 * @param {Blob} pdfData - PDF blob
 * @returns {string} Preview URL
 */
export function createPDFPreviewURL(pdfData) {
  return URL.createObjectURL(pdfData);
}
