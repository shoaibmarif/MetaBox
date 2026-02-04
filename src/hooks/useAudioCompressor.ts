import { useState, useEffect, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { MediaFileState } from '../types';

interface CompressionSettings {
  bitrate: string; // '64k', '128k', '192k', '320k'
  format: string;
}

interface UseAudioCompressorReturn {
  files: MediaFileState[];
  addFiles: (newFiles: File[]) => void;
  removeFile: (id: string) => void;
  updateSettings: (settings: CompressionSettings) => void;
  settings: CompressionSettings;
  isProcessing: boolean;
  startCompression: () => void;
  clearAll: () => void;
}

export function useAudioCompressor(): UseAudioCompressorReturn {
  const [files, setFiles] = useState<MediaFileState[]>([]);
  const [settings, setSettings] = useState<CompressionSettings>({ bitrate: '128k', format: 'mp3' });
  const [isProcessing, setIsProcessing] = useState(false);
  const workerRef = useRef<Worker | null>(null);

  useEffect(() => {
    workerRef.current = new Worker(new URL('../workers/audio.worker.ts', import.meta.url));
    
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
            error: error || 'Compression failed'
          };
        }
      }));
    };

    return () => {
      workerRef.current?.terminate();
    };
  }, []);

  // Queue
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
                action: 'compress',
                file: nextFile.file,
                options: {
                    format: settings.format,
                    bitrate: settings.bitrate
                }
            });
        }
    };

    processItem();

  }, [files, isProcessing, settings]);

  const addFiles = (newFiles: File[]) => {
    if (files.length + newFiles.length > 10) {
      alert("Max 10 files allowed");
      return;
    }
    
    const newEntries: MediaFileState[] = newFiles.map(f => ({
      id: uuidv4(),
      file: f,
      type: 'audio',
      status: 'idle',
      progress: 0,
      originalSize: f.size,
      format: settings.format
    }));
    
    setFiles(prev => [...prev, ...newEntries]);
  };

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  const updateSettings = (newSettings: CompressionSettings) => {
    setSettings(newSettings);
    // Reset status?
    setFiles(prev => prev.map(f => ({...f, status: 'idle', result: undefined})));
  };

  const startCompression = () => {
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
    updateSettings,
    settings,
    isProcessing,
    startCompression,
    clearAll
  };
}
