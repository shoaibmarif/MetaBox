"use client";
import React, { useState, useEffect } from 'react';
import { useAudioVolume } from '@/hooks/useAudioVolume';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import clsx from 'clsx';
import { AudioVolumeOptions } from '@/lib/audioVolumeUtils';

export function AudioVolume() {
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
        ffmpegLoaded
    } = useAudioVolume();

    const [audioSrc, setAudioSrc] = useState<string | null>(null);

    useEffect(() => {
        if (file) {
            const url = URL.createObjectURL(file);
            setAudioSrc(url);
            return () => URL.revokeObjectURL(url);
        } else {
            setAudioSrc(null);
        }
    }, [file]);

    const handleDownload = () => {
        if (!result) return;
        saveAs(result, `processed-${file?.name || 'audio'}.mp3`);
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

                            {/* Volume Slider */}
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <h3 className="font-bold text-sm">Volume</h3>
                                    <span className="text-sm font-medium bg-primary/10 text-primary px-2 py-1 rounded">
                                        {(options.volume * 100).toFixed(0)}%
                                    </span>
                                </div>
                                <input
                                    type="range"
                                    min="0"
                                    max="3"
                                    step="0.1"
                                    value={options.volume}
                                    onChange={(e) => setOptions({ ...options, volume: parseFloat(e.target.value) })}
                                    className="w-full accent-primary h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                                />
                                <div className="flex justify-between text-xs text-text-muted">
                                    <span>0% (Mute)</span>
                                    <span>100% (Original)</span>
                                    <span>300% (Boost)</span>
                                </div>
                            </div>

                            {/* Channel Mode */}
                            <div className="space-y-3">
                                <h3 className="font-bold text-sm">Channels</h3>
                                <div className="grid grid-cols-2 gap-2">
                                    {[
                                        { id: 'original', label: 'Original' },
                                        { id: 'stereo', label: 'Stereo' },
                                        { id: 'mono', label: 'Mono (Mix)' },
                                        { id: 'left-only', label: 'Left Only' },
                                        { id: 'right-only', label: 'Right Only' },
                                    ].map((mode) => (
                                        <button
                                            key={mode.id}
                                            onClick={() => setOptions({ ...options, channelMode: mode.id as any })}
                                            className={clsx(
                                                "py-2 px-3 rounded-lg text-sm font-medium transition-all border",
                                                options.channelMode === mode.id
                                                    ? "bg-primary text-primary-foreground border-primary"
                                                    : "bg-card-bg border-card-border hover:border-primary/50"
                                            )}
                                        >
                                            {mode.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-4 border-t border-card-border">
                                <Button
                                    onClick={process}
                                    isLoading={isProcessing}
                                    disabled={isProcessing}
                                    className="w-full h-12 text-lg"
                                >
                                    {isProcessing ? `Processing... ${progress}%` : 'Process Audio'}
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Result */}
                    <div className="bg-card border border-card-border rounded-2xl p-8 flex items-center justify-center bg-gray-50 dark:bg-[#151515]">
                        {!result ? (
                            <div className="text-center text-text-muted space-y-2">
                                <div className="text-4xl opacity-20">🎚️</div>
                                <p>Adjust settings and click Process.</p>
                            </div>
                        ) : (
                            <div className="text-center space-y-6 max-w-md animate-in fade-in zoom-in duration-300">
                                <div className="w-24 h-24 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto text-green-500 text-4xl mb-4">
                                    ✓
                                </div>
                                <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">Processed!</h3>

                                <audio controls src={URL.createObjectURL(result)} className="w-full mb-4" />

                                <Button onClick={handleDownload} className="w-full h-12 text-lg bg-green-600 hover:bg-green-700">
                                    Download Processed MP3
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
