import { useState, useEffect } from 'react';
import { convertVideo, ConvertVideoOptions } from '../lib/videoConvertUtils';
import { initFFmpeg } from '../lib/videoCompressUtils';

interface UseVideoConverterReturn {
  file: File | null;
  loadFile: (file: File) => void;
  result: Blob | null;
  isProcessing: boolean;
  progress: number;
  options: ConvertVideoOptions;
  setOptions: (options: ConvertVideoOptions) => void;
  convert: () => Promise<void>;
  clear: () => void;
  ffmpegLoaded: boolean;
}

export function useVideoConverter(): UseVideoConverterReturn {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<Blob | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [ffmpegLoaded, setFfmpegLoaded] = useState(false);
  const [options, setOptions] = useState<ConvertVideoOptions>({
    format: 'mp4'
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

  const convert = async () => {
    if (!file || !ffmpegLoaded) return;
    setIsProcessing(true);
    setProgress(0);
    try {
      const convertedBlob = await convertVideo(file, options, (p) => {
        setProgress(p);
      });
      setResult(convertedBlob);
    } catch (e) {
      console.error("Conversion failed", e);
      alert("Conversion failed. Please try a different file.");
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
    convert,
    clear,
    ffmpegLoaded
  };
}
