# DocScribe - AI OCR PDF Generator

A production-ready web application for converting images to editable PDFs using advanced AI-powered OCR technology. Built with React, Vite, Material UI, and Framer Motion.

## Features

✨ **Core Features**
- 📸 Image upload from gallery or camera
- 🤖 AI-powered text extraction (OCR)
- ✏️ Full text editing capabilities
- 📄 Instant PDF generation and regeneration
- 👁️ Live PDF preview
- ⬇️ PDF download
- 🔗 PDF sharing (Native Share API + file sharing)
- 💾 Supabase database integration
- ☁️ Cloud storage for PDFs and images

📊 **Dashboard & Management**
- 📋 PDF history with pagination
- 🔍 Search and filter functionality
- 🏷️ Tag and categorize documents
- ⭐ Favorite documents
- 📝 Rename documents
- 🗑️ Delete documents
- 🔀 Duplicate documents
- 📅 Sort by date or name
- 🕐 Recent files section

🎨 **UI/UX**
- 🌓 Dark/Light mode toggle
- 📱 Mobile-first responsive design
- ✨ Smooth Framer Motion animations
- ⚡ Loading skeletons
- 🎯 Drag & drop upload
- 🖼️ Image preview and reordering
- 📊 Progress indicators
- 🔔 Toast notifications
- ♿ Accessibility features

## Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite 5
- **UI Library**: Material UI (MUI) v5
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Notifications**: Sonner
- **Backend/Database**: Supabase
- **PDF Generation**: jsPDF
- **OCR Engine**: Tesseract.js (or Google Cloud Vision)
- **Language**: JavaScript (ES6+)

## Project Structure

```
project/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── EmptyState.jsx
│   │   ├── LoadingSkeleton.jsx
│   │   └── OCREditor/
│   │       ├── ImageUploadStep.jsx
│   │       ├── TextExtractionStep.jsx
│   │       ├── TextEditStep.jsx
│   │       └── PDFPreviewStep.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   └── OCREditor.jsx
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   ├── useSupabaseInit.js
│   │   ├── useOCR.js
│   │   ├── usePDF.js
│   │   ├── useSupabaseDB.js
│   │   └── useFileUpload.js
│   ├── services/
│   │   ├── supabase.js
│   │   ├── ocr.js
│   │   └── pdf.js
│   ├── contexts/
│   │   ├── ThemeContext.js
│   │   └── AuthContext.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── .env.example
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 16+ (recommended 18+)
- npm or yarn
- Git

### Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd docscribe
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` with your configuration:
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   VITE_OCR_PROVIDER=tesseract
   ```

4. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

   The app will open at `http://localhost:3000`

5. **Build for production**
   ```bash
   npm run build
   # or
   yarn build
   ```

## Configuration

### Supabase Setup

1. **Create Supabase Account**
   - Go to [supabase.com](https://supabase.com)
   - Create a new project

2. **Create Database Tables**
   
   Run the following SQL in Supabase SQL Editor:
   
   ```sql
   -- Create PDFs table
   CREATE TABLE pdfs (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     title TEXT NOT NULL,
     extracted_text TEXT,
     image_urls TEXT[] DEFAULT '{}',
     pdf_url TEXT,
     file_size INTEGER,
     page_count INTEGER DEFAULT 1,
     tags TEXT[] DEFAULT '{}',
     is_favorite BOOLEAN DEFAULT false,
     created_at TIMESTAMP DEFAULT NOW(),
     updated_at TIMESTAMP DEFAULT NOW()
   );

   -- Create storage bucket
   -- This is done through Supabase UI: Storage → Create new bucket → name: "pdfs"

   -- Set RLS policies (allow all for now, restrict in production)
   ALTER TABLE pdfs ENABLE ROW LEVEL SECURITY;
   
   CREATE POLICY "Allow all" ON pdfs FOR ALL USING (true);
   ```

3. **Configure Storage**
   - Go to Storage in Supabase dashboard
   - Create a bucket named `pdfs`
   - Make it public or configure policies as needed

4. **Get Credentials**
   - Copy your `Project URL` and `Anon Key` from Settings → API
   - Paste them in `.env.local`

### OCR Configuration

#### Option 1: Tesseract.js (Browser-based, No API Key)
```
VITE_OCR_PROVIDER=tesseract
```
- Works offline
- No API key needed
- Slower processing time (~10-30s per image)
- Good for development/small scale

#### Option 2: Google Cloud Vision API
1. Create a Google Cloud project
2. Enable Vision API
3. Create an API key
4. Set in `.env.local`:
   ```
   VITE_OCR_PROVIDER=google
   VITE_GOOGLE_VISION_API_KEY=your-api-key
   ```
- Faster processing
- Requires API key and billing
- Better accuracy

## Features Guide

### Image Upload
- **Gallery Upload**: Click "Gallery" button or drag & drop
- **Camera Capture**: Click "Camera" button to take photo
- **Multiple Images**: Upload multiple images at once
- **Reorder**: Drag images to reorder them
- **Preview**: See thumbnail previews before processing

### Text Extraction
- Automatic OCR processing
- Progress bar showing extraction status
- Support for multiple images
- Combines text from all images

### Text Editing
- Edit extracted text directly
- Word and character count
- Copy text to clipboard
- Full text formatting preserved

### PDF Generation
- Automatic PDF creation from text and images
- Includes original images for reference
- Professional formatting with headers and footers
- Metadata (title, creation date)
- File size optimization

### Dashboard
- View all processed documents
- Search by title
- Sort by date or name
- Mark as favorite
- Duplicate documents
- Delete documents
- View document details

## Deployment

### Deploy to Vercel
```bash
npm install -g vercel
vercel login
vercel
```

### Deploy to Netlify
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod --dir=dist
```

### Deploy to Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

## Performance Optimization

- Code splitting with Vite
- Lazy loading components
- Image optimization
- Caching strategy
- Minification and tree-shaking
- Service worker for offline support

## Accessibility

- WCAG 2.1 Level AA compliance
- Keyboard navigation support
- Screen reader friendly
- High contrast mode support
- Focus visible indicators
- ARIA labels and roles

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## API Integrations

### Supabase
- Authentication (optional)
- Real-time database
- Cloud storage
- Row-level security

### OCR Services
- Tesseract.js (browser-based)
- Google Cloud Vision API
- Extensible for AWS Textract, Azure Computer Vision

## Error Handling

The app includes comprehensive error handling:
- Network error recovery
- OCR failure handling
- File upload validation
- Database operation retries
- User-friendly error messages
- Toast notifications for feedback

## Development

### Code Quality
- ESLint configuration
- Component best practices
- Reusable hooks
- Service layer abstraction
- Proper error boundaries

### Custom Hooks
- `useLocalStorage`: Persistent state
- `useOCR`: Text extraction
- `usePDF`: PDF generation
- `useFileUpload`: File handling
- `useSupabaseDB`: Database operations
- `useSupabaseInit`: Auth initialization

### Services
- `supabase.js`: Database and storage
- `ocr.js`: OCR processing (Tesseract/Google)
- `pdf.js`: PDF generation

## Future Enhancements

- [ ] User authentication
- [ ] Batch processing
- [ ] Advanced text formatting
- [ ] Multiple language support
- [ ] OCR for more languages
- [ ] Document templates
- [ ] Collaborative editing
- [ ] Document versioning
- [ ] Advanced search with filters
- [ ] API for external integrations
- [ ] Mobile app (React Native)
- [ ] Offline support enhancement

## Troubleshooting

### Issue: OCR processing is slow
- **Solution**: Switch to Google Cloud Vision API for faster processing
- Use smaller images or reduce image quality

### Issue: Supabase connection errors
- Check `.env.local` credentials are correct
- Verify Supabase project is active
- Check storage bucket permissions

### Issue: PDF not generating
- Check browser console for errors
- Ensure jsPDF is properly installed
- Try with simpler text content

### Issue: Images not uploading
- Check file size (max 50MB)
- Verify image format is supported
- Check storage bucket permissions

## License

MIT License - Feel free to use this project for personal or commercial purposes.

## Support

For issues, questions, or suggestions:
1. Check the troubleshooting section
2. Review the code comments
3. Check Supabase and OCR service documentation
4. Create an issue in the repository

## Credits

Built with modern web technologies and best practices. Inspired by productivity and document management tools.

---

**Made with ❤️ for the community**
