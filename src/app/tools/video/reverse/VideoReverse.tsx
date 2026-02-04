"use client";
import React, { useState, useRef, useEffect } from 'react';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';

export function VideoReverse() {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const workerRef = useRef<Worker | null>(null);

  useEffect(() => {
    workerRef.current = new Worker(new URL('../../../workers/video.worker.ts', import.meta.url));
    workerRef.current.onmessage = (e) => {
      const { success, result, error } = e.data;
      if (success) {
        saveAs(result.file, `reversed-${file?.name || 'video.mp4'}`);
        setIsProcessing(false);
        setProgress(100);
      } else {
        setError(error);
        setIsProcessing(false);
      }
    };
    return () => workerRef.current?.terminate();
  }, [file]);

  const handleProcess = () => {
    if (!file || !workerRef.current) return;
    setIsProcessing(true);
    setError(null);
    setProgress(10);
    
    workerRef.current.postMessage({
      id: 'reverse-vid',
      action: 'reverse',
      file,
      options: {}
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="bg-card p-8 rounded-[40px] border border-card-border shadow-2xl">
        {!file ? (
          <DropZone 
            onFilesAdded={(files) => setFile(files[0])} 
            accept={{ 'video/*': [] }}
          />
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-background rounded-2xl border border-card-border">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
                </div>
                <div>
                  <p className="text-sm font-bold truncate max-w-[200px]">{file.name}</p>
                  <p className="text-[10px] text-text-muted font-bold">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                </div>
              </div>
              <button 
                onClick={() => setFile(null)}
                className="p-2 hover:bg-red-500/10 hover:text-red-500 rounded-lg transition-colors"
                disabled={isProcessing}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>
            </div>

            {isProcessing && (
              <div className="space-y-3">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                  <span className="text-primary animate-pulse">Reversing reality...</span>
                  <span>{progress === 10 ? 'Processing...' : '100%'}</span>
                </div>
                <div className="h-2 bg-background border border-card-border rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-500" 
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-[10px] text-text-muted text-center font-medium italic">
                  Note: Longer videos take more time and memory.
                </p>
              </div>
            )}

            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl">
                <p className="text-xs text-red-500 font-bold text-center">{error}</p>
              </div>
            )}

            <Button 
              onClick={handleProcess} 
              className="w-full py-6 text-sm uppercase font-black"
              isLoading={isProcessing}
              disabled={isProcessing}
            >
              Start Reverse Now
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
