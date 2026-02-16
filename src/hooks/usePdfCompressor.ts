import { useState } from 'react';
import { compressPdf, CompressPdfOptions } from '../lib/pdfCompressUtils';

interface UsePdfCompressorReturn {
    file: File | null;
    loadFile: (file: File) => void;
    result: Blob | null;
    isProcessing: boolean;
    progress: number;
    options: CompressPdfOptions;
    setOptions: (options: CompressPdfOptions) => void;
    compress: () => Promise<void>;
    clear: () => void;
}

export function usePdfCompressor(): UsePdfCompressorReturn {
    const [file, setFile] = useState<File | null>(null);
    const [fileUrl, setFileUrl] = useState<string | null>(null);
    const [result, setResult] = useState<Blob | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [options, setOptions] = useState<CompressPdfOptions>({
        quality: 0.7,
        scale: 1.0
    });

    const loadFile = (inputFile: File) => {
        setFile(inputFile);
        const url = URL.createObjectURL(inputFile);
        setFileUrl(url);
        setResult(null);
        setProgress(0);
    };

    const compress = async () => {
        if (!fileUrl) return;
        setIsProcessing(true);
        setProgress(0);
        try {
            const compressedBlob = await compressPdf(fileUrl, options, (current, total) => {
                setProgress(Math.round((current / total) * 100));
            });
            setResult(compressedBlob);
        } catch (e) {
            console.error("Compression failed", e);
        } finally {
            setIsProcessing(false);
        }
    };

    const clear = () => {
        if (fileUrl) URL.revokeObjectURL(fileUrl);
        setFile(null);
        setFileUrl(null);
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
        clear
    };
}
