"use client";
import React, { useState, useEffect } from 'react';
import { processAudioCleanup, CleanupType } from '@/lib/audioCleanupUtils';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import { initFFmpeg } from '@/lib/videoCompressUtils';

interface AudioCleanupProps {
    type: CleanupType;
    title: string;
    description: string;
    icon: string;
}

export function AudioCleanup({ type, title, description, icon }: AudioCleanupProps) {
    const [file, setFile] = useState<File | null>(null);
    const [result, setResult] = useState<Blob | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [ffmpegLoaded, setFfmpegLoaded] = useState(false);
    const [audioSrc, setAudioSrc] = useState<string | null>(null);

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

    useEffect(() => {
        if (file) {
            const url = URL.createObjectURL(file);
            setAudioSrc(url);
            return () => URL.revokeObjectURL(url);
        } else {
            setAudioSrc(null);
        }
    }, [file]);

    const process = async () => {
        if (!file || !ffmpegLoaded) return;

        setIsProcessing(true);
        setProgress(0);
        try {
            const blob = await processAudioCleanup(file, type, (p) => {
                setProgress(p);
            });
            setResult(blob);
        } catch (e) {
            console.error("Cleanup failed", e);
            alert("Processing failed. Please try again.");
        } finally {
            setIsProcessing(false);
        }
    };

    const handleDownload = () => {
        if (!result) return;
        saveAs(result, `cleaned-${file?.name || 'audio'}.mp3`);
    };

    const clear = () => {
        setFile(null);
        setResult(null);
        setIsProcessing(false);
        setProgress(0);
    };

    if (!ffmpegLoaded) {
        return (
            <div className="text-center p-12 text-text-muted">
                <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                Loading tool...
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {!file ? (
                <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
                    <DropZone
                        onFilesAdded={(files) => files.length > 0 && setFile(files[0])}
                        accept={{ 'audio/*': ['.mp3', '.wav', '.aac', '.ogg', '.m4a'] }}
                    />
                    <p className="text-xs text-center text-text-muted mt-2">Max file size: 100MB</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Controls & Preview */}
                    <div className="space-y-6">
                        <div className="bg-card border border-card-border rounded-2xl p-6 flex flex-col items-center gap-4">
                            <div className="w-full bg-black/5 dark:bg-white/5 rounded-lg p-4 flex items-center justify-center">
                                {audioSrc && (
                                    <audio
                                        src={audioSrc}
                                        controls
                                        className="w-full"
                                    />
                                )}
                            </div>

                            <div className="text-center w-full flex justify-between items-center">
                                <div>
                                    <p className="font-medium truncate max-w-[200px]">{file.name}</p>
                                    <p className="text-sm text-text-muted">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                </div>
                                <Button variant="secondary" onClick={clear} className="text-xs px-2 py-1 h-8">Change Audio</Button>
                            </div>
                        </div>

                        <div className="bg-card border border-card-border rounded-2xl p-6 space-y-6">

                            <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
                                <h3 className="font-bold text-sm text-primary mb-1">{title}</h3>
                                <p className="text-xs text-text-muted">{description}</p>
                            </div>

                            <div className="pt-4 border-t border-card-border">
                                <Button
                                    onClick={process}
                                    isLoading={isProcessing}
                                    disabled={isProcessing}
                                    className="w-full h-12 text-lg"
                                >
                                    {isProcessing ? `Processing... ${progress}%` : 'Start Processing'}
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Result */}
                    <div className="bg-card border border-card-border rounded-2xl p-8 flex items-center justify-center bg-gray-50 dark:bg-[#151515]">
                        {!result ? (
                            <div className="text-center text-text-muted space-y-2">
                                <div className="text-4xl opacity-20">{icon}</div>
                                <p>Ready to clean up your audio.</p>
                            </div>
                        ) : (
                            <div className="text-center space-y-6 max-w-md animate-in fade-in zoom-in duration-300">
                                <div className="w-24 h-24 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto text-green-500 text-4xl mb-4">
                                    ✓
                                </div>
                                <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">Cleanup Complete!</h3>

                                <audio controls src={URL.createObjectURL(result)} className="w-full mb-4" />

                                <Button onClick={handleDownload} className="w-full h-12 text-lg bg-green-600 hover:bg-green-700">
                                    Download Result
                                </Button>
                                <Button variant="ghost" onClick={clear} className="text-xs">
                                    Start Over
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
