import { useState } from 'react';
import exifr from 'exifr';

interface MetadataResult {
  file: File;
  data: Record<string, any> | null;
  error?: string;
}

export function useMetadata() {
  const [result, setResult] = useState<MetadataResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const analyzeFile = async (file: File) => {
    setIsProcessing(true);
    try {
      // Parse all metadata
      const output = await exifr.parse(file, {
        tiff: true,
        xmp: true,
        icc: true,
        iptc: true,
        jfif: true,
        exif: true,
        gps: true,
      });
      
      setResult({
        file,
        data: output || {},
      });
    } catch (err: any) {
      setResult({
        file,
        data: null,
        error: "Could not read metadata. File might be not supported or corrupted."
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const clear = () => setResult(null);

  return {
    result,
    isProcessing,
    analyzeFile,
    clear
  };
}
