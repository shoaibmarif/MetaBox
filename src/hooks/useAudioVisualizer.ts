import { useState, useEffect } from 'react';
import { processAudioVisualizer, VisualizerOptions } from '../lib/audioVisualizerUtils';
import { initFFmpeg } from '../lib/videoCompressUtils';

interface UseAudioVisualizerReturn {
    file: File | null;
    loadFile: (file: File) => void;
    result: Blob | null;
    isProcessing: boolean;
    progress: number;
    options: VisualizerOptions;
    setOptions: (options: VisualizerOptions) => void;
    process: () => Promise<void>;
    clear: () => void;
    ffmpegLoaded: boolean;
}

export function useAudioVisualizer(): UseAudioVisualizerReturn {
    const [file, setFile] = useState<File | null>(null);
    const [result, setResult] = useState<Blob | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [ffmpegLoaded, setFfmpegLoaded] = useState(false);

    const [options, setOptions] = useState<VisualizerOptions>({
        width: 1280,
        height: 720,
        color: 'white', // FFmpeg color name
        mode: 'line',
        backgroundColor: 'black' // Not used yet in simple implementation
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
        setOptions({
            width: 1280,
            height: 720,
            color: 'cyan',
            mode: 'line',
            backgroundColor: 'black'
        });
    };

    const process = async () => {
        if (!file || !ffmpegLoaded) return;

        setIsProcessing(true);
        setProgress(0);
        try {
            const blob = await processAudioVisualizer(file, options, (p) => {
                setProgress(p);
            });
            setResult(blob);
        } catch (e) {
            console.error("Visualizer creation failed", e);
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
