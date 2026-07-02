import { useState, useCallback } from 'react';
import {
  savePDFMetadata,
  getPDFList,
  updatePDFMetadata,
  deletePDF,
  searchPDFs,
  uploadFile,
  deleteFile,
} from './supabase';

function useSupabaseDB() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const save = useCallback(async (data) => {
    setLoading(true);
    setError(null);

    try {
      const result = await savePDFMetadata(data);
      setLoading(false);
      return result;
    } catch (err) {
      const errorMessage = err?.message || 'Failed to save PDF';
      setError(errorMessage);
      setLoading(false);
      throw err;
    }
  }, []);

  const getList = useCallback(async (filters = {}) => {
    setLoading(true);
    setError(null);

    try {
      const result = await getPDFList(filters);
      setLoading(false);
      return result?.data || [];
    } catch (err) {
      const errorMessage = err?.message || 'Failed to fetch PDFs';
      setError(errorMessage);
      setLoading(false);
      throw err;
    }
  }, []);

  const update = useCallback(async (id, data) => {
    setLoading(true);
    setError(null);

    try {
      const result = await updatePDFMetadata(id, data);
      setLoading(false);
      return result;
    } catch (err) {
      const errorMessage = err?.message || 'Failed to update PDF';
      setError(errorMessage);
      setLoading(false);
      throw err;
    }
  }, []);

  const remove = useCallback(async (id) => {
    setLoading(true);
    setError(null);

    try {
      await deletePDF(id);
      setLoading(false);
    } catch (err) {
      const errorMessage = err?.message || 'Failed to delete PDF';
      setError(errorMessage);
      setLoading(false);
      throw err;
    }
  }, []);

  const search = useCallback(async (query) => {
    setLoading(true);
    setError(null);

    try {
      const result = await searchPDFs(query);
      setLoading(false);
      return result || [];
    } catch (err) {
      const errorMessage = err?.message || 'Search failed';
      setError(errorMessage);
      setLoading(false);
      throw err;
    }
  }, []);

  const uploadToStorage = useCallback(async (file, path) => {
    setError(null);

    try {
      const result = await uploadFile(file, path);
      return result;
    } catch (err) {
      const errorMessage = err?.message || 'Upload failed';
      setError(errorMessage);
      throw err;
    }
  }, []);

  const removeFromStorage = useCallback(async (path) => {
    setError(null);

    try {
      await deleteFile(path);
    } catch (err) {
      const errorMessage = err?.message || 'Delete failed';
      setError(errorMessage);
      throw err;
    }
  }, []);

  const reset = useCallback(() => {
    setLoading(false);
    setError(null);
  }, []);

  return {
    save,
    getList,
    update,
    remove,
    search,
    uploadToStorage,
    removeFromStorage,
    loading,
    error,
    reset,
  };
}

export default useSupabaseDB;
