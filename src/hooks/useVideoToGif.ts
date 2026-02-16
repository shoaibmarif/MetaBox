import { useState, useEffect } from 'react';
import { convertVideoToGif, VideoToGifOptions } from '../lib/videoToGifUtils';
import { initFFmpeg } from '../lib/videoCompressUtils';

interface UseVideoToGifReturn {
    file: File | null;
    loadFile: (file: File) => void;
    result: Blob | null;
    isProcessing: boolean;
    progress: number;
    options: VideoToGifOptions;
    setOptions: (options: VideoToGifOptions) => void;
    convert: () => Promise<void>;
    clear: () => void;
    ffmpegLoaded: boolean;
    duration: number;
    setDuration: (duration: number) => void;
}

export function useVideoToGif(): UseVideoToGifReturn {
    const [file, setFile] = useState<File | null>(null);
    const [result, setResult] = useState<Blob | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [ffmpegLoaded, setFfmpegLoaded] = useState(false);
    const [duration, setDuration] = useState(0);

    const [options, setOptions] = useState<VideoToGifOptions>({
        startTime: 0,
        endTime: 5, // Default 5 seconds
        fps: 15,
        width: 480 // Default width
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
        setDuration(0);
        setOptions({ startTime: 0, endTime: 5, fps: 15, width: 480 });
    };

    const convert = async () => {
        if (!file || !ffmpegLoaded) return;

        setIsProcessing(true);
        setProgress(0);
        try {
            const blob = await convertVideoToGif(file, options, (p) => {
                setProgress(p);
            });
            setResult(blob);
        } catch (e) {
            console.error("GIF conversion failed", e);
            alert("GIF conversion failed. Please try again.");
        } finally {
            setIsProcessing(false);
        }
    };

    const clear = () => {
        setFile(null);
        setResult(null);
        setIsProcessing(false);
        setProgress(0);
        setDuration(0);
        setOptions({ startTime: 0, endTime: 5, fps: 15, width: 480 });
    };

    return {
        file,
        loadFile,
        result,
        isProcessing,
        progress,
        options,
        setOptions,
        convert,
        clear,
        ffmpegLoaded,
        duration,
        setDuration
    };
}
