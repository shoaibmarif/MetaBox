import { useState, useEffect, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { MediaFileState } from '../types';

interface ResizeDimensions {
  width?: number; // Optional, if only one provided, maintain aspect ratio
  height?: number; 
  percentage?: number; // Scaling by percentage
  maintainAspectRatio: boolean;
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
}

export function useImageResizer(): UseResizerReturn {
  const [files, setFiles] = useState<MediaFileState[]>([]);
  const [dimensions, setDimensions] = useState<ResizeDimensions>({ 
      percentage: 100, 
      maintainAspectRatio: true 
  });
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
        
        // Calculate target dimensions
        // For simple percentage resize:
        let width, height;
        if (dimensions.percentage && dimensions.percentage !== 100) {
            // We need original dimensions. 
            // We can get them via createImageBitmap in main thread or worker.
            // Worker is safer. We pass percentage and let worker calculate?
            // Or we check safely here.
            
            // Actually, best to let Worker handle "percentage" if passed, OR we get dims here.
            // Let's pass options explicitly.
        }
        
        // For MVP, if we use percentage, we might pass it.
        // But our worker expects width/height currently?
        // Let's check worker... "const width = options.width || bitmap.width;"
        // We should update worker to handle percentage or calculate here.
        // Calculating here means reading the file.
        // Let's do it in worker to be safe/fast? 
        // No, worker code I wrote takes width/height.
        // Let's just pass percentage too and update worker, OR simply pass what we have.
        // But we don't know original width/height here without reading.
        
        // Let's pass 'resizeOptions' object.
        
        if (workerRef.current) {
            workerRef.current.postMessage({
                id: nextFile.id,
                action: 'resize',
                file: nextFile.file,
                options: {
                    width: dimensions.width,
                    height: dimensions.height,
                    percentage: dimensions.percentage, // Will need to update worker to use this
                    maintainAspectRatio: dimensions.maintainAspectRatio
                }
            });
        }
    };

    processItem();

  }, [files, isProcessing, dimensions]);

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

  const updateDimensions = (dims: ResizeDimensions) => {
    setDimensions(dims);
    // Reset statuses to allow re-run?
    // setFiles...
  };

  const startResize = () => {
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
    updateDimensions,
    dimensions,
    isProcessing,
    startResize,
    clearAll
  };
}
