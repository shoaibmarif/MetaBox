import { useState, useEffect, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { MediaFileState } from '../types';

export interface ResizeDimensions {
  width?: number;
  height?: number;
  percentage?: number;
  maintainAspectRatio: boolean;
  mode: 'percentage' | 'dimensions';
}

interface UseResizerReturn {
  files: MediaFileState[];
  addFiles: (newFiles: File[]) => void;
  removeFile: (id: string) => void;
  updateDimensions: (dims: ResizeDimensions) => void;
  dimensions: ResizeDimensions;
  isProcessing: boolean;
  startResize: () => void;
  clearAll: () => void;
  totalProcessingTime: number | null;
}

export function useImageResizer(): UseResizerReturn {
  const [files, setFiles] = useState<MediaFileState[]>([]);
  const [dimensions, setDimensions] = useState<ResizeDimensions>({
    percentage: 50,
    maintainAspectRatio: true,
    mode: 'percentage'
  });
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
            // Create file from buffer. Name might vary?
            resultFile = new File([result.buffer], result.name || `resized.${f.format.split('/')[1]}`, { type: result.type });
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

    setFiles(prev => prev.map(f => {
      return filesToStart.find(fs => fs.id === f.id) ? { ...f, status: 'processing', progress: 5 } : f;
    }));

    filesToStart.forEach(async (file) => {
      if (workerRef.current) {
        startTimes.current[file.id] = Date.now();
        const buffer = await file.file.arrayBuffer();

        workerRef.current.postMessage({
          id: file.id,
          action: 'resize',
          fileBuffer: buffer,
          fileName: file.file.name,
          fileType: file.file.type,
          options: {
            width: dimensions.mode === 'dimensions' ? dimensions.width : undefined,
            height: dimensions.mode === 'dimensions' ? dimensions.height : undefined,
            percentage: dimensions.mode === 'percentage' ? dimensions.percentage : undefined,
            maintainAspectRatio: dimensions.maintainAspectRatio, // Worker doesn't use this directly in 'percentage' mode but good to have
            quality: 0.9
          }
        }, [buffer]);
      }
    });

  }, [files, isProcessing, dimensions]);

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

  const updateDimensions = (dims: ResizeDimensions) => {
    setDimensions(dims);
    // If we change dimensions, we should probably reset processed files?
    // User might want to try different sizes.
    // Let's NOT auto-reset status, but allow user to click "Resize All" to re-run.
    // But "Resize All" effectively resets status.
  };

  const startResize = () => {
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
    updateDimensions,
    dimensions,
    isProcessing,
    startResize,
    clearAll,
    totalProcessingTime
  };
}
