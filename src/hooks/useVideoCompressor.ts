import { useState, useRef, useEffect } from 'react';
import { compressVideo, CompressVideoOptions, initFFmpeg } from '../lib/videoCompressUtils';

interface UseVideoCompressorReturn {
  file: File | null;
  loadFile: (file: File) => void;
  result: Blob | null;
  isProcessing: boolean;
  progress: number;
  options: CompressVideoOptions;
  setOptions: (options: CompressVideoOptions) => void;
  compress: () => Promise<void>;
  clear: () => void;
  ffmpegLoaded: boolean;
}

export function useVideoCompressor(): UseVideoCompressorReturn {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<Blob | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [ffmpegLoaded, setFfmpegLoaded] = useState(false);
  const [options, setOptions] = useState<CompressVideoOptions>({
    quality: 'medium',
    resolution: 'original'
  });

  useEffect(() => {
    const load = async () => {
      try {
        await initFFmpeg();
        setFfmpegLoaded(true);
      } catch (e) {
        console.error("Failed into init FFmpeg", e);
      }
    };
    load();
  }, []);

  const loadFile = (inputFile: File) => {
    setFile(inputFile);
    setResult(null);
    setProgress(0);
  };

  const compress = async () => {
    if (!file || !ffmpegLoaded) return;
    setIsProcessing(true);
    setProgress(0);
    try {
      const compressedBlob = await compressVideo(file, options, (p) => {
        setProgress(p);
      });
      setResult(compressedBlob);
    } catch (e) {
      console.error("Compression failed", e);
      alert("Compression failed. Please try a different file or settings.");
    } finally {
      setIsProcessing(false);
    }
  };

  const clear = () => {
    setFile(null);
    setResult(null);
    setIsProcessing(false);
    setProgress(0);
  };

  return {
    file,
    loadFile,
    result,
    isProcessing,
    progress,
    options,
    setOptions,
    compress,
    clear,
    ffmpegLoaded
  };
}
