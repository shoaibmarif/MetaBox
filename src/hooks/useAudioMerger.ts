import { useState, useEffect } from 'react';
import { mergeAudioFiles } from '../lib/audioMergerUtils';
import { initFFmpeg } from '../lib/videoCompressUtils';

interface UseAudioMergerReturn {
    files: File[];
    addFiles: (newFiles: File[]) => void;
    removeFile: (index: number) => void;
    moveFile: (index: number, direction: 'up' | 'down') => void;
    result: Blob | null;
    setResult: (blob: Blob | null) => void;
    isProcessing: boolean;
    progress: number;
    merge: () => Promise<void>;
    clear: () => void;
    ffmpegLoaded: boolean;
}

export function useAudioMerger(): UseAudioMergerReturn {
    const [files, setFiles] = useState<File[]>([]);
    const [result, setResult] = useState<Blob | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [ffmpegLoaded, setFfmpegLoaded] = useState(false);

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

    const addFiles = (newFiles: File[]) => {
        setFiles(prev => [...prev, ...newFiles]);
        setResult(null);
    };

    const removeFile = (index: number) => {
        setFiles(prev => prev.filter((_, i) => i !== index));
        setResult(null);
    };

    const moveFile = (index: number, direction: 'up' | 'down') => {
        setFiles(prev => {
            const newFiles = [...prev];
            const targetIndex = direction === 'up' ? index - 1 : index + 1;

            if (targetIndex >= 0 && targetIndex < newFiles.length) {
                [newFiles[index], newFiles[targetIndex]] = [newFiles[targetIndex], newFiles[index]];
            }
            return newFiles;
        });
    };

    const merge = async () => {
        if (files.length < 2 || !ffmpegLoaded) return;

        setIsProcessing(true);
        setProgress(0);
        try {
            const blob = await mergeAudioFiles(files, (p) => {
                setProgress(p);
            });
            setResult(blob);
        } catch (e) {
            console.error("Merge failed", e);
            alert("Merge failed. Please try again with simple audio formats.");
        } finally {
            setIsProcessing(false);
        }
    };

    const clear = () => {
        setFiles([]);
        setResult(null);
        setIsProcessing(false);
        setProgress(0);
    };

    return {
        files,
        addFiles,
        removeFile,
        moveFile,
        result,
        setResult,
        isProcessing,
        progress,
        merge,
        clear,
        ffmpegLoaded
    };
}
