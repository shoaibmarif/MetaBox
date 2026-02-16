import { useState, useEffect } from 'react';
import { processAudioVolume, AudioVolumeOptions } from '../lib/audioVolumeUtils';
import { initFFmpeg } from '../lib/videoCompressUtils';

interface UseAudioVolumeReturn {
    file: File | null;
    loadFile: (file: File) => void;
    result: Blob | null;
    isProcessing: boolean;
    progress: number;
    options: AudioVolumeOptions;
    setOptions: (options: AudioVolumeOptions) => void;
    process: () => Promise<void>;
    clear: () => void;
    ffmpegLoaded: boolean;
}

export function useAudioVolume(): UseAudioVolumeReturn {
    const [file, setFile] = useState<File | null>(null);
    const [result, setResult] = useState<Blob | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [ffmpegLoaded, setFfmpegLoaded] = useState(false);

    const [options, setOptions] = useState<AudioVolumeOptions>({
        volume: 1.0,
        channelMode: 'original'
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
        setOptions({ volume: 1.0, channelMode: 'original' });
    };

    const process = async () => {
        if (!file || !ffmpegLoaded) return;

        setIsProcessing(true);
        setProgress(0);
        try {
            const blob = await processAudioVolume(file, options, (p) => {
                setProgress(p);
            });
            setResult(blob);
        } catch (e) {
            console.error("Volume adjustment failed", e);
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
        setOptions({ volume: 1.0, channelMode: 'original' });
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
