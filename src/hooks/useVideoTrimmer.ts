import { useState, useEffect, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { MediaFileState } from '../types';

interface TrimRange {
  start: number;
  end: number;
}

interface UseVideoTrimmerReturn {
  file: MediaFileState | null;
  setFile: (file: File | null) => void;
  trimRange: TrimRange;
  setTrimRange: (range: TrimRange) => void;
  isProcessing: boolean;
  startTrim: () => void;
  clear: () => void;
}

export function useVideoTrimmer(): UseVideoTrimmerReturn {
  const [file, setFileState] = useState<MediaFileState | null>(null);
  const [trimRange, setTrimRange] = useState<TrimRange>({ start: 0, end: 0 });
  const [isProcessing, setIsProcessing] = useState(false);
  const workerRef = useRef<Worker | null>(null);

  useEffect(() => {
    workerRef.current = new Worker(new URL('../workers/video.worker.ts', import.meta.url));
    
    workerRef.current.onmessage = (event) => {
      const { id, success, result, error } = event.data;
      
      if (file && file.id === id) {
          if (success) {
            setFileState(prev => prev ? ({
                ...prev,
                status: 'completed',
                result: result.file,
                resultSize: result.resultSize,
                progress: 100
            }) : null);
          } else {
             setFileState(prev => prev ? ({
                ...prev,
                status: 'error',
                error: error || 'Trim failed'
             }) : null);
          }
          setIsProcessing(false);
      }
    };

    return () => {
      workerRef.current?.terminate();
    };
  }, [file]);

  const setFile = (newFile: File | null) => {
    if (!newFile) {
        setFileState(null);
        return;
    }
    setFileState({
      id: uuidv4(),
      file: newFile,
      type: 'video',
      status: 'idle',
      progress: 0,
      originalSize: newFile.size,
      format: 'mp4' // output format default
    });
    setTrimRange({ start: 0, end: 10 }); // Default 10s? Should get duration.
  };

  const startTrim = () => {
    if (!file || !workerRef.current) return;
    
    setIsProcessing(true);
    setFileState(prev => prev ? { ...prev, status: 'processing', progress: 0 } : null);

    workerRef.current.postMessage({
        id: file.id,
        action: 'trim',
        file: file.file,
        options: {
            startTime: trimRange.start,
            endTime: trimRange.end,
            format: 'mp4' 
        }
    });
  };
  
  const clear = () => {
    setFileState(null);
    setIsProcessing(false);
  };

  return {
    file,
    setFile,
    trimRange,
    setTrimRange,
    isProcessing,
    startTrim,
    clear
  };
}
