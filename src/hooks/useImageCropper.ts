import { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { MediaFileState } from '../types';
import getCroppedImg from '../lib/cropUtils';

interface UseCropperReturn {
    files: MediaFileState[];
    addFiles: (newFiles: File[]) => void;
    removeFile: (id: string) => void;
    selectedFileId: string | null;
    selectFile: (id: string | null) => void;
    applyCrop: (id: string, cropData: any, rotation: number) => Promise<void>;
    isProcessing: boolean;
    clearAll: () => void;
}

export function useImageCropper(): UseCropperReturn {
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
        // Auto-select first if none selected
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

    const applyCrop = async (id: string, pixelCrop: any, rotation: number) => {
        setIsProcessing(true);
        const file = files.find(f => f.id === id);
        if (!file || !file.thumbnail) {
            setIsProcessing(false);
            return;
        }

        try {
            const croppedBlob = await getCroppedImg(
                file.thumbnail,
                pixelCrop,
                rotation,
                { horizontal: false, vertical: false },
                file.format
            );

            if (croppedBlob) {
                const croppedFile = new File([croppedBlob], `cropped-${file.file.name}`, { type: file.format });

                setFiles(prev => prev.map(f => {
                    if (f.id === id) {
                        return {
                            ...f,
                            status: 'completed',
                            result: croppedFile,
                            resultSize: croppedFile.size,
                            progress: 100
                        };
                    }
                    return f;
                }));

                // Allow user to download or continue editing?
                // Usually we might update the thumbnail or keep original.
                // For now, let's mark as completed and store result.
            }
        } catch (e) {
            console.error(e);
            setFiles(prev => prev.map(f => f.id === id ? { ...f, status: 'error', error: 'Crop failed' } : f));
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
        applyCrop,
        isProcessing,
        clearAll
    };
}
