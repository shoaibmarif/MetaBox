import { useState, useEffect, useRef, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { MediaFileState } from '../types';

interface UseConverterReturn {
  files: MediaFileState[];
  addFiles: (newFiles: File[]) => void;
  removeFile: (id: string) => void;
  updateFormat: (id: string, format: string) => void;
  updateAllFormats: (format: string) => void;
  targetFormat: string;
  isProcessing: boolean;
  startConversion: () => void;
  clearAll: () => void;
  totalProcessingTime: number | null;
}

export function useImageConverter(): UseConverterReturn {
  const [files, setFiles] = useState<MediaFileState[]>([]);
  const [targetFormat, setTargetFormat] = useState('image/png');
  const [isProcessing, setIsProcessing] = useState(false);
  const [batchStartTime, setBatchStartTime] = useState<number | null>(null);
  const [batchEndTime, setBatchEndTime] = useState<number | null>(null);
  const workerRef = useRef<Worker | null>(null);
  const startTimes = useRef<Record<string, number>>({});

  useEffect(() => {
    workerRef.current = new Worker(new URL('../workers/image.worker.ts', import.meta.url));

    workerRef.current.onmessage = (event) => {
      const { id, action, success, result, error, progress } = event.data;

      if (action === 'progress') {
        setFiles(prev => prev.map(f => f.id === id ? { ...f, progress: Math.max(10, Math.round(progress)) } : f));
        return;
      }

      setFiles(prev => prev.map(f => {
        if (f.id !== id) return f;

        if (success) {
          let resultFile: File | Blob = result.file;
          if (result.buffer) {
            resultFile = new File([result.buffer], result.name || `converted.${targetFormat.split('/')[1]}`, { type: result.type });
          }

          const duration = Date.now() - (startTimes.current[id] || Date.now());

          return {
            ...f,
            status: 'completed',
            result: resultFile,
            resultSize: result.resultSize,
            progress: 100,
            processingTime: duration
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

    const cpuCores = typeof navigator !== 'undefined' ? (navigator.hardwareConcurrency || 4) : 4;
    const CONCURRENCY_LIMIT = Math.max(2, Math.min(cpuCores - 1, 8));
    const processingFiles = files.filter(f => f.status === 'processing');
    const idleFiles = files.filter(f => f.status === 'idle');

    if (processingFiles.length >= CONCURRENCY_LIMIT) return;

    const availableSlots = CONCURRENCY_LIMIT - processingFiles.length;
    const filesToStart = idleFiles.slice(0, availableSlots);

    if (filesToStart.length === 0) {
      if (processingFiles.length === 0 && files.length > 0) {
        setIsProcessing(false);
        if (batchStartTime && !batchEndTime) setBatchEndTime(Date.now());
      }
      return;
    }

    // Mark as processing
    setFiles(prev => prev.map(f => {
      return filesToStart.find(fs => fs.id === f.id) ? { ...f, status: 'processing', progress: 5 } : f;
    }));

    // Dispatch to worker
    filesToStart.forEach(async (file) => {
      if (workerRef.current) {
        startTimes.current[file.id] = Date.now();
        const buffer = await file.file.arrayBuffer();

        // Use specific format if set on file, else global target
        const fmt = file.format || targetFormat;

        workerRef.current.postMessage({
          id: file.id,
          action: 'convert',
          fileBuffer: buffer,
          fileName: file.file.name,
          fileType: file.file.type,
          options: {
            fileType: fmt,
            quality: 0.9,
            forceCanvas: true // Use canvas for conversion
          }
        }, [buffer]);
      }
    });

  }, [files, isProcessing, targetFormat]);

  const addFiles = (newFiles: File[]) => {
    const newEntries: MediaFileState[] = newFiles.map(f => ({
      id: uuidv4(),
      file: f,
      type: 'image',
      status: 'idle',
      progress: 0,
      originalSize: f.size,
      format: targetFormat,
      thumbnail: URL.createObjectURL(f)
    }));

    setFiles(prev => [...prev, ...newEntries]);
    setIsProcessing(true);
    if (!isProcessing) {
      setBatchStartTime(Date.now());
      setBatchEndTime(null);
    }
  };

  const removeFile = (id: string) => {
    setFiles(prev => {
      const file = prev.find(f => f.id === id);
      if (file?.thumbnail) URL.revokeObjectURL(file.thumbnail);
      return prev.filter(f => f.id !== id);
    });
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
      status: 'idle',
      progress: 0,
      result: undefined
    })));
    setIsProcessing(true);
    setBatchStartTime(Date.now());
    setBatchEndTime(null);
  };

  const clearAll = () => {
    setFiles([]);
    setIsProcessing(false);
    setBatchStartTime(null);
    setBatchEndTime(null);
  };

  const totalProcessingTime = batchStartTime && batchEndTime ? batchEndTime - batchStartTime : null;

  return {
    files,
    addFiles,
    removeFile,
    updateFormat,
    updateAllFormats,
    targetFormat,
    isProcessing,
    startConversion,
    clearAll,
    totalProcessingTime
  };
}
