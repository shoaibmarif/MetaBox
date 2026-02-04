import { useState, useEffect, useRef, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { MediaFileState } from '../types';

interface UseCompressionReturn {
  files: MediaFileState[];
  addFiles: (newFiles: File[]) => void;
  removeFile: (id: string) => void;
  updateQuality: (q: number) => void;
  quality: number;
  isProcessing: boolean;
  startCompression: () => void;
  clearAll: () => void;
}

export function useCompression(): UseCompressionReturn {
  const [files, setFiles] = useState<MediaFileState[]>([]);
  const [quality, setQuality] = useState(0.8);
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

      // Continue queue
      processNext();
    };

    return () => {
      workerRef.current?.terminate();
    };
  }, []);

  const processNext = useCallback(() => {
    setIsProcessing(prevIsProcessing => {
        // This callback pattern for state update is good, but we need side effects.
        // We defer to visual effect or direct call.
        // Since we are inside onmessage, we can't reliably update state and read it instantly.
        // We'll trigger a re-check via effect.
        return prevIsProcessing; // Just keep current state?
    });
    // Actually, we just need to wake up the effect.
    // The effect depends on 'files', so updating files (setting status to completed) will trigger it.
  }, []);

  // Effect to drive the queue
  useEffect(() => {
    if (!isProcessing) return;

    // Find next idle file
    const nextFile = files.find(f => f.status === 'idle');
    const currentlyProcessing = files.some(f => f.status === 'processing');

    if (!nextFile) {
        if (!currentlyProcessing && files.length > 0) {
             setIsProcessing(false);
        }
        return;
    }

    if (currentlyProcessing) return;

    // Start processing
    const processItem = async () => {
        setFiles(prev => prev.map(f => f.id === nextFile.id ? { ...f, status: 'processing', progress: 10 } : f));
        
        if (workerRef.current) {
            workerRef.current.postMessage({
                id: nextFile.id,
                action: 'compress',
                file: nextFile.file,
                options: {
                    quality,
                    fileType: nextFile.file.type // Preserve type or allow change?
                }
            });
        }
    };

    processItem();

  }, [files, isProcessing, quality]);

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
      format: f.type,
      quality: quality
    }));
    
    setFiles(prev => [...prev, ...newEntries]);
  };

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  const updateQuality = (q: number) => {
    setQuality(q);
    // Invalidate completed files if desired?
    setFiles(prev => prev.map(f => ({
       ...f,
       status: 'idle',
       quality: q, // Update quality for future processing
       result: undefined
    })));
  };

  const startCompression = () => {
    // Reset any error/completed items? Maybe user wants to retry?
    // Usually 'start' means 'process pending'.
    // If we want to re-process all, we need to reset status.
    // The requirement says "Compress All" which usually implies processing everything.
    setFiles(prev => prev.map(f => ({
        ...f,
        status: f.status === 'error' ? 'idle' : f.status === 'completed' ? 'idle' : 'idle', // Reset all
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
    updateQuality,
    quality,
    isProcessing,
    startCompression,
    clearAll
  };
}
