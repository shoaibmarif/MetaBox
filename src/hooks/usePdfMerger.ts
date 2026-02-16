import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { MediaFileState } from '../types';
import { mergePdfs } from '../lib/pdfMergeUtils';

interface UsePdfMergerReturn {
    files: MediaFileState[];
    addFiles: (newFiles: File[]) => void;
    removeFile: (id: string) => void;
    moveFile: (id: string, direction: 'up' | 'down') => void;
    result: Blob | null;
    isProcessing: boolean;
    merge: () => Promise<void>;
    clearAll: () => void;
}

export function usePdfMerger(): UsePdfMergerReturn {
    const [files, setFiles] = useState<MediaFileState[]>([]);
    const [result, setResult] = useState<Blob | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const addFiles = (newFiles: File[]) => {
        const newEntries: MediaFileState[] = newFiles.map(f => ({
            id: uuidv4(),
            file: f,
            type: 'pdf',
            status: 'idle',
            progress: 0,
            originalSize: f.size,
            format: f.type,
            thumbnail: URL.createObjectURL(f) // For PDFs, this is just the file URL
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

    const merge = async () => {
        if (files.length === 0) return;
        setIsProcessing(true);
        try {
            const pdfUrls = files.map(f => f.thumbnail!);
            const mergedBlob = await mergePdfs(pdfUrls);
            setResult(mergedBlob);
        } catch (e) {
            console.error("PDF Merge failed", e);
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
        result,
        isProcessing,
        merge,
        clearAll
    };
}
