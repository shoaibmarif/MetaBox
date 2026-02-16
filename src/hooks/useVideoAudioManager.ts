import { useState, useEffect } from 'react';
import { processVideoAudio, VideoAudioOptions } from '../lib/videoAudioManagerUtils';
import { initFFmpeg } from '../lib/videoCompressUtils';

interface UseVideoAudioManagerReturn {
    videoFile: File | null;
    audioFile: File | null;
    setAudioFile: (file: File | null) => void;
    loadVideo: (file: File) => void;
    loadAudio: (file: File) => void;
    result: Blob | null;
    isProcessing: boolean;
    progress: number;
    options: VideoAudioOptions;
    setOptions: (options: VideoAudioOptions) => void;
    process: () => Promise<void>;
    clear: () => void;
    ffmpegLoaded: boolean;
}

export function useVideoAudioManager(): UseVideoAudioManagerReturn {
    const [videoFile, setVideoFile] = useState<File | null>(null);
    const [audioFile, setAudioFile] = useState<File | null>(null);
    const [result, setResult] = useState<Blob | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [ffmpegLoaded, setFfmpegLoaded] = useState(false);
    const [options, setOptions] = useState<VideoAudioOptions>({
        action: 'remove'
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

    const loadVideo = (file: File) => {
        setVideoFile(file);
        setResult(null);
        setProgress(0);
    };

    const loadAudio = (file: File) => {
        setAudioFile(file);
        setOptions({ ...options, action: 'replace', audioFile: file });
    };

    const process = async () => {
        if (!videoFile || !ffmpegLoaded) return;
        if (options.action === 'replace' && !audioFile) {
            alert("Please upload an audio file to replace the existing audio.");
            return;
        }

        setIsProcessing(true);
        setProgress(0);
        try {
            const blob = await processVideoAudio(videoFile, { ...options, audioFile: audioFile || undefined }, (p) => {
                setProgress(p);
            });
            setResult(blob);
        } catch (e) {
            console.error("Audio manager failed", e);
            alert("Processing failed. Please try again.");
        } finally {
            setIsProcessing(false);
        }
    };

    const clear = () => {
        setVideoFile(null);
        setAudioFile(null);
        setResult(null);
        setIsProcessing(false);
        setProgress(0);
        setOptions({ action: 'remove' });
    };

    return {
        videoFile,
        audioFile,
        setAudioFile,
        loadVideo,
        loadAudio,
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
