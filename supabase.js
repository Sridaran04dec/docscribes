import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
// Replace these with your Supabase credentials
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabaseClient = SUPABASE_URL && SUPABASE_KEY
  ? createClient(SUPABASE_URL, SUPABASE_KEY)
  : null;

// Tables
const PDFS_TABLE = 'pdfs';
const STORAGE_BUCKET = 'pdfs';

// Save PDF metadata to database
export async function savePDFMetadata(data) {
  if (!supabaseClient) throw new Error('Supabase not configured');

  const {
    title,
    extractedText,
    imageUrls,
    pdfUrl,
    fileSize,
    pageCount,
    tags = [],
  } = data;

  const { data: result, error } = await supabaseClient
    .from(PDFS_TABLE)
    .insert([{
      title,
      extracted_text: extractedText,
      image_urls: imageUrls,
      pdf_url: pdfUrl,
      file_size: fileSize,
      page_count: pageCount,
      tags,
      created_at: new Date().toISOString(),
      is_favorite: false,
    }])
    .select();

  if (error) throw new Error(error.message);
  return result?.[0];
}

// Get PDF list with filters
export async function getPDFList(filters = {}) {
  if (!supabaseClient) throw new Error('Supabase not configured');

  const { sortBy = 'created_at', order = 'desc', limit = 50, offset = 0 } = filters;

  let query = supabaseClient
    .from(PDFS_TABLE)
    .select('*', { count: 'exact' })
    .order(sortBy, { ascending: order === 'asc' })
    .range(offset, offset + limit - 1);

  const { data, error, count } = await query;

  if (error) throw new Error(error.message);
  return { data, count };
}

// Update PDF metadata
export async function updatePDFMetadata(id, updates) {
  if (!supabaseClient) throw new Error('Supabase not configured');

  const { data, error } = await supabaseClient
    .from(PDFS_TABLE)
    .update(updates)
    .eq('id', id)
    .select();

  if (error) throw new Error(error.message);
  return data?.[0];
}

// Delete PDF
export async function deletePDF(id) {
  if (!supabaseClient) throw new Error('Supabase not configured');

  const { error } = await supabaseClient
    .from(PDFS_TABLE)
    .delete()
    .eq('id', id);

  if (error) throw new Error(error.message);
}

// Search PDFs
export async function searchPDFs(query) {
  if (!supabaseClient) throw new Error('Supabase not configured');

  const { data, error } = await supabaseClient
    .from(PDFS_TABLE)
    .select('*')
    .ilike('title', `%${query}%`)
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return data;
}

// Upload file to storage
export async function uploadFile(file, path) {
  if (!supabaseClient) throw new Error('Supabase not configured');

  const { data, error } = await supabaseClient.storage
    .from(STORAGE_BUCKET)
    .upload(path, file, { upsert: false });

  if (error) throw new Error(error.message);

  // Get public URL
  const { data: { publicUrl } } = supabaseClient.storage
    .from(STORAGE_BUCKET)
    .getPublicUrl(path);

  return { path: data.path, publicUrl };
}

// Delete file from storage
export async function deleteFile(path) {
  if (!supabaseClient) throw new Error('Supabase not configured');

  const { error } = await supabaseClient.storage
    .from(STORAGE_BUCKET)
    .remove([path]);

  if (error) throw new Error(error.message);
}

// Get file URL
export function getFileUrl(path) {
  if (!supabaseClient) return null;

  const { data: { publicUrl } } = supabaseClient.storage
    .from(STORAGE_BUCKET)
    .getPublicUrl(path);

  return publicUrl;
}

// Duplicate PDF
export async function duplicatePDF(sourceId) {
  if (!supabaseClient) throw new Error('Supabase not configured');

  const { data: source, error: fetchError } = await supabaseClient
    .from(PDFS_TABLE)
    .select('*')
    .eq('id', sourceId)
    .single();

  if (fetchError) throw new Error(fetchError.message);

  const { data: newPDF, error: insertError } = await supabaseClient
    .from(PDFS_TABLE)
    .insert([{
      ...source,
      id: undefined,
      title: `${source.title} (copy)`,
      created_at: new Date().toISOString(),
    }])
    .select();

  if (insertError) throw new Error(insertError.message);
  return newPDF?.[0];
}

// Batch operations
export async function batchDelete(ids) {
  if (!supabaseClient) throw new Error('Supabase not configured');

  const { error } = await supabaseClient
    .from(PDFS_TABLE)
    .delete()
    .in('id', ids);

  if (error) throw new Error(error.message);
}
