# Supabase Setup Guide

Complete guide to set up Supabase for DocScribe OCR PDF Generator.

## Prerequisites

- Supabase account (free tier available at [supabase.com](https://supabase.com))
- Project created in Supabase dashboard

## Step 1: Create Database Tables

Navigate to the SQL Editor in your Supabase dashboard and run the following SQL:

```sql
-- Create the PDFs table
CREATE TABLE IF NOT EXISTS pdfs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID,
  title VARCHAR(255) NOT NULL,
  extracted_text TEXT,
  image_urls TEXT[] DEFAULT '{}',
  pdf_url VARCHAR(500),
  file_size INTEGER,
  page_count INTEGER DEFAULT 1,
  tags TEXT[] DEFAULT '{}',
  is_favorite BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_pdfs_user_id ON pdfs(user_id);
CREATE INDEX IF NOT EXISTS idx_pdfs_created_at ON pdfs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_pdfs_title ON pdfs USING GIN(to_tsvector('english', title));

-- Add RLS (Row Level Security) policies
ALTER TABLE pdfs ENABLE ROW LEVEL SECURITY;

-- Allow all users to read and write (for public use)
-- Note: In production, restrict this to authenticated users only
CREATE POLICY "Allow all operations" ON pdfs
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- Optional: For authenticated users only (recommended for production)
-- CREATE POLICY "Authenticated users can manage own data" ON pdfs
--   FOR ALL
--   USING (auth.uid() = user_id)
--   WITH CHECK (auth.uid() = user_id);
```

## Step 2: Create Storage Bucket

1. Go to **Storage** in your Supabase dashboard
2. Click **Create new bucket**
3. Name it `pdfs`
4. Choose **Public** (or Private if you want to restrict access)
5. Click **Create bucket**

### Set Storage Policies

Go to Storage → pdfs → Policies and add:

```sql
-- Allow anyone to upload files
CREATE POLICY "Allow public uploads" ON storage.objects
  FOR INSERT
  WITH CHECK (bucket_id = 'pdfs');

-- Allow anyone to read files
CREATE POLICY "Allow public read" ON storage.objects
  FOR SELECT
  USING (bucket_id = 'pdfs');

-- Allow anyone to delete their own files
CREATE POLICY "Allow public delete" ON storage.objects
  FOR DELETE
  USING (bucket_id = 'pdfs');
```

## Step 3: Get API Keys

1. Go to **Settings** → **API** in Supabase dashboard
2. Find these keys:
   - **Project URL**: Under "Project API Keys"
   - **Anon Public**: Under "Project API Keys"

3. Copy these values to `.env.local`:
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGc...your-anon-key-here
   ```

## Step 4: Enable Authentication (Optional)

If you want to add user authentication:

1. Go to **Authentication** → **Providers**
2. Enable desired providers (Google, GitHub, Email, etc.)
3. Configure OAuth credentials if needed
4. Update the auth context in the app to use Supabase Auth

### Example: Email Authentication
```javascript
// In contexts/AuthContext.js
import { supabaseClient } from '../services/supabase';

export async function signUp(email, password) {
  const { data, error } = await supabaseClient.auth.signUp({
    email,
    password,
  });
  return { data, error };
}

export async function signIn(email, password) {
  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email,
    password,
  });
  return { data, error };
}
```

## Step 5: Configure Row-Level Security (RLS)

For production, implement proper RLS policies:

```sql
-- Create policies for authenticated users only
CREATE POLICY "Users can only see their own data" ON pdfs
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can only create their own data" ON pdfs
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can only update their own data" ON pdfs
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can only delete their own data" ON pdfs
  FOR DELETE
  USING (auth.uid() = user_id);
```

## Step 6: Set Up Realtime (Optional)

Enable real-time database updates:

1. Go to **Database** → **Replication** in Supabase dashboard
2. Enable replication for the `pdfs` table
3. Listen for changes in your app:

```javascript
// In services/supabase.js
export function subscribeToChanges(callback) {
  return supabaseClient
    .from('pdfs')
    .on('*', (payload) => {
      callback(payload);
    })
    .subscribe();
}
```

## Database Schema Details

### PDFs Table

| Column | Type | Description |
|--------|------|-------------|
| `id` | UUID | Primary key |
| `user_id` | UUID | Owner of the document (optional) |
| `title` | VARCHAR(255) | Document title |
| `extracted_text` | TEXT | Full extracted text content |
| `image_urls` | TEXT[] | Array of image URLs |
| `pdf_url` | VARCHAR(500) | URL to download the PDF |
| `file_size` | INTEGER | PDF file size in bytes |
| `page_count` | INTEGER | Number of pages |
| `tags` | TEXT[] | Array of tags for organization |
| `is_favorite` | BOOLEAN | Favorite flag |
| `created_at` | TIMESTAMP | Creation timestamp |
| `updated_at` | TIMESTAMP | Last update timestamp |

## Backup and Restore

### Backup Database
```bash
# Using pg_dump
pg_dump "postgresql://postgres:password@db.supabase.co:5432/postgres" > backup.sql
```

### Restore Database
```bash
psql "postgresql://postgres:password@db.supabase.co:5432/postgres" < backup.sql
```

## Monitoring and Maintenance

### Check Database Size
```sql
SELECT 
  sum(pg_total_relation_size(schemaname||'.'||tablename))::big_int AS size
FROM pg_tables
WHERE schemaname NOT IN ('pg_catalog', 'information_schema');
```

### View Logs
1. Go to **Logs** in Supabase dashboard
2. Monitor database queries and performance

### Optimize Queries
```sql
-- Create composite index for common queries
CREATE INDEX idx_pdfs_user_created ON pdfs(user_id, created_at DESC);

-- Analyze query performance
EXPLAIN ANALYZE
SELECT * FROM pdfs WHERE user_id = 'user-uuid' ORDER BY created_at DESC;
```

## Troubleshooting

### Connection Issues
- Verify API keys are correct
- Check if project is in "paused" state (upgrade if on free tier)
- Ensure database is running

### Storage Issues
- Check bucket permissions
- Verify file upload size limits
- Monitor storage quota

### RLS Issues
- Enable RLS for security
- Test policies before going to production
- Use `--jwt-secret` for local testing

### Performance Issues
- Add indexes for frequently queried columns
- Use pagination for large datasets
- Monitor database logs

## Production Checklist

- [ ] Enable RLS on all tables
- [ ] Set up proper authentication
- [ ] Configure backup strategy
- [ ] Set up monitoring and alerts
- [ ] Optimize database indexes
- [ ] Enable connection pooling
- [ ] Configure CORS if needed
- [ ] Set up SSL/TLS certificates
- [ ] Enable WAF (Web Application Firewall)
- [ ] Implement rate limiting
- [ ] Set up audit logging

## Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase CLI Reference](https://supabase.com/docs/reference/cli/introduction)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)

## Support

For Supabase-specific issues:
- Visit [Supabase Docs](https://supabase.com/docs)
- Check [GitHub Discussions](https://github.com/supabase/supabase/discussions)
- Contact Supabase Support
