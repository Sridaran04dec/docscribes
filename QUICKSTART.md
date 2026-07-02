# Quick Start Guide

Get DocScribe up and running in 5 minutes!

## 1. Clone or Download Project

```bash
git clone <repository-url>
cd docscribe
```

## 2. Install Dependencies

```bash
npm install
```

## 3. Set Up Environment

Create `.env.local` file:

```bash
cp .env.example .env.local
```

## 4. Add Supabase Credentials

### Quick Setup (No Database - Testing Only)
```
# Leave empty to run without Supabase (in-memory only)
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_OCR_PROVIDER=tesseract
```

### Full Setup (With Supabase)
1. Go to [supabase.com](https://supabase.com) and create a free project
2. Copy Project URL and Anon Key from Settings → API
3. Paste in `.env.local`:
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   VITE_OCR_PROVIDER=tesseract
   ```
4. Follow [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) to create database tables

## 5. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 6. Test the App

1. Click "New Document"
2. Upload an image with text
3. Click "Next" to extract text with OCR
4. Review and edit the extracted text
5. Click "Next" to preview PDF
6. Click "Download" or "Publish & Save"

## Common Tasks

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel --prod
```

### Deploy to Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Change OCR Provider
Edit `.env.local`:
```
# Browser-based (no API key needed)
VITE_OCR_PROVIDER=tesseract

# Google Cloud Vision (needs API key)
VITE_OCR_PROVIDER=google
VITE_GOOGLE_VISION_API_KEY=your-api-key
```

## Project Structure Quick Reference

```
src/
├── App.jsx                     # Main app component
├── pages/
│   ├── Dashboard.jsx          # Document list & management
│   └── OCREditor.jsx          # Image upload & PDF creation
├── components/
│   ├── Navbar.jsx             # Top navigation
│   ├── EmptyState.jsx         # Empty dashboard state
│   └── OCREditor/
│       ├── ImageUploadStep    # Upload images
│       ├── TextExtractionStep # Show OCR progress
│       ├── TextEditStep       # Edit extracted text
│       └── PDFPreviewStep     # Preview & publish
├── hooks/                     # Custom React hooks
│   ├── useOCR.js             # OCR processing
│   ├── usePDF.js             # PDF generation
│   ├── useFileUpload.js       # File upload handling
│   ├── useSupabaseDB.js       # Database operations
│   └── useLocalStorage.js     # Local storage
├── services/                  # Business logic
│   ├── ocr.js                # OCR service
│   ├── pdf.js                # PDF generation
│   └── supabase.js           # Database & storage
├── contexts/                  # React contexts
│   ├── ThemeContext.js       # Dark/light mode
│   └── AuthContext.js        # User authentication
└── index.css                 # Global styles
```

## Features Overview

✨ **What You Can Do:**
- Upload images from camera or gallery
- Extract text using AI OCR
- Edit extracted text
- Generate PDFs from text and images
- Preview PDFs before saving
- Download PDFs
- Share PDFs via link
- Save documents to cloud
- Manage document library
- Search and filter documents
- Mark favorites
- Duplicate documents

## Troubleshooting

### "Cannot find module" error
```bash
rm -rf node_modules
npm install
```

### OCR not working
- Check internet connection
- Try refreshing the page
- Ensure browser supports Tesseract.js
- Check browser console for errors

### Supabase not connecting
- Verify credentials in `.env.local`
- Check Supabase project is active
- Ensure database tables are created
- Run SQL from SUPABASE_SETUP.md

### PDF generation fails
- Clear browser cache
- Try smaller images
- Ensure text is not empty
- Check browser console

## Next Steps

1. **Learn More**: Read [README.md](./README.md)
2. **Deploy**: Follow [DEPLOYMENT.md](./DEPLOYMENT.md)
3. **Configure Supabase**: Follow [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)
4. **Customize**: Modify colors, fonts, features in code
5. **Optimize**: Add analytics, error tracking, caching

## Get Help

- 📖 Check README.md for detailed documentation
- 🚀 See DEPLOYMENT.md for hosting options
- 🗄️ Read SUPABASE_SETUP.md for database setup
- 💬 Check browser console for error messages
- 🔗 Visit framework docs: React, Vite, MUI, Supabase

## Happy Coding! 🎉

Feel free to customize the app to fit your needs. Make it awesome!
