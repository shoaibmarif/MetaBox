"use client";
import React, { useState, useRef, useEffect } from 'react';
import { useVideoToGif } from '@/hooks/useVideoToGif';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import { formatTime } from '@/lib/videoTrimUtils';

export function VideoToGif() {
    const {
        file,
        loadFile,
        result,
        isProcessing,
        progress,
        options,
        setOptions,
        convert,
        clear,
        ffmpegLoaded,
        setDuration
    } = useVideoToGif();

    const [videoSrc, setVideoSrc] = useState<string | null>(null);
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        if (file) {
            const url = URL.createObjectURL(file);
            setVideoSrc(url);
            return () => URL.revokeObjectURL(url);
        } else {
            setVideoSrc(null);
        }
    }, [file]);

    const handleLoadedMetadata = () => {
        if (videoRef.current) {
            const dur = videoRef.current.duration;
            setDuration(dur);
            // Default max 5s or duration
            setOptions({ ...options, endTime: Math.min(dur, 5) });
        }
    };

    const handleSetStart = () => {
        if (videoRef.current) {
            setOptions({ ...options, startTime: videoRef.current.currentTime });
        }
    };

    const handleSetEnd = () => {
        if (videoRef.current) {
            setOptions({ ...options, endTime: videoRef.current.currentTime });
        }
    };

    const handleDownload = () => {
        if (!result) return;
        saveAs(result, `${file?.name.split('.')[0] || 'video'}.gif`);
    };

    if (!ffmpegLoaded) {
        return (
            <div className="text-center p-12 text-text-muted">
                <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                Loading GIF processor...
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {!file ? (
                <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
                    <DropZone
                        onFilesAdded={(files) => files.length > 0 && loadFile(files[0])}
                        accept={{ 'video/*': ['.mp4', '.mov', '.avi', '.webm'] }}
                    />
                    <p className="text-xs text-center text-text-muted mt-2">Max file size: 200MB (GIFs are large)</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Controls & Preview */}
                    <div className="space-y-6">
                        <div className="bg-card border border-card-border rounded-2xl p-6 flex flex-col items-center gap-4">
                            <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden border border-gray-800 flex items-center justify-center">
                                {videoSrc && (
                                    <video
                                        ref={videoRef}
                                        src={videoSrc}
                                        controls
                                        className="w-full h-full object-contain"
                                        onLoadedMetadata={handleLoadedMetadata}
                                    />
                                )}
                            </div>

                            <div className="text-center w-full flex justify-between items-center">
                                <div>
                                    <p className="font-medium truncate max-w-[200px]">{file.name}</p>
                                    <p className="text-sm text-text-muted">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                </div>
                                <Button variant="secondary" onClick={clear} className="text-xs px-2 py-1 h-8">Change Video</Button>
                            </div>
                        </div>

                        <div className="bg-card border border-card-border rounded-2xl p-6 space-y-6">
                            <h3 className="font-bold text-sm">GIF Settings</h3>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-medium text-text-muted uppercase">Start Time</label>
                                    <div className="flex gap-2">
                                        <input
                                            type="number"
                                            step="0.1"
                                            value={options.startTime}
                                            onChange={(e) => setOptions({ ...options, startTime: parseFloat(e.target.value) })}
                                            className="w-full bg-card-bg border border-card-border rounded px-2 py-1 text-sm"
                                        />
                                        <Button onClick={handleSetStart} variant="secondary" className="px-2">📍</Button>
                                    </div>
                                    <p className="text-xs text-text-muted">{formatTime(options.startTime)}</p>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-medium text-text-muted uppercase">End Time</label>
                                    <div className="flex gap-2">
                                        <input
                                            type="number"
                                            step="0.1"
                                            value={options.endTime}
                                            onChange={(e) => setOptions({ ...options, endTime: parseFloat(e.target.value) })}
                                            className="w-full bg-card-bg border border-card-border rounded px-2 py-1 text-sm"
                                        />
                                        <Button onClick={handleSetEnd} variant="secondary" className="px-2">📍</Button>
                                    </div>
                                    <p className="text-xs text-text-muted">{formatTime(options.endTime)}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-medium text-text-muted uppercase">FPS (Frame Rate)</label>
                                    <select
                                        value={options.fps}
                                        onChange={(e) => setOptions({ ...options, fps: parseInt(e.target.value) })}
                                        className="w-full bg-card-bg border border-card-border rounded px-2 py-2 text-sm"
                                    >
                                        <option value="10">10 (Low)</option>
                                        <option value="15">15 (Standard)</option>
                                        <option value="24">24 (Smooth)</option>
                                        <option value="30">30 (High)</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-medium text-text-muted uppercase">Width (px)</label>
                                    <input
                                        type="number"
                                        value={options.width}
                                        onChange={(e) => setOptions({ ...options, width: parseInt(e.target.value) })}
                                        className="w-full bg-card-bg border border-card-border rounded px-2 py-2 text-sm"
                                    />
                                </div>
                            </div>

                            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200 text-xs rounded-lg">
                                Duration: {Math.max(0, options.endTime - options.startTime).toFixed(1)}s <br />
                                Note: Long GIFs take time to process. Keep it short ({'<'}10s).
                            </div>

                            <div className="pt-4 border-t border-card-border">
                                <Button
                                    onClick={convert}
                                    isLoading={isProcessing}
                                    disabled={isProcessing}
                                    className="w-full h-12 text-lg"
                                >
                                    {isProcessing ? `Generating GIF...` : 'Convert to GIF'}
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Result */}
                    <div className="bg-card border border-card-border rounded-2xl p-8 flex items-center justify-center bg-gray-50 dark:bg-[#151515]">
                        {!result ? (
                            <div className="text-center text-text-muted space-y-2">
                                <div className="text-4xl opacity-20">🖼️</div>
                                <p>Select clip and click Convert.</p>
                            </div>
                        ) : (
                            <div className="text-center space-y-6 max-w-md animate-in fade-in zoom-in duration-300">
                                <div className="w-24 h-24 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto text-green-500 text-4xl mb-4">
                                    ✓
                                </div>
                                <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">GIF Created!</h3>

                                {/* Preview the GIF */}
                                <div className="border rounded-lg overflow-hidden shadow-sm mx-auto max-w-[200px]">
                                    <img src={URL.createObjectURL(result)} alt="Generated GIF" className="w-full" />
                                </div>

                                <Button onClick={handleDownload} className="w-full h-12 text-lg bg-green-600 hover:bg-green-700">
                                    Download GIF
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
