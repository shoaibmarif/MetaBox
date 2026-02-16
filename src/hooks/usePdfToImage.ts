import { useState } from 'react';
import { convertPdfToImages, PdfPageImage } from '../lib/pdfToImageUtils';
import JSZip from 'jszip';

interface UsePdfToImageReturn {
    file: File | null;
    loadFile: (file: File) => void;
    images: PdfPageImage[];
    isProcessing: boolean;
    progress: number;
    convert: () => Promise<void>;
    downloadAll: () => Promise<void>;
    clear: () => void;
}

export function usePdfToImage(): UsePdfToImageReturn {
    const [file, setFile] = useState<File | null>(null);
    const [fileUrl, setFileUrl] = useState<string | null>(null);
    const [images, setImages] = useState<PdfPageImage[]>([]);
    const [isProcessing, setIsProcessing] = useState(false);
    const [progress, setProgress] = useState(0);

    const loadFile = (inputFile: File) => {
        setFile(inputFile);
        const url = URL.createObjectURL(inputFile);
        setFileUrl(url);
        setImages([]);
        setProgress(0);
    };

    const convert = async () => {
        if (!fileUrl) return;
        setIsProcessing(true);
        setProgress(0);
        try {
            const result = await convertPdfToImages(fileUrl, (current, total) => {
                setProgress(Math.round((current / total) * 100));
            });
            setImages(result);
        } catch (e) {
            console.error("Conversion failed", e);
        } finally {
            setIsProcessing(false);
        }
    };

    const downloadAll = async () => {
        if (images.length === 0) return;

        const zip = new JSZip();
        images.forEach((img, i) => {
            zip.file(`page-${img.pageNumber}.jpg`, img.blob);
        });

        const zipBlob = await zip.generateAsync({ type: 'blob' });

        // Dynamic import file-saver to avoid SSR issues if any
        const { saveAs } = await import('file-saver');
        saveAs(zipBlob, `pdf-images-${Date.now()}.zip`);
    };

    const clear = () => {
        if (fileUrl) URL.revokeObjectURL(fileUrl);
        setFile(null);
        setFileUrl(null);
        setImages([]);
        setIsProcessing(false);
        setProgress(0);
    };

    return {
        file,
        loadFile,
        images,
        isProcessing,
        progress,
        convert,
        downloadAll,
        clear
    };
}
