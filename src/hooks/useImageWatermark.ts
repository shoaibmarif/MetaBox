import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { MediaFileState } from '../types';
import { drawWatermark, WatermarkOptions } from '../lib/watermarkUtils';

interface UseWatermarkReturn {
    files: MediaFileState[];
    addFiles: (newFiles: File[]) => void;
    removeFile: (id: string) => void;
    selectedFileId: string | null;
    selectFile: (id: string | null) => void;
    applyWatermark: (id: string, options: WatermarkOptions) => Promise<void>;
    isProcessing: boolean;
    clearAll: () => void;
}

export function useImageWatermark(): UseWatermarkReturn {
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

    const applyWatermark = async (id: string, options: WatermarkOptions) => {
        const file = files.find(f => f.id === id);
        if (!file || !file.thumbnail) return;

        setIsProcessing(true);
        try {
            const blob = await drawWatermark(file.thumbnail, options, file.format);

            if (blob) {
                const newFile = new File([blob], `watermarked-${file.file.name}`, { type: file.format });

                setFiles(prev => prev.map(f => {
                    if (f.id === id) {
                        return {
                            ...f,
                            status: 'completed',
                            result: newFile,
                            resultSize: newFile.size,
                            progress: 100
                        };
                    }
                    return f;
                }));
            }
        } catch (e) {
            console.error(e);
            setFiles(prev => prev.map(f => f.id === id ? { ...f, status: 'error', error: 'Watermark failed' } : f));
        } finally {
            setIsProcessing(false);
        }
    };

    const clearAll = () => {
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
        applyWatermark,
        isProcessing,
        clearAll
    };
}
