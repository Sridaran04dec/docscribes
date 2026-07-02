# Deployment Guide

Complete guide to deploy DocScribe OCR PDF Generator to production.

## Pre-Deployment Checklist

- [ ] Environment variables configured
- [ ] Supabase project set up
- [ ] Database tables created
- [ ] Storage bucket configured
- [ ] API keys secured
- [ ] Build test passes (`npm run build`)
- [ ] All tests passing
- [ ] Error handling verified
- [ ] Performance optimized
- [ ] Security audit completed

## Deployment Options

### Option 1: Vercel (Recommended for Next.js-like projects)

**Advantages:**
- Zero-config deployment
- Automatic HTTPS
- Global CDN
- Preview deployments
- Built-in analytics

**Steps:**

1. **Push code to Git**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Create Vercel Account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub/GitLab/Bitbucket

3. **Import Project**
   - Click "New Project"
   - Select your repository
   - Vercel auto-detects Vite configuration

4. **Set Environment Variables**
   - In Vercel dashboard: Settings → Environment Variables
   - Add all variables from `.env.local`
   ```
   VITE_SUPABASE_URL=...
   VITE_SUPABASE_ANON_KEY=...
   VITE_OCR_PROVIDER=tesseract
   ```

5. **Deploy**
   ```bash
   vercel --prod
   ```

### Option 2: Netlify

**Advantages:**
- Easy Git integration
- Built-in forms
- Serverless functions
- Split testing

**Steps:**

1. **Connect Git Repository**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Authorize and select repository

2. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`

3. **Set Environment Variables**
   - Site settings → Build & deploy → Environment
   - Add variables:
   ```
   VITE_SUPABASE_URL=...
   VITE_SUPABASE_ANON_KEY=...
   ```

4. **Deploy**
   - Netlify auto-deploys on push to main
   - Or manually: `netlify deploy --prod --dir=dist`

### Option 3: Firebase Hosting

**Advantages:**
- Google's global CDN
- Real-time database integration
- Cloud Functions support
- Free tier available

**Steps:**

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   firebase login
   ```

2. **Initialize Firebase**
   ```bash
   firebase init hosting
   ```
   - Select project
   - Public directory: `dist`
   - Configure as single-page app: Yes

3. **Build and Deploy**
   ```bash
   npm run build
   firebase deploy
   ```

### Option 4: GitHub Pages

**Advantages:**
- Free hosting
- Easy Git integration
- No configuration needed

**Limitations:**
- Works only with static sites
- Base URL must match repo name

**Steps:**

1. **Update vite.config.js**
   ```javascript
   export default defineConfig({
     base: '/docscribe/', // Your repo name
     // ... rest of config
   })
   ```

2. **Add deployment script to package.json**
   ```json
   "deploy": "npm run build && gh-pages -d dist"
   ```

3. **Deploy**
   ```bash
   npm install --save-dev gh-pages
   npm run deploy
   ```

### Option 5: Self-Hosted (VPS/Dedicated Server)

**Advantages:**
- Full control
- Custom domain
- No vendor lock-in

**Steps:**

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Install dependencies on server**
   ```bash
   sudo apt-get update
   sudo apt-get install nodejs npm nginx
   ```

3. **Upload dist folder**
   ```bash
   scp -r dist/ user@server:/var/www/docscribe/
   ```

4. **Configure Nginx**
   ```nginx
   server {
     listen 80;
     server_name yourdomain.com;
     root /var/www/docscribe;

     location / {
       try_files $uri $uri/ /index.html;
     }

     # Cache static assets
     location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
       expires 1y;
       add_header Cache-Control "public, immutable";
     }
   }
   ```

5. **Enable HTTPS with Let's Encrypt**
   ```bash
   sudo apt-get install certbot python3-certbot-nginx
   sudo certbot --nginx -d yourdomain.com
   ```

## Environment Variables by Platform

### Vercel
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-key-here
VITE_OCR_PROVIDER=tesseract
```

### Netlify
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-key-here
VITE_OCR_PROVIDER=tesseract
```

### Firebase
Set in `.env.local` before building, or use Firebase config.

## Performance Optimization

### 1. Code Splitting
Already configured in vite.config.js:
```javascript
rollupOptions: {
  output: {
    manualChunks: {
      'vendor': ['react', 'react-dom'],
      'mui': ['@mui/material'],
    }
  }
}
```

### 2. Image Optimization
- Use optimized image formats (WebP, AVIF)
- Lazy load images when possible
- Compress images before upload

### 3. Caching Strategy
```javascript
// Service worker for offline support
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js');
}
```

### 4. Database Optimization
- Add indexes for frequent queries
- Implement pagination
- Use connection pooling

### 5. CDN Configuration
- Enable gzip compression
- Set cache headers
- Use edge caching

## Security Checklist

- [ ] HTTPS enabled
- [ ] CORS properly configured
- [ ] API keys not exposed in client code
- [ ] RLS policies enabled
- [ ] Input validation implemented
- [ ] XSS protection enabled
- [ ] CSRF tokens configured
- [ ] Rate limiting enabled
- [ ] Security headers set:
  ```
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  X-XSS-Protection: 1; mode=block
  Content-Security-Policy: default-src 'self'
  ```

## Monitoring and Analytics

### Vercel Analytics
- Automatically enabled on Vercel
- Track Core Web Vitals
- Monitor deployments

### Supabase Monitoring
- Go to Supabase dashboard
- Monitor database performance
- Track storage usage
- Review API metrics

### Application Monitoring
Consider adding:
- Sentry for error tracking
- LogRocket for session replay
- Google Analytics for traffic

## Continuous Deployment

### GitHub Actions
Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-artifact@v2
        with:
          name: dist
          path: dist
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: --prod
```

## Rollback Strategy

### Vercel
- Dashboard → Deployments → Select previous → Promote to Production

### Netlify
- Netlify dashboard → Deploys → Select previous → Publish deploy

### Manual
```bash
git revert <commit-hash>
git push origin main
# Redeploy
```

## Troubleshooting Deployment

### Issue: Build fails
```bash
# Clear cache
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Issue: Environment variables not loaded
- Verify variables are set in deployment platform
- Restart deployment
- Check variable names (must match .env.example)

### Issue: Database connection errors
- Verify Supabase URL and keys
- Check network connectivity
- Review Supabase logs

### Issue: CORS errors
- Configure CORS in Supabase
- Check API endpoint configuration
- Verify domain whitelisting

## Post-Deployment

1. **Test Application**
   - Test all features
   - Verify PDF generation
   - Test file uploads
   - Check authentication

2. **Monitor Performance**
   - Check Core Web Vitals
   - Monitor error rates
   - Track user analytics

3. **Set Up Alerts**
   - Error rate threshold
   - Uptime monitoring
   - Performance alerts

4. **Backup Strategy**
   - Daily database backups
   - Archive old documents
   - Document storage plan

## Scaling Considerations

### Database Scaling
- PostgreSQL connection pooling
- Read replicas for high traffic
- Archive old data

### Storage Scaling
- S3 bucket for large files
- CDN for asset delivery
- Automatic cleanup policies

### Application Scaling
- Load balancing
- Horizontal scaling
- Caching layer (Redis)

## Maintenance

### Regular Tasks
- [ ] Monitor disk usage
- [ ] Check error logs
- [ ] Update dependencies
- [ ] Review security
- [ ] Backup databases
- [ ] Test disaster recovery

### Version Updates
```bash
# Check for updates
npm outdated

# Update packages
npm update

# Major version updates (test carefully)
npm install @package@latest
```

## Support and Documentation

- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com)
- [Firebase Docs](https://firebase.google.com/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Vite Docs](https://vitejs.dev)

---

**Successfully deployed! Monitor your application and iterate based on user feedback.**
