import { useState, useEffect, useRef, useCallback } from 'react';

interface WorkerOptions {
  onMessage?: (event: MessageEvent) => void;
  onError?: (error: ErrorEvent) => void;
}

export function useWorker(scriptPath: string, options: WorkerOptions = {}) {
  const workerRef = useRef<Worker | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // We cannot use relative paths easily with Worker constructor in standard Next.js without some tweaks,
    // but usually new Worker(new URL(path, import.meta.url)) works if path is relative to this file.
    // Ideally we pass the worker instance or a factory.
    // But let's try assuming the scriptPath is a known importable location or we use a factory pattern.
    
    // Actually, dynamic imports for workers in Next.js usually require specific syntax:
    // new Worker(new URL('../workers/my.worker.ts', import.meta.url))
    // We can't genericize the 'path' string easily if we want webpack to bundle it correctly.
    // So 'scriptPath' might not work as intended if it's just a string variable.
    
    // Instead, we might need to pass the Worker INSTANCE or a Factory function.
    return () => {
      workerRef.current?.terminate();
    };
  }, []);

  const initWorker = useCallback((workerFactory: () => Worker) => {
    if (workerRef.current) workerRef.current.terminate();
    
    const worker = workerFactory();
    workerRef.current = worker;
    setIsReady(true);
    
    worker.onmessage = (e) => {
      options.onMessage?.(e);
    };
    
    worker.onerror = (e) => {
      console.error("Worker Error:", e);
      options.onError?.(e);
    };
  }, [options]);

  const postMessage = useCallback((message: any) => {
    workerRef.current?.postMessage(message);
  }, []);

  const terminate = useCallback(() => {
    workerRef.current?.terminate();
    workerRef.current = null;
    setIsReady(false);
  }, []);

  return { initWorker, postMessage, terminate, isReady };
}
