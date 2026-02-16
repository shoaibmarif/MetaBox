import { useState, useEffect } from 'react';
import { trimAudio, TrimAudioOptions } from '../lib/audioTrimUtils';
import { initFFmpeg } from '../lib/videoCompressUtils';

interface UseAudioTrimmerReturn {
  file: File | null;
  loadFile: (file: File) => void;
  result: Blob | null;
  isProcessing: boolean;
  progress: number;
  options: TrimAudioOptions;
  setOptions: (options: TrimAudioOptions) => void;
  trim: () => Promise<void>;
  clear: () => void;
  ffmpegLoaded: boolean;
  duration: number;
  setDuration: (duration: number) => void;
}

export function useAudioTrimmer(): UseAudioTrimmerReturn {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<Blob | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [ffmpegLoaded, setFfmpegLoaded] = useState(false);
  const [duration, setDuration] = useState(0);
  const [options, setOptions] = useState<TrimAudioOptions>({
    startTime: 0,
    endTime: 0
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
    setDuration(0);
    setOptions({ startTime: 0, endTime: 0 });
  };

  const trim = async () => {
    if (!file || !ffmpegLoaded) return;
    if (options.endTime <= options.startTime) {
      alert("End time must be greater than start time");
      return;
    }

    setIsProcessing(true);
    setProgress(0);
    try {
      const trimmedBlob = await trimAudio(file, options, (p) => {
        setProgress(p);
      });
      setResult(trimmedBlob);
    } catch (e) {
      console.error("Audio trim failed", e);
      alert("Audio trim failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const clear = () => {
    setFile(null);
    setResult(null);
    setIsProcessing(false);
    setProgress(0);
    setDuration(0);
    setOptions({ startTime: 0, endTime: 0 });
  };

  return {
    file,
    loadFile,
    result,
    isProcessing,
    progress,
    options,
    setOptions,
    trim,
    clear,
    ffmpegLoaded,
    duration,
    setDuration
  };
}
