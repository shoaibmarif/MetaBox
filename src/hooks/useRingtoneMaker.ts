import { useState, useEffect } from 'react';
import { processRingtone, RingtoneOptions } from '../lib/audioRingtoneUtils';
import { initFFmpeg } from '../lib/videoCompressUtils';

interface UseRingtoneMakerReturn {
    file: File | null;
    loadFile: (file: File) => void;
    result: Blob | null;
    isProcessing: boolean;
    progress: number;
    options: RingtoneOptions;
    setOptions: (options: RingtoneOptions) => void;
    process: () => Promise<void>;
    clear: () => void;
    ffmpegLoaded: boolean;
    duration: number; // Duration of source file
    setDuration: (duration: number) => void;
}

export function useRingtoneMaker(): UseRingtoneMakerReturn {
    const [file, setFile] = useState<File | null>(null);
    const [result, setResult] = useState<Blob | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [ffmpegLoaded, setFfmpegLoaded] = useState(false);
    const [duration, setDuration] = useState(0);

    const [options, setOptions] = useState<RingtoneOptions>({
        startTime: 0,
        endTime: 30, // Default 30s for ringtone
        fadeIn: 1,
        fadeOut: 1,
        format: 'm4r'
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
        // Reset options but keep format preference? No, format defaults to m4r
        setOptions({ startTime: 0, endTime: 30, fadeIn: 1, fadeOut: 1, format: 'm4r' });
    };

    const process = async () => {
        if (!file || !ffmpegLoaded) return;

        setIsProcessing(true);
        setProgress(0);
        try {
            const blob = await processRingtone(file, options, (p) => {
                setProgress(p);
            });
            setResult(blob);
        } catch (e) {
            console.error("Ringtone creation failed", e);
            alert("Processing failed. Please try again.");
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
        setOptions({ startTime: 0, endTime: 30, fadeIn: 1, fadeOut: 1, format: 'm4r' });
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
        ffmpegLoaded,
        duration,
        setDuration
    };
}
