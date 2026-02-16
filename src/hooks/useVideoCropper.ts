import { useState, useEffect } from 'react';
import { cropVideo, CropVideoOptions } from '../lib/videoCropUtils';
import { initFFmpeg } from '../lib/videoCompressUtils';

interface UseVideoCropperReturn {
    file: File | null;
    loadFile: (file: File) => void;
    result: Blob | null;
    isProcessing: boolean;
    progress: number;
    crop: CropVideoOptions; // The active crop in pixels relative to video original size
    setCrop: (crop: CropVideoOptions) => void;
    processCrop: () => Promise<void>;
    clear: () => void;
    ffmpegLoaded: boolean;
}

export function useVideoCropper(): UseVideoCropperReturn {
    const [file, setFile] = useState<File | null>(null);
    const [result, setResult] = useState<Blob | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [ffmpegLoaded, setFfmpegLoaded] = useState(false);

    // We don't initialize crop here because it depends on video dimensions. 
    // The UI will handle calculation of pixels based on percentage crop from react-easy-crop.
    const [crop, setCrop] = useState<CropVideoOptions>({ x: 0, y: 0, width: 0, height: 0 });

    useEffect(() => {
        const load = async () => {
            try {
                await initFFmpeg();
                setFfmpegLoaded(true);
            } catch (e) {
                console.error("Failed into init FFmpeg", e);
            }
        };
        load();
    }, []);

    const loadFile = (inputFile: File) => {
        setFile(inputFile);
        setResult(null);
        setProgress(0);
    };

    const processCrop = async () => {
        if (!file || !ffmpegLoaded) return;
        if (crop.width === 0 || crop.height === 0) {
            alert("Invalid crop dimensions");
            return;
        }

        setIsProcessing(true);
        setProgress(0);
        try {
            const croppedBlob = await cropVideo(file, crop, (p) => {
                setProgress(p);
            });
            setResult(croppedBlob);
        } catch (e) {
            console.error("Crop failed", e);
            alert("Crop failed. Please try again.");
        } finally {
            setIsProcessing(false);
        }
    };

    const clear = () => {
        setFile(null);
        setResult(null);
        setIsProcessing(false);
        setProgress(0);
    };

    return {
        file,
        loadFile,
        result,
        isProcessing,
        progress,
        crop,
        setCrop,
        processCrop,
        clear,
        ffmpegLoaded
    };
}
