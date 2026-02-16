import { useState, useEffect } from 'react';
import { readPdfMetadata, updatePdfMetadata, PdfMetadata } from '../lib/pdfMetadataUtils';

interface UsePdfMetadataReturn {
    file: File | null;
    loadFile: (file: File) => void;
    metadata: PdfMetadata;
    setMetadata: React.Dispatch<React.SetStateAction<PdfMetadata>>;
    originalMetadata: PdfMetadata | null;
    result: Blob | null;
    setResult: (result: Blob | null) => void;
    isProcessing: boolean;
    save: () => Promise<void>;
    clear: () => void;
}

export function usePdfMetadata(): UsePdfMetadataReturn {
    const [file, setFile] = useState<File | null>(null);
    const [metadata, setMetadata] = useState<PdfMetadata>({});
    const [originalMetadata, setOriginalMetadata] = useState<PdfMetadata | null>(null);
    const [result, setResult] = useState<Blob | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const loadFile = async (inputFile: File) => {
        setFile(inputFile);
        setResult(null);
        setIsProcessing(true);
        try {
            const data = await readPdfMetadata(inputFile);
            if (data) {
                setMetadata(data);
                setOriginalMetadata(data);
            }
        } finally {
            setIsProcessing(false);
        }
    };

    const save = async () => {
        if (!file) return;
        setIsProcessing(true);
        try {
            const newPdfBlob = await updatePdfMetadata(file, metadata);
            setResult(newPdfBlob);
        } catch (e) {
            console.error("Save failed", e);
        } finally {
            setIsProcessing(false);
        }
    };

    const clear = () => {
        setFile(null);
        setMetadata({});
        setOriginalMetadata(null);
        setResult(null);
        setIsProcessing(false);
    };

    return {
        file,
        loadFile,
        metadata,
        setMetadata,
        originalMetadata,
        result,
        setResult,
        isProcessing,
        save,
        clear
    };
}
