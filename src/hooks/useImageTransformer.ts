import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { MediaFileState } from '../types';
import getCroppedImg from '../lib/cropUtils';

interface UseTransformerReturn {
    files: MediaFileState[];
    addFiles: (newFiles: File[]) => void;
    removeFile: (id: string) => void;
    selectedFileId: string | null;
    selectFile: (id: string | null) => void;
    saveResult: (id: string, blob: Blob) => void;
    isProcessing: boolean;
    setIsProcessing: (isProcessing: boolean) => void;
    clearAll: () => void;
}

export function useImageTransformer(): UseTransformerReturn {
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

    // We need pixelCrop for getCroppedImg, but for full image rotation we want full image.
    // getCroppedImg rotates the canvas THEN crops.
    // If we pass full image dimensions as crop, it should work?
    // Actually, getCroppedImg rotates the IMAGE, then extracts the crop.
    // If we want the full rotated image, we need to calculate the new bounding box.
    // Our utility calculates `bBoxWidth` and `bBoxHeight`.
    // If we pass a crop that matches that, we get the full image.
    // But we don't know the BBox here easily without loading the image.
    // `react-easy-crop` gives us `onCropComplete` with `pixels`.
    // So the UI component handles the "Crop" rect which automatically adjusts to cover the image?
    // No, `react-easy-crop` maintains the crop rect. 
    // If we just want to rotate/flip, we might not want to crop at all.
    // But `getCroppedImg` requires a crop rect.
    // Standard solution: pass crop={ x: 0, y: 0, width: rotatedWidth, height: rotatedHeight }

    // Actually, let's let the UI pass the correct crop data from onCropComplete.
    // Even if we are just rotating, `react-easy-crop` updates the `croppedAreaPixels` to match the view if we set aspect to match image?
    // Or we create a smarter utility for "Just Rotate".
    // But `getCroppedImg` does exactly that: draws rotated image on canvas, then gets data.
    // The UI will likely use `react-easy-crop` which emits the correct rect for the visible area.
    // So we just need to pass that through.



    // Revised approach: Hook manages files. UI handles the "Edit" state (rotation/flip) and calls `saveResult`.
    const saveResult = (id: string, blob: Blob) => {
        const file = files.find(f => f.id === id);
        if (!file) return;

        const newFile = new File([blob], `transformed-${file.file.name}`, { type: file.format });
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
        saveResult, // Helper to save the blob
        isProcessing,
        setIsProcessing, // Allow UI to set processing state
        clearAll
    };
}
