"use client";
import React, { useRef, useState, useEffect } from 'react';
import { useVideoTrimmer } from '@/hooks/useVideoTrimmer';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import clsx from 'clsx';
import { formatTime } from '@/lib/videoTrimUtils';

export function VideoTrimmer() {
    const {
        file,
        loadFile,
        result,
        isProcessing,
        progress,
        options,
        setOptions,
        trim,
        clear,
        ffmpegLoaded,
        duration,
        setDuration
    } = useVideoTrimmer();

    const videoRef = useRef<HTMLVideoElement>(null);
    const [videoSrc, setVideoSrc] = useState<string | null>(null);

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
            setOptions({ startTime: 0, endTime: dur });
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
        saveAs(result, `trimmed-${file?.name || 'video.mp4'}`);
    };

    if (!ffmpegLoaded) {
        return (
            <div className="text-center p-12 text-text-muted">
                <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                Loading video processor...
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {!file ? (
                <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
                    <DropZone
                        onFilesAdded={(files) => files.length > 0 && loadFile(files[0])}
                        accept={{ 'video/*': ['.mp4', '.mov', '.avi', '.webm', '.mkv'] }}
                    />
                    <p className="text-xs text-center text-text-muted mt-2">Max file size: 500MB</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Controls & Preview */}
                    <div className="space-y-6">
                        <div className="bg-card border border-card-border rounded-2xl p-6 flex flex-col items-center gap-4">
                            <div className="w-full bg-black rounded-lg overflow-hidden aspect-video relative">
                                {videoSrc && (
                                    <video
                                        ref={videoRef}
                                        src={videoSrc}
                                        controls
                                        className="w-full h-full"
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
                            <h3 className="font-bold text-sm">Trim Settings</h3>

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

                            <div className="pt-4 border-t border-card-border">
                                <Button
                                    onClick={trim}
                                    isLoading={isProcessing}
                                    disabled={isProcessing}
                                    className="w-full h-12 text-lg"
                                >
                                    {isProcessing ? `Trimming... ${progress}%` : 'Trim Video'}
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Result */}
                    <div className="bg-card border border-card-border rounded-2xl p-8 flex items-center justify-center bg-gray-50 dark:bg-[#151515]">
                        {!result ? (
                            <div className="text-center text-text-muted space-y-2">
                                <div className="text-4xl opacity-20">✂️</div>
                                <p>Set start/end times and click Trim.</p>
                                <p className="text-xs max-w-xs mx-auto opacity-70">
                                    Tip: Use the "📍" buttons to set time from the video player.
                                </p>
                            </div>
                        ) : (
                            <div className="text-center space-y-6 max-w-md animate-in fade-in zoom-in duration-300">
                                <div className="w-24 h-24 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto text-green-500 text-4xl mb-4">
                                    ✓
                                </div>
                                <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">Trimmed!</h3>

                                <div className="flex justify-center gap-8 text-sm">
                                    <div>
                                        <p className="text-text-muted mb-1">Old Duration</p>
                                        <p className="font-bold">{formatTime(duration)}</p>
                                    </div>
                                    <div className="text-3xl text-text-muted">→</div>
                                    <div>
                                        <p className="text-text-muted mb-1">New Duration</p>
                                        <p className="font-bold text-green-600">{formatTime(options.endTime - options.startTime)}</p>
                                    </div>
                                </div>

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
