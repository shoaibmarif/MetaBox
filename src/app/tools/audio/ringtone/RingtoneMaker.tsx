"use client";
import React, { useState, useEffect, useRef } from 'react';
import { useRingtoneMaker } from '@/hooks/useRingtoneMaker';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import clsx from 'clsx';

export function RingtoneMaker() {
    const {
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
    } = useRingtoneMaker();

    const [audioSrc, setAudioSrc] = useState<string | null>(null);
    const audioRef = useRef<HTMLAudioElement>(null);

    useEffect(() => {
        if (file) {
            const url = URL.createObjectURL(file);
            setAudioSrc(url);
            return () => URL.revokeObjectURL(url);
        } else {
            setAudioSrc(null);
        }
    }, [file]);

    const handleLoadedMetadata = () => {
        if (audioRef.current) {
            const dur = audioRef.current.duration;
            setDuration(dur);
            // Limit initial selection to 30s or full duration
            setOptions({ ...options, endTime: Math.min(30, dur) });
        }
    };

    const handleDownload = () => {
        if (!result) return;
        saveAs(result, `ringtone-${file?.name || 'audio'}.${options.format}`);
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
                        onFilesAdded={(files) => files.length > 0 && loadFile(files[0])}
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
                                        ref={audioRef}
                                        src={audioSrc}
                                        controls
                                        className="w-full"
                                        onLoadedMetadata={handleLoadedMetadata}
                                    // Update time if user scrubs? Maybe sync with inputs? 
                                    // For now, simpler standard audio element.
                                    />
                                )}
                            </div>

                            <div className="text-center w-full flex justify-between items-center">
                                <div>
                                    <p className="font-medium truncate max-w-[200px]">{file.name}</p>
                                    <p className="text-sm text-text-muted">
                                        {(file.size / 1024 / 1024).toFixed(2)} MB • {duration > 0 ? `${duration.toFixed(1)}s` : 'Loading...'}
                                    </p>
                                </div>
                                <Button variant="secondary" onClick={clear} className="text-xs px-2 py-1 h-8">Change Audio</Button>
                            </div>
                        </div>

                        <div className="bg-card border border-card-border rounded-2xl p-6 space-y-6">

                            {/* Trim Controls */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-medium text-text-muted uppercase">Start Time (sec)</label>
                                    <input
                                        type="number"
                                        min="0"
                                        max={duration}
                                        step="0.1"
                                        value={options.startTime}
                                        onChange={(e) => {
                                            const val = Math.min(parseFloat(e.target.value), options.endTime - 1);
                                            setOptions({ ...options, startTime: Math.max(0, val) });
                                        }}
                                        className="w-full bg-card-bg border border-card-border rounded px-2 py-2 text-sm"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-medium text-text-muted uppercase">End Time (sec)</label>
                                    <input
                                        type="number"
                                        min="0"
                                        max={duration}
                                        step="0.1"
                                        value={options.endTime}
                                        onChange={(e) => {
                                            const val = Math.max(parseFloat(e.target.value), options.startTime + 1);
                                            setOptions({ ...options, endTime: Math.min(duration, val) });
                                        }}
                                        className="w-full bg-card-bg border border-card-border rounded px-2 py-2 text-sm"
                                    />
                                </div>
                            </div>

                            <div className="text-xs text-center text-text-muted">
                                Duration: <span className="font-medium text-primary">{(options.endTime - options.startTime).toFixed(1)}s</span>
                                {(options.endTime - options.startTime) > 30 && (
                                    <span className="text-amber-500 ml-2">⚠ May be too long for some phones (keep &lt; 30s)</span>
                                )}
                            </div>

                            {/* Fade Controls */}
                            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-card-border">
                                <div className="space-y-2">
                                    <label className="text-xs font-medium text-text-muted uppercase">Fade In (sec)</label>
                                    <input
                                        type="number"
                                        min="0"
                                        max="5"
                                        step="0.5"
                                        value={options.fadeIn}
                                        onChange={(e) => setOptions({ ...options, fadeIn: parseFloat(e.target.value) })}
                                        className="w-full bg-card-bg border border-card-border rounded px-2 py-2 text-sm"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-medium text-text-muted uppercase">Fade Out (sec)</label>
                                    <input
                                        type="number"
                                        min="0"
                                        max="5"
                                        step="0.5"
                                        value={options.fadeOut}
                                        onChange={(e) => setOptions({ ...options, fadeOut: parseFloat(e.target.value) })}
                                        className="w-full bg-card-bg border border-card-border rounded px-2 py-2 text-sm"
                                    />
                                </div>
                            </div>

                            {/* Format Selector */}
                            <div className="space-y-3 pt-2 border-t border-card-border">
                                <h3 className="font-bold text-sm">Output Format</h3>
                                <div className="grid grid-cols-2 gap-2">
                                    <button
                                        onClick={() => setOptions({ ...options, format: 'm4r' })}
                                        className={clsx(
                                            "py-3 px-3 rounded-lg text-sm font-medium transition-all border",
                                            options.format === 'm4r'
                                                ? "bg-primary text-primary-foreground border-primary"
                                                : "bg-card-bg border-card-border hover:border-primary/50"
                                        )}
                                    >
                                        iPhone (.m4r)
                                    </button>
                                    <button
                                        onClick={() => setOptions({ ...options, format: 'mp3' })}
                                        className={clsx(
                                            "py-3 px-3 rounded-lg text-sm font-medium transition-all border",
                                            options.format === 'mp3'
                                                ? "bg-primary text-primary-foreground border-primary"
                                                : "bg-card-bg border-card-border hover:border-primary/50"
                                        )}
                                    >
                                        Android (.mp3)
                                    </button>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-card-border">
                                <Button
                                    onClick={process}
                                    isLoading={isProcessing}
                                    disabled={isProcessing}
                                    className="w-full h-12 text-lg"
                                >
                                    {isProcessing ? `Processing... ${progress}%` : 'Create Ringtone'}
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Result */}
                    <div className="bg-card border border-card-border rounded-2xl p-8 flex items-center justify-center bg-gray-50 dark:bg-[#151515]">
                        {!result ? (
                            <div className="text-center text-text-muted space-y-2">
                                <div className="text-4xl opacity-20">🔔</div>
                                <p>Select snippet and click Create.</p>
                            </div>
                        ) : (
                            <div className="text-center space-y-6 max-w-md animate-in fade-in zoom-in duration-300">
                                <div className="w-24 h-24 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto text-green-500 text-4xl mb-4">
                                    ✓
                                </div>
                                <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">Ringtone Ready!</h3>

                                <audio controls src={URL.createObjectURL(result)} className="w-full mb-4" />

                                <Button onClick={handleDownload} className="w-full h-12 text-lg bg-green-600 hover:bg-green-700">
                                    Download Ringtone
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
