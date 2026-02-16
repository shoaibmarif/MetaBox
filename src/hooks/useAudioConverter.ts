import { useState, useEffect } from 'react';
import { convertAudio, AudioConvertOptions, AudioFormat } from '../lib/audioConvertUtils';
import { initFFmpeg } from '../lib/videoCompressUtils';

interface UseAudioConverterReturn {
  file: File | null;
  loadFile: (file: File) => void;
  result: Blob | null;
  isProcessing: boolean;
  progress: number;
  options: AudioConvertOptions;
  setOptions: (options: AudioConvertOptions) => void;
  convert: () => Promise<void>;
  clear: () => void;
  ffmpegLoaded: boolean;
}

export function useAudioConverter(): UseAudioConverterReturn {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<Blob | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [ffmpegLoaded, setFfmpegLoaded] = useState(false);
  const [options, setOptions] = useState<AudioConvertOptions>({
    format: 'mp3'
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
    // Reset options or keep them? Let's keep specific format.
  };

  const convert = async () => {
    if (!file || !ffmpegLoaded) return;

    setIsProcessing(true);
    setProgress(0);
    try {
      const convertedBlob = await convertAudio(file, options, (p) => {
        setProgress(p);
      });
      setResult(convertedBlob);
    } catch (e) {
      console.error("Audio conversion failed", e);
      alert("Audio conversion failed. Please try again.");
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
