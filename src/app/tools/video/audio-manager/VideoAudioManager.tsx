"use client";
import React, { useState, useRef, useEffect } from 'react';
import { useVideoAudioManager } from '@/hooks/useVideoAudioManager';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import clsx from 'clsx';

export function VideoAudioManager() {
    const {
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
    } = useVideoAudioManager();

    const [videoSrc, setVideoSrc] = useState<string | null>(null);

    useEffect(() => {
        if (videoFile) {
            const url = URL.createObjectURL(videoFile);
            setVideoSrc(url);
            return () => URL.revokeObjectURL(url);
        } else {
            setVideoSrc(null);
        }
    }, [videoFile]);

    const handleDownload = () => {
        if (!result) return;
        saveAs(result, `processed-${videoFile?.name || 'video'}.mp4`);
    };

    if (!ffmpegLoaded) {
        return (
            <div className="text-center p-12 text-text-muted">
                <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                Loading processor...
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {!videoFile ? (
                <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
                    <h3 className="text-center font-medium mb-4">Upload Video</h3>
                    <DropZone
                        onFilesAdded={(files) => files.length > 0 && loadVideo(files[0])}
                        accept={{ 'video/*': ['.mp4', '.mov', '.avi', '.webm', '.mkv'] }}
                    />
                    <p className="text-xs text-center text-text-muted mt-2">Max file size: 500MB</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Controls & Preview */}
                    <div className="space-y-6">
                        <div className="bg-card border border-card-border rounded-2xl p-6 flex flex-col items-center gap-4">
                            <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden border border-gray-800 flex items-center justify-center">
                                {videoSrc && (
                                    <video
                                        src={videoSrc}
                                        controls
                                        className="w-full h-full"
                                    />
                                )}
                            </div>

                            <div className="text-center w-full flex justify-between items-center">
                                <div>
                                    <p className="font-medium truncate max-w-[200px]">{videoFile.name}</p>
                                    <p className="text-sm text-text-muted">{(videoFile.size / 1024 / 1024).toFixed(2)} MB</p>
                                </div>
                                <Button variant="secondary" onClick={clear} className="text-xs px-2 py-1 h-8">Change Video</Button>
                            </div>
                        </div>

                        <div className="bg-card border border-card-border rounded-2xl p-6 space-y-6">
                            <h3 className="font-bold text-sm">Audio Actions</h3>

                            <div className="flex gap-4">
                                <button
                                    onClick={() => setOptions({ action: 'remove' })}
                                    className={clsx(
                                        "flex-1 py-4 px-4 rounded-xl border text-center transition-all",
                                        options.action === 'remove'
                                            ? "bg-primary/10 border-primary text-primary"
                                            : "bg-card-bg border-card-border hover:border-primary/50"
                                    )}
                                >
                                    <div className="text-2xl mb-2">🔇</div>
                                    <div className="font-medium">Remove Audio</div>
                                    <div className="text-xs opacity-70 mt-1">Mute video completely</div>
                                </button>

                                <button
                                    onClick={() => setOptions({ action: 'replace', audioFile: audioFile || undefined })}
                                    className={clsx(
                                        "flex-1 py-4 px-4 rounded-xl border text-center transition-all",
                                        options.action === 'replace'
                                            ? "bg-primary/10 border-primary text-primary"
                                            : "bg-card-bg border-card-border hover:border-primary/50"
                                    )}
                                >
                                    <div className="text-2xl mb-2">🎵</div>
                                    <div className="font-medium">Replace Audio</div>
                                    <div className="text-xs opacity-70 mt-1">Add new music/sound</div>
                                </button>
                            </div>

                            {options.action === 'replace' && (
                                <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                                    <div className="border-t border-card-border pt-4">
                                        <h4 className="text-sm font-medium mb-3">Select New Audio</h4>
                                        {!audioFile ? (
                                            <div className="border-2 border-dashed border-card-border rounded-lg p-6 text-center hover:bg-card-bg/50 transition-colors">
                                                <DropZone
                                                    onFilesAdded={(files) => files.length > 0 && loadAudio(files[0])}
                                                    accept={{ 'audio/*': ['.mp3', '.wav', '.aac', '.m4a'] }}
                                                    className="w-full h-full"
                                                />
                                                <p className="text-sm text-text-muted mt-2">Click or drag audio file here</p>
                                            </div>
                                        ) : (
                                            <div className="bg-card-bg rounded-lg p-3 flex items-center justify-between border border-card-border">
                                                <div className="flex items-center gap-3 overflow-hidden">
                                                    <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded flex items-center justify-center text-blue-500">
                                                        ♫
                                                    </div>
                                                    <div className="truncate">
                                                        <p className="text-sm font-medium truncate">{audioFile.name}</p>
                                                        <p className="text-xs text-text-muted">{(audioFile.size / 1024 / 1024).toFixed(2)} MB</p>
                                                    </div>
                                                </div>
                                                <Button variant="ghost" onClick={() => setAudioFile(null)} className="h-8 w-8 p-0 text-red-500">✕</Button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            <div className="pt-4 border-t border-card-border">
                                <Button
                                    onClick={process}
                                    isLoading={isProcessing}
                                    disabled={isProcessing}
                                    className="w-full h-12 text-lg"
                                >
                                    {isProcessing ? `Processing... ${progress}%` :
                                        options.action === 'remove' ? 'Remove Audio' : 'Replace Audio'
                                    }
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Result */}
                    <div className="bg-card border border-card-border rounded-2xl p-8 flex items-center justify-center bg-gray-50 dark:bg-[#151515]">
                        {!result ? (
                            <div className="text-center text-text-muted space-y-2">
                                <div className="text-4xl opacity-20">🎬</div>
                                <p>Select action and click Process.</p>
                                <p className="text-xs max-w-xs mx-auto opacity-70">
                                    Create a silent video or add a new soundtrack.
                                </p>
                            </div>
                        ) : (
                            <div className="text-center space-y-6 max-w-md animate-in fade-in zoom-in duration-300">
                                <div className="w-24 h-24 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto text-green-500 text-4xl mb-4">
                                    ✓
                                </div>
                                <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">Completed!</h3>

                                <Button onClick={handleDownload} className="w-full h-12 text-lg bg-green-600 hover:bg-green-700">
                                    Download Video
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
