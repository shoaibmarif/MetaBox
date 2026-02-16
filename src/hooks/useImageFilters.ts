import { useState, useEffect, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { MediaFileState } from '../types';

export interface FilterOptions {
  brightness: number;
  contrast: number;
  saturate: number;
  grayscale: number;
  sepia: number;
  blur: number;
  invert: number;
}

interface UseFiltersReturn {
  files: MediaFileState[];
  addFiles: (newFiles: File[]) => void;
  removeFile: (id: string) => void;
  selectedFileId: string | null;
  selectFile: (id: string | null) => void;
  applyFilter: (id: string, options: FilterOptions) => void;
  isProcessing: boolean;
  clearAll: () => void;
}

export function useImageFilters(): UseFiltersReturn {
  const [files, setFiles] = useState<MediaFileState[]>([]);
  const [selectedFileId, setSelectedFileId] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const workerRef = useRef<Worker | null>(null);

  useEffect(() => {
    workerRef.current = new Worker(new URL('../workers/image.worker.ts', import.meta.url));

    workerRef.current.onmessage = (event) => {
      const { id, success, result, error } = event.data;

      setFiles(prev => prev.map(f => {
        if (f.id !== id) return f;

        if (success) {
          let resultFile: File | Blob = result.file;
          if (result.buffer) {
            resultFile = new File([result.buffer], result.name || `filtered-${f.format.split('/')[1]}`, { type: result.type });
          }

          return {
            ...f,
            status: 'completed',
            result: resultFile,
            resultSize: result.resultSize,
            progress: 100
          };
        } else {
          return {
            ...f,
            status: 'error',
            error: error || 'Unknown error'
          };
        }
      }));
      setIsProcessing(false);
    };

    return () => {
      workerRef.current?.terminate();
    };
  }, []);

  const addFiles = (newFiles: File[]) => {
    const newEntries: MediaFileState[] = newFiles.map(f => ({
      id: uuidv4(),
      file: f,
      type: 'image',
      status: 'idle',
      progress: 0,
      originalSize: f.size,
      format: f.type,
      thumbnail: URL.createObjectURL(f)
    }));

    setFiles(prev => [...prev, ...newEntries]);
    if (!selectedFileId && newEntries.length > 0) {
      setSelectedFileId(newEntries[0].id);
    }
  };

  const removeFile = (id: string) => {
    setFiles(prev => {
      const file = prev.find(f => f.id === id);
      if (file?.thumbnail) URL.revokeObjectURL(file.thumbnail);

      const next = prev.filter(f => f.id !== id);
      if (id === selectedFileId) {
        setSelectedFileId(next.length > 0 ? next[0].id : null);
      }
      return next;
    });
  };

  const selectFile = (id: string | null) => {
    setSelectedFileId(id);
  };

  const applyFilter = async (id: string, options: FilterOptions) => {
    const file = files.find(f => f.id === id);
    if (!file || !workerRef.current) return;

    setIsProcessing(true);
    setFiles(prev => prev.map(f => f.id === id ? { ...f, status: 'processing' } : f));

    const buffer = await file.file.arrayBuffer();

    workerRef.current.postMessage({
      id: file.id,
      action: 'filter',
      fileBuffer: buffer,
      fileName: file.file.name,
      fileType: file.file.type,
      options: options
    }, [buffer]);
  };

  const clearAll = () => {
    setFiles([]);
    setSelectedFileId(null);
    setIsProcessing(false);
  };

  return {
    files,
    addFiles,
    removeFile,
    selectedFileId,
    selectFile,
    applyFilter,
    isProcessing,
    clearAll
  };
}
