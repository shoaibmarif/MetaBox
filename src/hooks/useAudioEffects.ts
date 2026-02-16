import { useState, useEffect } from 'react';
import { processAudioEffects, AudioEffectsOptions } from '../lib/audioEffectsUtils';
import { initFFmpeg } from '../lib/videoCompressUtils';

interface UseAudioEffectsReturn {
    file: File | null;
    loadFile: (file: File) => void;
    result: Blob | null;
    isProcessing: boolean;
    progress: number;
    options: AudioEffectsOptions;
    setOptions: (options: AudioEffectsOptions) => void;
    process: () => Promise<void>;
    clear: () => void;
    ffmpegLoaded: boolean;
    duration: number;
    setDuration: (duration: number) => void;
}

export function useAudioEffects(): UseAudioEffectsReturn {
    const [file, setFile] = useState<File | null>(null);
    const [result, setResult] = useState<Blob | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [ffmpegLoaded, setFfmpegLoaded] = useState(false);
    const [duration, setDuration] = useState(0);

    const [options, setOptions] = useState<AudioEffectsOptions>({
        fadeIn: 0,
        fadeOut: 0,
        echo: false,
        totalDuration: 0
    });

    // Update totalDuration in options whenever duration changes
    useEffect(() => {
        setOptions(prev => ({ ...prev, totalDuration: duration }));
    }, [duration]);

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
        setOptions({ fadeIn: 0, fadeOut: 0, echo: false, totalDuration: 0 });
    };

    const process = async () => {
        if (!file || !ffmpegLoaded) return;

        setIsProcessing(true);
        setProgress(0);
        try {
            const blob = await processAudioEffects(file, { ...options, totalDuration: duration }, (p) => {
                setProgress(p);
            });
            setResult(blob);
        } catch (e) {
            console.error("Effects processing failed", e);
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
        setOptions({ fadeIn: 0, fadeOut: 0, echo: false, totalDuration: 0 });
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
