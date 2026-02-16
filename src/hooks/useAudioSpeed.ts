import { useState, useEffect } from 'react';
import { processAudioSpeed, AudioSpeedOptions } from '../lib/audioSpeedUtils';
import { initFFmpeg } from '../lib/videoCompressUtils';

interface UseAudioSpeedReturn {
    file: File | null;
    loadFile: (file: File) => void;
    result: Blob | null;
    isProcessing: boolean;
    progress: number;
    options: AudioSpeedOptions;
    setOptions: (options: AudioSpeedOptions) => void;
    process: () => Promise<void>;
    clear: () => void;
    ffmpegLoaded: boolean;
}

export function useAudioSpeed(): UseAudioSpeedReturn {
    const [file, setFile] = useState<File | null>(null);
    const [result, setResult] = useState<Blob | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [ffmpegLoaded, setFfmpegLoaded] = useState(false);

    const [options, setOptions] = useState<AudioSpeedOptions>({
        speed: 1.0,
        reverse: false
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
        setOptions({ speed: 1.0, reverse: false });
    };

    const process = async () => {
        if (!file || !ffmpegLoaded) return;

        setIsProcessing(true);
        setProgress(0);
        try {
            const blob = await processAudioSpeed(file, options, (p) => {
                setProgress(p);
            });
            setResult(blob);
        } catch (e) {
            console.error("Speed adjustment failed", e);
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
        setOptions({ speed: 1.0, reverse: false });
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
