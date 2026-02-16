import { useState, useEffect, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { MediaFileState } from '../types';
import { mergeImages, MergeOptions } from '../lib/mergeUtils';

interface UseMergerReturn {
    files: MediaFileState[];
    addFiles: (newFiles: File[]) => void;
    removeFile: (id: string) => void;
    moveFile: (id: string, direction: 'up' | 'down') => void;
    updateOptions: (newOptions: Partial<MergeOptions>) => void;
    options: MergeOptions;
    result: Blob | null;
    isProcessing: boolean;
    clearAll: () => void;
}

const DEFAULT_OPTIONS: MergeOptions = {
    layout: 'horizontal',
    gap: 10,
    backgroundColor: '#ffffff',
    columns: 2
};

export function useImageMerger(): UseMergerReturn {
    const [files, setFiles] = useState<MediaFileState[]>([]);
    const [options, setOptions] = useState<MergeOptions>(DEFAULT_OPTIONS);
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
    };

    const removeFile = (id: string) => {
        setFiles(prev => {
            const file = prev.find(f => f.id === id);
            if (file?.thumbnail) URL.revokeObjectURL(file.thumbnail);
            return prev.filter(f => f.id !== id);
        });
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
    };

    const updateOptions = (newOptions: Partial<MergeOptions>) => {
        setOptions(prev => ({ ...prev, ...newOptions }));
    };

    const clearAll = () => {
        files.forEach(f => f.thumbnail && URL.revokeObjectURL(f.thumbnail));
        setFiles([]);
        setResult(null);
    };

    // Debounced Generate Preview
    useEffect(() => {
        if (files.length === 0) {
            setResult(null);
            return;
        }

        setIsProcessing(true);
        const timer = setTimeout(async () => {
            try {
                const imageUrls = files.map(f => f.thumbnail!);
                const blob = await mergeImages(imageUrls, options);
                setResult(blob);
            } catch (e) {
                console.error("Merge failed", e);
            } finally {
                setIsProcessing(false);
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [files, options]);

    return {
        files,
        addFiles,
        removeFile,
        moveFile,
        updateOptions,
        options,
        result,
        isProcessing,
        clearAll
    };
}
