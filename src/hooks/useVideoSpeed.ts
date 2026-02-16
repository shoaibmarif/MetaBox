import { useState, useEffect } from 'react';
import { changeVideoSpeed, VideoSpeedOptions } from '../lib/videoSpeedUtils';
import { initFFmpeg } from '../lib/videoCompressUtils';

interface UseVideoSpeedReturn {
    file: File | null;
    loadFile: (file: File) => void;
    result: Blob | null;
    isProcessing: boolean;
    progress: number;
    options: VideoSpeedOptions;
    setOptions: (options: VideoSpeedOptions) => void;
    process: () => Promise<void>;
    clear: () => void;
    ffmpegLoaded: boolean;
}

export function useVideoSpeed(): UseVideoSpeedReturn {
    const [file, setFile] = useState<File | null>(null);
    const [result, setResult] = useState<Blob | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [ffmpegLoaded, setFfmpegLoaded] = useState(false);
    const [options, setOptions] = useState<VideoSpeedOptions>({
        speed: 1.0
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
        setOptions({ speed: 1.0 });
    };

    const process = async () => {
        if (!file || !ffmpegLoaded) return;
        if (options.speed === 1.0) {
            // No op? Or re-encode? Let's check.
            // If explicit process is called, likely user wants to ensure format or just run it.
        }

        setIsProcessing(true);
        setProgress(0);
        try {
            const blobs = await changeVideoSpeed(file, options, (p) => {
                setProgress(p);
            });
            setResult(blobs);
        } catch (e) {
            console.error("Speed change failed", e);
            alert("Speed change failed. Please try again.");
        } finally {
            setIsProcessing(false);
        }
    };

    const clear = () => {
        setFile(null);
        setResult(null);
        setIsProcessing(false);
        setProgress(0);
        setOptions({ speed: 1.0 });
    };

    return {
        file,
        loadFile,
        result,
        isProcessing,
        progress,
        options,
        setOptions,
        process,
        clear,
        ffmpegLoaded
    };
}
