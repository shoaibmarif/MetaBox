import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { MediaFileState } from '../types';
import exifr from 'exifr';
// Note: exifr is a default import or named? checks docs usually: import exifr from 'exifr' or import * as exifr
// The package.json has ^7.1.3. 
// Common usage: import exifr from 'exifr'; 

interface ExifData {
    [key: string]: any;
}

interface UseExifReturn {
    file: MediaFileState | null;
    loadFile: (file: File) => void;
    metadata: ExifData | null;
    removeMetadata: () => Promise<void>;
    isProcessing: boolean;
    clear: () => void;
}

export function useExif(): UseExifReturn {
    const [file, setFile] = useState<MediaFileState | null>(null);
    const [metadata, setMetadata] = useState<ExifData | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const loadFile = async (inputFile: File) => {
        const id = uuidv4();
        const newFile: MediaFileState = {
            id,
            file: inputFile,
            type: 'image',
            status: 'idle',
            progress: 0,
            originalSize: inputFile.size,
            format: inputFile.type,
            thumbnail: URL.createObjectURL(inputFile)
        };
        setFile(newFile);
        setIsProcessing(true);

        try {
            // Parse EXIF
            const output = await exifr.parse(inputFile, {
                tiff: true,
                exif: true,
                gps: true,
                iptc: true,
                xmp: true,
                icc: false,
                // mergeOutput: true (default)
            });
            setMetadata(output || {});
        } catch (e) {
            console.error("EXIF Parsing failed", e);
            setMetadata({});
        } finally {
            setIsProcessing(false);
        }
    };

    const removeMetadata = async () => {
        if (!file || !file.thumbnail) return;
        setIsProcessing(true);

        try {
            // Strip by drawing to canvas
            // This removes ALL metadata (EXIF, IPTC, XMP, ICC) usually.
            // It creates a fresh JPEG/PNG.

            const img = new Image();
            img.src = file.thumbnail;
            await new Promise(r => img.onload = r);

            const canvas = document.createElement('canvas');
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext('2d');
            if (!ctx) throw new Error("Canvas init failed");

            ctx.drawImage(img, 0, 0);

            // Export
            const format = file.format === 'image/png' ? 'image/png' : 'image/jpeg';
            canvas.toBlob((blob) => {
                if (blob) {
                    const cleanedFile = new File([blob], `clean-${file.file.name}`, { type: format });
                    setFile(prev => prev ? {
                        ...prev,
                        result: cleanedFile,
                        resultSize: cleanedFile.size,
                        status: 'completed'
                    } : null);

                    // Update metadata to show empty? Or keep original for reference?
                    // Let's keep original for reference, but UI shows "Cleaned File Ready".
                }
                setIsProcessing(false);
            }, format, 0.95);

        } catch (e) {
            console.error(e);
            setIsProcessing(false);
        }
    };

    const clear = () => {
        if (file?.thumbnail) URL.revokeObjectURL(file.thumbnail);
        setFile(null);
        setMetadata(null);
        setIsProcessing(false);
    };

    return {
        file,
        loadFile,
        metadata,
        removeMetadata,
        isProcessing,
        clear
    };
}
