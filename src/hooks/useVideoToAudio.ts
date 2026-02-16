import { useState, useEffect } from 'react';
import { extractAudioFromVideo, VideoToAudioOptions } from '../lib/videoToAudioUtils';
import { initFFmpeg } from '../lib/videoCompressUtils';

interface UseVideoToAudioReturn {
    file: File | null;
    loadFile: (file: File) => void;
    result: Blob | null;
    isProcessing: boolean;
    progress: number;
    options: VideoToAudioOptions;
    setOptions: (options: VideoToAudioOptions) => void;
    extract: () => Promise<void>;
    clear: () => void;
    ffmpegLoaded: boolean;
}

export function useVideoToAudio(): UseVideoToAudioReturn {
    const [file, setFile] = useState<File | null>(null);
    const [result, setResult] = useState<Blob | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [ffmpegLoaded, setFfmpegLoaded] = useState(false);
    const [options, setOptions] = useState<VideoToAudioOptions>({
        format: 'mp3'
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
    };

    const extract = async () => {
        if (!file || !ffmpegLoaded) return;

        setIsProcessing(true);
        setProgress(0);
        try {
            const blob = await extractAudioFromVideo(file, options, (p) => {
                setProgress(p);
            });
            setResult(blob);
        } catch (e) {
            console.error("Extraction failed", e);
            alert("Extraction failed. Please try again.");
        } finally {
            setIsProcessing(false);
        }
    };

    const clear = () => {
        setFile(null);
        setResult(null);
        setIsProcessing(false);
        setProgress(0);
        setOptions({ format: 'mp3' });
    };

    return {
        file,
        loadFile,
        result,
        isProcessing,
        progress,
        options,
        setOptions,
        extract,
        clear,
        ffmpegLoaded
    };
}
