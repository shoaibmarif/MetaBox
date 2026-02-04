import { useState, useEffect, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';

interface ZipFileItem {
  id: string;
  file: File;
}

interface UseZipReturn {
  files: ZipFileItem[];
  addFiles: (newFiles: File[]) => void;
  removeFile: (id: string) => void;
  createZip: (filename?: string) => void;
  isProcessing: boolean;
  progress: number;
  resultBlob: Blob | null;
  clearAll: () => void;
  error: string | null;
}

export function useZipCreator(): UseZipReturn {
  const [files, setFiles] = useState<ZipFileItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [error, setError] = useState<string | null>(null);
  const workerRef = useRef<Worker | null>(null);

  useEffect(() => {
    workerRef.current = new Worker(new URL('../workers/zip.worker.ts', import.meta.url));
    
    workerRef.current.onmessage = (event) => {
      const { type, percent, success, result, error: errMsg } = event.data;
      
      if (type === 'progress') {
          setProgress(percent);
      } else if (success) {
          setResultBlob(result);
          setIsProcessing(false);
          setProgress(100);
      } else if (errMsg) {
          setError(errMsg);
          setIsProcessing(false);
      } else if (success === false) { // Fallback
          setError("Unknown error");
          setIsProcessing(false);
      }
    };

    return () => {
      workerRef.current?.terminate();
    };
  }, []);

  const addFiles = (newFiles: File[]) => {
    const newEntries: ZipFileItem[] = newFiles.map(f => ({
      id: uuidv4(),
      file: f
    }));
    setFiles(prev => [...prev, ...newEntries]);
    setResultBlob(null); // Reset result on change
  };

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
    setResultBlob(null);
  };

  const createZip = () => {
    if (files.length === 0 || !workerRef.current) return;
    
    setIsProcessing(true);
    setProgress(0);
    setError(null);
    setResultBlob(null);

    const fileList = files.map(f => f.file);
    
    workerRef.current.postMessage({
        id: uuidv4(),
        action: 'create-zip',
        files: fileList,
        options: { compressionLevel: 'DEFLATE' }
    });
  };
  
  const clearAll = () => {
    setFiles([]);
    setResultBlob(null);
    setProgress(0);
    setError(null);
    setIsProcessing(false);
  };

  return {
    files,
    addFiles,
    removeFile,
    createZip,
    isProcessing,
    progress,
    resultBlob,
    clearAll,
    error
  };
}
