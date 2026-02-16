import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { MediaFileState } from '../types';
import { convertImagesToPdf, ImageToPdfOptions } from '../lib/imageToPdfUtils';

interface UseImageToPdfReturn {
    files: MediaFileState[];
    addFiles: (newFiles: File[]) => void;
    removeFile: (id: string) => void;
    moveFile: (id: string, direction: 'up' | 'down') => void;
    options: ImageToPdfOptions;
    setOptions: React.Dispatch<React.SetStateAction<ImageToPdfOptions>>;
    result: Blob | null;
    isProcessing: boolean;
    convert: () => Promise<void>;
    clearAll: () => void;
}

const DEFAULT_OPTIONS: ImageToPdfOptions = {
    pageSize: 'a4',
    orientation: 'portrait',
    margin: 20
};

export function useImageToPdf(): UseImageToPdfReturn {
    const [files, setFiles] = useState<MediaFileState[]>([]);
    const [options, setOptions] = useState<ImageToPdfOptions>(DEFAULT_OPTIONS);
    const [result, setResult] = useState<Blob | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const addFiles = (newFiles: File[]) => {
        const newEntries: MediaFileState[] = newFiles.map(f => ({
            id: uuidv4(),
            file: f,
            type: 'image',
            status: 'idle',
            progress: 0,
            originalSize: f.size,
            format: f.type,
            thumbnail: URL.createObjectURL(f)
        }));
        setFiles(prev => [...prev, ...newEntries]);
        setResult(null);
    };

    const removeFile = (id: string) => {
        setFiles(prev => {
            const file = prev.find(f => f.id === id);
            if (file?.thumbnail) URL.revokeObjectURL(file.thumbnail);
            return prev.filter(f => f.id !== id);
        });
        setResult(null);
    };

    const moveFile = (id: string, direction: 'up' | 'down') => {
        setFiles(prev => {
            const index = prev.findIndex(f => f.id === id);
            if (index === -1) return prev;
            const newFiles = [...prev];
            if (direction === 'up' && index > 0) {
                [newFiles[index], newFiles[index - 1]] = [newFiles[index - 1], newFiles[index]];
            } else if (direction === 'down' && index < prev.length - 1) {
                [newFiles[index], newFiles[index + 1]] = [newFiles[index + 1], newFiles[index]];
            }
            return newFiles;
        });
        setResult(null);
    };

    const convert = async () => {
        if (files.length === 0) return;
        setIsProcessing(true);
        try {
            const imageUrls = files.map(f => f.thumbnail!);
            const pdfBlob = await convertImagesToPdf(imageUrls, options);
            setResult(pdfBlob);
        } catch (e) {
            console.error("PDF Conversion failed", e);
        } finally {
            setIsProcessing(false);
        }
    };

    const clearAll = () => {
        files.forEach(f => f.thumbnail && URL.revokeObjectURL(f.thumbnail));
        setFiles([]);
        setResult(null);
    };

    return {
        files,
        addFiles,
        removeFile,
        moveFile,
        options,
        setOptions,
        result,
        isProcessing,
        convert,
        clearAll
    };
}
