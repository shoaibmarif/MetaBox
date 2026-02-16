import { useState, useEffect } from 'react';
import { compressAudio, AudioCompressOptions } from '../lib/audioCompressUtils';
import { initFFmpeg } from '../lib/videoCompressUtils';

interface UseAudioCompressorReturn {
  file: File | null;
  loadFile: (file: File) => void;
  result: Blob | null;
  isProcessing: boolean;
  progress: number;
  options: AudioCompressOptions;
  setOptions: (options: AudioCompressOptions) => void;
  compress: () => Promise<void>;
  clear: () => void;
  ffmpegLoaded: boolean;
}

export function useAudioCompressor(): UseAudioCompressorReturn {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<Blob | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [ffmpegLoaded, setFfmpegLoaded] = useState(false);
  const [options, setOptions] = useState<AudioCompressOptions>({
    bitrate: '128k'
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
    // Default to a reasonable bitrate if none selected? 128k is safe.
  };

  const compress = async () => {
    if (!file || !ffmpegLoaded) return;

    setIsProcessing(true);
    setProgress(0);
    try {
      const compressedBlob = await compressAudio(file, options, (p) => {
        setProgress(p);
      });
      setResult(compressedBlob);
    } catch (e) {
      console.error("Audio compression failed", e);
      alert("Audio compression failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const clear = () => {
    setFile(null);
    setResult(null);
    setIsProcessing(false);
    setProgress(0);
    setOptions({ bitrate: '128k' });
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
