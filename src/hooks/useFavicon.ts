import { useState } from 'react';
import { generateIco } from '../lib/icoUtils';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

interface FaviconResult {
    ico: Blob;
    pngs: { [size: number]: Blob };
}

interface UseFaviconReturn {
    file: File | null;
    loadFile: (file: File) => void;
    result: FaviconResult | null;
    isProcessing: boolean;
    generate: () => Promise<void>;
    downloadZip: () => Promise<void>;
    clear: () => void;
}

export function useFavicon(): UseFaviconReturn {
    const [file, setFile] = useState<File | null>(null);
    const [result, setResult] = useState<FaviconResult | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [imageSrc, setImageSrc] = useState<string | null>(null);

    const loadFile = (inputFile: File) => {
        setFile(inputFile);
        const url = URL.createObjectURL(inputFile);
        setImageSrc(url);
        setResult(null);
    };

    const generate = async () => {
        if (!imageSrc) return;
        setIsProcessing(true);
        try {
            // 1. Generate ICO
            const icoBlob = await generateIco(imageSrc); // 16, 32, 48 inside

            // 2. Generate PNGs (16, 32, 180, 192, 512)
            const sizes = [16, 32, 48, 180, 192, 512];
            const pngs: { [size: number]: Blob } = {};

            const img = new Image();
            img.src = imageSrc;
            await new Promise(r => img.onload = r);

            for (const size of sizes) {
                const canvas = document.createElement('canvas');
                canvas.width = size;
                canvas.height = size;
                const ctx = canvas.getContext('2d');
                if (ctx) {
                    ctx.drawImage(img, 0, 0, size, size);
                    const blob = await new Promise<Blob>(resolve => canvas.toBlob(b => resolve(b!), 'image/png'));
                    pngs[size] = blob;
                }
            }

            if (icoBlob) {
                setResult({ ico: icoBlob, pngs });
            }

        } catch (e) {
            console.error(e);
        } finally {
            setIsProcessing(false);
        }
    };

    const downloadZip = async () => {
        if (!result) return;
        const zip = new JSZip();
        zip.file("favicon.ico", result.ico);

        Object.entries(result.pngs).forEach(([size, blob]) => {
            if (size === '180') zip.file("apple-touch-icon.png", blob);
            else if (size === '192') zip.file("android-chrome-192x192.png", blob);
            else if (size === '512') zip.file("android-chrome-512x512.png", blob);
            else zip.file(`favicon-${size}x${size}.png`, blob);
        });

        const content = await zip.generateAsync({ type: "blob" });
        saveAs(content, "favicon_package.zip");
    };

    const clear = () => {
        if (imageSrc) URL.revokeObjectURL(imageSrc);
        setFile(null);
        setImageSrc(null);
        setResult(null);
        setIsProcessing(false);
    };

    return {
        file,
        loadFile,
        result,
        isProcessing,
        generate,
        downloadZip,
        clear
    };
}
