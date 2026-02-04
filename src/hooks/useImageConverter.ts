import { useState, useEffect, useRef, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { MediaFileState } from '../types';

interface UseConverterReturn {
  files: MediaFileState[];
  addFiles: (newFiles: File[]) => void;
  removeFile: (id: string) => void;
  updateFormat: (id: string, format: string) => void;
  updateAllFormats: (format: string) => void;
  targetFormat: string; // Global target
  isProcessing: boolean;
  startConversion: () => void;
  clearAll: () => void;
}

export function useImageConverter(): UseConverterReturn {
  const [files, setFiles] = useState<MediaFileState[]>([]);
  const [targetFormat, setTargetFormat] = useState('image/png');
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
                action: 'convert', 
                file: nextFile.file,
                options: {
                    fileType: nextFile.format || targetFormat,
                    useWebWorker: false,
                    initialQuality: 0.9 
                }
            });
        }
    };

    processItem();

  }, [files, isProcessing, targetFormat]);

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
      format: targetFormat // Initial format
    }));
    
    setFiles(prev => [...prev, ...newEntries]);
  };

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  const updateFormat = (id: string, format: string) => {
    setFiles(prev => prev.map(f => f.id === id ? { ...f, format, status: 'idle', result: undefined } : f));
  };

  const updateAllFormats = (format: string) => {
    setTargetFormat(format);
    setFiles(prev => prev.map(f => ({ ...f, format, status: 'idle', result: undefined })));
  };

  const startConversion = () => {
    setFiles(prev => prev.map(f => ({
        ...f,
        status: f.status === 'completed' ? 'idle' : f.status === 'error' ? 'idle' : 'idle',
        progress: 0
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
    updateFormat,
    updateAllFormats,
    targetFormat,
    isProcessing,
    startConversion,
    clearAll
  };
}
