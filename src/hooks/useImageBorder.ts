import { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { MediaFileState } from '../types';
import { drawBorder, BorderOptions } from '../lib/borderUtils';

interface UseBorderReturn {
    files: MediaFileState[];
    addFiles: (newFiles: File[]) => void;
    removeFile: (id: string) => void;
    selectedFileId: string | null;
    selectFile: (id: string | null) => void;
    applyBorder: (id: string, options: BorderOptions) => Promise<void>;
    applyToAll: (options: BorderOptions) => Promise<void>;
    isProcessing: boolean;
    clearAll: () => void;
}

export function useImageBorder(): UseBorderReturn {
    const [files, setFiles] = useState<MediaFileState[]>([]);
    const [selectedFileId, setSelectedFileId] = useState<string | null>(null);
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
        if (!selectedFileId && newEntries.length > 0) {
            setSelectedFileId(newEntries[0].id);
        }
    };

    const removeFile = (id: string) => {
        setFiles(prev => {
            const file = prev.find(f => f.id === id);
            if (file?.thumbnail) URL.revokeObjectURL(file.thumbnail);

            const next = prev.filter(f => f.id !== id);
            if (id === selectedFileId) {
                setSelectedFileId(next.length > 0 ? next[0].id : null);
            }
            return next;
        });
    };

    const selectFile = (id: string | null) => {
        setSelectedFileId(id);
    };

    const processFile = async (file: MediaFileState, options: BorderOptions): Promise<MediaFileState> => {
        if (!file.thumbnail) return file;
        try {
            const blob = await drawBorder(file.thumbnail, options, file.format);
            if (blob) {
                const newFile = new File([blob], `bordered-${file.file.name}`, { type: file.format });
                return {
                    ...file,
                    status: 'completed',
                    result: newFile,
                    resultSize: newFile.size,
                    progress: 100
                };
            }
        } catch (e) {
            console.error(e);
            return { ...file, status: 'error', error: 'Failed to add border' };
        }
        return file;
    };

    const applyBorder = async (id: string, options: BorderOptions) => {
        setIsProcessing(true);
        setFiles(prev => prev.map(f => f.id === id ? { ...f, status: 'processing' } : f));

        const file = files.find(f => f.id === id);
        if (file) {
            const processed = await processFile(file, options);
            setFiles(prev => prev.map(f => f.id === id ? processed : f));
        }
        setIsProcessing(false);
    };

    const applyToAll = async (options: BorderOptions) => {
        setIsProcessing(true);
        setFiles(prev => prev.map(f => ({ ...f, status: 'processing' })));

        const updatedFiles = await Promise.all(files.map(f => processFile(f, options)));
        setFiles(updatedFiles);
        setIsProcessing(false);
    };

    const clearAll = () => {
        files.forEach(f => f.thumbnail && URL.revokeObjectURL(f.thumbnail));
        setFiles([]);
        setSelectedFileId(null);
        setIsProcessing(false);
    };

    return {
        files,
        addFiles,
        removeFile,
        selectedFileId,
        selectFile,
        applyBorder,
        applyToAll,
        isProcessing,
        clearAll
    };
}
