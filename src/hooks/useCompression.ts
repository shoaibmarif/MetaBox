import { useState, useEffect, useRef, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { MediaFileState } from '../types';

interface UseCompressionReturn {
  files: MediaFileState[];
  addFiles: (newFiles: File[]) => void;
  removeFile: (id: string) => void;
  updateQuality: (q: number) => void;
  quality: number;
  removeExif: boolean;
  updateRemoveExif: (val: boolean) => void;
  isProcessing: boolean;
  startCompression: () => void;
  clearAll: () => void;
  totalProcessingTime: number | null;
  autoConvert: boolean;
  setAutoConvert: (val: boolean) => void;
  targetFormats: string[];
  setTargetFormats: (formats: string[]) => void;
}

export function useCompression(): UseCompressionReturn {
  const [files, setFiles] = useState<MediaFileState[]>([]);
  const [quality, setQuality] = useState(0.85);
  const [removeExif, setRemoveExif] = useState(true);
  const [autoConvert, setAutoConvert] = useState(false);
  const [targetFormats, setTargetFormats] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [batchStartTime, setBatchStartTime] = useState<number | null>(null);
  const [batchEndTime, setBatchEndTime] = useState<number | null>(null);
  const workerRef = useRef<Worker | null>(null);
  const startTimes = useRef<Record<string, number>>({});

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

  useEffect(() => {
    workerRef.current = new Worker(new URL('../workers/image.worker.ts', import.meta.url));

    workerRef.current.onmessage = (event) => {
      const { id, action, success, result, error, progress } = event.data;

      if (action === 'progress') {
        setFiles(prev => prev.map(f => {
          if (f.id !== id) return f;
          return { ...f, progress: Math.max(10, Math.round(progress)) }; // Ensure at least 10%
        }));
        return;
      }

      setFiles(prev => prev.map(f => {
        if (f.id !== id) return f;
        if (success) {
          // Reconstruct file from transferred buffer if available
          let resultFile: File | Blob = result.file;
          if (result.buffer) {
            resultFile = new File([result.buffer], result.name, { type: result.type });
          }

          const duration = Date.now() - (startTimes.current[id] || Date.now());

          // Hydrate outputs if present
          const processedOutputs = result.outputs?.map((o: any) => {
            if (o.buffer) {
              return {
                ...o,
                blob: new File([o.buffer], o.name || `output.${o.type.split('/')[1]}`, { type: o.type })
              };
            }
            return o;
          });

          return {
            ...f,
            status: 'completed',
            result: resultFile,
            resultSize: result.resultSize,
            progress: 100,
            processingTime: duration,
            outputs: processedOutputs // Store hydrated multi-format outputs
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
  }, [processNext]);

  // Effect to drive the queue
  useEffect(() => {
    if (!isProcessing) return;

    const cpuCores = typeof navigator !== 'undefined' ? (navigator.hardwareConcurrency || 4) : 4;
    const CONCURRENCY_LIMIT = Math.max(2, Math.min(cpuCores - 1, 8)); // Use cores-1 to keep UI smooth, min 2, max 8
    const processingFiles = files.filter(f => f.status === 'processing');
    const idleFiles = files.filter(f => f.status === 'idle');

    if (processingFiles.length >= CONCURRENCY_LIMIT) return;

    const availableSlots = CONCURRENCY_LIMIT - processingFiles.length;
    const filesToStart = idleFiles.slice(0, availableSlots);

    if (filesToStart.length === 0) {
      if (processingFiles.length === 0 && files.length > 0) {
        setIsProcessing(false);
        if (batchStartTime && !batchEndTime) {
          setBatchEndTime(Date.now());
        }
      }
      return;
    }

    // Start processing batch
    setFiles(prev => prev.map(f => {
      const match = filesToStart.find(ts => ts.id === f.id);
      return match ? { ...f, status: 'processing', progress: 10 } : f;
    }));

    filesToStart.forEach(async (file) => {
      if (workerRef.current) {
        startTimes.current[file.id] = Date.now();
        // Use Transferable Objects for zero-copy data transfer
        const buffer = await file.file.arrayBuffer();

        workerRef.current.postMessage({
          id: file.id,
          action: 'compress',
          fileBuffer: buffer,
          fileName: file.file.name,
          fileType: file.file.type,
          options: {
            quality,
            fileType: file.file.type,
            preserveExif: !removeExif,
            targetFormats: autoConvert ? targetFormats : undefined
          }
        }, [buffer]);
      }
    });

  }, [files, isProcessing, quality]);

  const addFiles = (newFiles: File[]) => {
    const newEntries: MediaFileState[] = newFiles.map(f => ({
      id: uuidv4(),
      file: f,
      type: 'image',
      status: 'idle',
      progress: 0,
      originalSize: f.size,
      format: f.type,
      quality: quality,
      thumbnail: URL.createObjectURL(f),
      outputs: []
    }));

    setFiles(prev => [...prev, ...newEntries]);
    setIsProcessing(true);

    // Start total timer if not already running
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

  const updateRemoveExif = (val: boolean) => {
    setRemoveExif(val);
    setFiles(prev => prev.map(f => ({
      ...f,
      status: 'idle',
      result: undefined
    })));
  };

  const updateTargetFormats = (formats: string[]) => {
    setTargetFormats(formats);
    // If autoConvert is on, maybe invalidate/reprocess?
    // For now, let user decide when to re-run or just applies to new/pending.
    // Ideally, changing settings while idle should set status to idle to allow re-run.
    if (autoConvert) {
      setFiles(prev => prev.map(f => ({ ...f, status: 'idle', result: undefined, outputs: [] })));
    }
  };

  const updateAutoConvert = (val: boolean) => {
    setAutoConvert(val);
    setFiles(prev => prev.map(f => ({ ...f, status: 'idle', result: undefined, outputs: [] })));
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
    setBatchStartTime(null);
    setBatchEndTime(null);
  };

  const totalProcessingTime = batchStartTime && batchEndTime ? batchEndTime - batchStartTime : null;

  return {
    files,
    addFiles,
    removeFile,
    updateQuality,
    quality,
    removeExif,
    updateRemoveExif,
    isProcessing,
    startCompression,
    clearAll,
    totalProcessingTime,
    autoConvert,
    setAutoConvert: updateAutoConvert,
    targetFormats,
    setTargetFormats: updateTargetFormats
  };
}
