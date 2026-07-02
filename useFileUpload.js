import { useState, useCallback, useRef } from 'react';

function useFileUpload(maxFiles = 10, maxSizeMB = 50) {
  const [files, setFiles] = useState([]);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const validateFiles = useCallback((newFiles) => {
    const errors = [];
    const validFiles = [];
    const maxSizeBytes = maxSizeMB * 1024 * 1024;

    Array.from(newFiles).forEach((file) => {
      // Check file type
      if (!file.type.startsWith('image/')) {
        errors.push(`${file.name} is not an image file`);
        return;
      }

      // Check file size
      if (file.size > maxSizeBytes) {
        errors.push(`${file.name} exceeds ${maxSizeMB}MB limit`);
        return;
      }

      validFiles.push(file);
    });

    // Check total files
    if (files.length + validFiles.length > maxFiles) {
      errors.push(`Maximum ${maxFiles} files allowed`);
    }

    if (errors.length > 0) {
      setError(errors[0]);
      return null;
    }

    setError(null);
    return validFiles;
  }, [files.length, maxFiles, maxSizeMB]);

  const addFiles = useCallback((newFiles) => {
    const validated = validateFiles(newFiles);
    if (validated && validated.length > 0) {
      setFiles((prev) => [
        ...prev,
        ...validated.map((file, idx) => ({
          id: `${Date.now()}-${idx}`,
          file,
          preview: URL.createObjectURL(file),
        })),
      ]);
    }
  }, [validateFiles]);

  const removeFile = useCallback((id) => {
    setFiles((prev) => {
      const fileToRemove = prev.find((f) => f.id === id);
      if (fileToRemove?.preview) {
        URL.revokeObjectURL(fileToRemove.preview);
      }
      return prev.filter((f) => f.id !== id);
    });
  }, []);

  const reorderFiles = useCallback((fromIndex, toIndex) => {
    setFiles((prev) => {
      const newFiles = [...prev];
      const [removed] = newFiles.splice(fromIndex, 1);
      newFiles.splice(toIndex, 0, removed);
      return newFiles;
    });
  }, []);

  const clearAll = useCallback(() => {
    files.forEach((f) => {
      if (f.preview) URL.revokeObjectURL(f.preview);
    });
    setFiles([]);
    setError(null);
  }, [files]);

  const triggerGalleryUpload = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const triggerCameraCapture = useCallback(() => {
    cameraInputRef.current?.click();
  }, []);

  const handleFileInputChange = useCallback((e) => {
    addFiles(e.target.files);
    if (fileInputRef.current) fileInputRef.current.value = '';
  }, [addFiles]);

  const handleCameraInputChange = useCallback((e) => {
    addFiles(e.target.files);
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  }, [addFiles]);

  return {
    files,
    error,
    setError,
    addFiles,
    removeFile,
    reorderFiles,
    clearAll,
    triggerGalleryUpload,
    triggerCameraCapture,
    handleFileInputChange,
    handleCameraInputChange,
    fileInputRef,
    cameraInputRef,
  };
}

export default useFileUpload;
