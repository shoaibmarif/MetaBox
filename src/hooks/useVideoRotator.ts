import { useState, useEffect } from 'react';
import { rotateVideo, RotateVideoOptions } from '../lib/videoRotateUtils';
import { initFFmpeg } from '../lib/videoCompressUtils';

interface UseVideoRotatorReturn {
    file: File | null;
    loadFile: (file: File) => void;
    result: Blob | null;
    isProcessing: boolean;
    progress: number;
    options: RotateVideoOptions;
    setOptions: (options: RotateVideoOptions) => void;
    rotate: () => Promise<void>;
    clear: () => void;
    ffmpegLoaded: boolean;
}

export function useVideoRotator(): UseVideoRotatorReturn {
    const [file, setFile] = useState<File | null>(null);
    const [result, setResult] = useState<Blob | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [ffmpegLoaded, setFfmpegLoaded] = useState(false);
    const [options, setOptions] = useState<RotateVideoOptions>({
        rotation: 0,
        flipH: false,
        flipV: false
    });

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
        setOptions({ rotation: 0, flipH: false, flipV: false });
    };

    const rotate = async () => {
        if (!file || !ffmpegLoaded) return;

        // If no changes, warn user? Or just process (copy)?
        if (options.rotation === 0 && !options.flipH && !options.flipV) {
            // Let's just allow it, maybe they want to re-encode or just test?
        }

        setIsProcessing(true);
        setProgress(0);
        try {
            const rotatedBlob = await rotateVideo(file, options, (p) => {
                setProgress(p);
            });
            setResult(rotatedBlob);
        } catch (e) {
            console.error("Rotate failed", e);
            alert("Rotate failed. Please try again.");
        } finally {
            setIsProcessing(false);
        }
    };

    const clear = () => {
        setFile(null);
        setResult(null);
        setIsProcessing(false);
        setProgress(0);
        setOptions({ rotation: 0, flipH: false, flipV: false });
    };

    return {
        file,
        loadFile,
        result,
        isProcessing,
        progress,
        options,
        setOptions,
        rotate,
        clear,
        ffmpegLoaded
    };
}
