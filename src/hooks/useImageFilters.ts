import { useState, useEffect, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { MediaFileState } from '../types';

interface FilterSettings {
  brightness: number; // 0-200, default 100
  contrast: number;   // 0-200, default 100
  saturate: number;   // 0-200, default 100
  grayscale: number;  // 0-100, default 0
  sepia: number;      // 0-100, default 0
  blur: number;       // 0-20 (px), default 0
  invert: number;     // 0-100, default 0
}

const DEFAULT_FILTERS: FilterSettings = {
  brightness: 100,
  contrast: 100,
  saturate: 100,
  grayscale: 0,
  sepia: 0,
  blur: 0,
  invert: 0
};

interface UseFiltersReturn {
  files: MediaFileState[];
  addFiles: (newFiles: File[]) => void;
  removeFile: (id: string) => void;
  updateFilters: (settings: FilterSettings) => void;
  filters: FilterSettings;
  isProcessing: boolean;
  applyFilters: () => void;
  clearAll: () => void;
  resetFilters: () => void;
}

export function useImageFilters(): UseFiltersReturn {
  const [files, setFiles] = useState<MediaFileState[]>([]);
  const [filters, setFilters] = useState<FilterSettings>(DEFAULT_FILTERS);
  const [isProcessing, setIsProcessing] = useState(false);
  const workerRef = useRef<Worker | null>(null);

  useEffect(() => {
    workerRef.current = new Worker(new URL('../workers/image.worker.ts', import.meta.url));
    
    workerRef.current.onmessage = (event) => {
      const { id, success, result, error } = event.data;
      
      setFiles(prev => prev.map(f => {
        if (f.id !== id) return f;
        if (success) {
          return {
            ...f,
            status: 'completed',
            result: result.file,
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
    };

    return () => {
      workerRef.current?.terminate();
    };
  }, []);

  // Queue Driver
  useEffect(() => {
    if (!isProcessing) return;

    const nextFile = files.find(f => f.status === 'idle');
    const currentlyProcessing = files.some(f => f.status === 'processing');

    if (!nextFile) {
        if (!currentlyProcessing && files.length > 0) {
             setIsProcessing(false);
        }
        return;
    }

    if (currentlyProcessing) return;

    const processItem = async () => {
        setFiles(prev => prev.map(f => f.id === nextFile.id ? { ...f, status: 'processing', progress: 10 } : f));
        
        if (workerRef.current) {
            workerRef.current.postMessage({
                id: nextFile.id,
                action: 'filter',
                file: nextFile.file,
                options: filters
            });
        }
    };

    processItem();

  }, [files, isProcessing, filters]);

  const addFiles = (newFiles: File[]) => {
    if (files.length + newFiles.length > 30) {
      alert("Max 30 images allowed");
      return;
    }
    
    const newEntries: MediaFileState[] = newFiles.map(f => ({
      id: uuidv4(),
      file: f,
      type: 'image',
      status: 'idle',
      progress: 0,
      originalSize: f.size,
      format: f.type
    }));
    
    setFiles(prev => [...prev, ...newEntries]);
  };

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  const updateFilters = (settings: FilterSettings) => {
    setFilters(settings);
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const applyFilters = () => {
    setFiles(prev => prev.map(f => ({
        ...f,
        status: 'idle',
        progress: 0,
        result: undefined
    })));
    setIsProcessing(true);
  };
  
  const clearAll = () => {
    setFiles([]);
    setIsProcessing(false);
  };

  return {
    files,
    addFiles,
    removeFile,
    updateFilters,
    filters,
    isProcessing,
    applyFilters,
    clearAll,
    resetFilters
  };
}
