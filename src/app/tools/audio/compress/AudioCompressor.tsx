"use client";
import React from 'react';
import { useAudioCompressor } from '@/hooks/useAudioCompressor';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import clsx from 'clsx';

export function AudioCompressor() {
    const {
        file,
        loadFile,
        result,
        isProcessing,
        progress,
        options,
        setOptions,
        compress,
        clear,
        ffmpegLoaded
    } = useAudioCompressor();

    const handleDownload = () => {
        if (!result) return;
        saveAs(result, `compressed-${file?.name.split('.')[0] || 'audio'}.mp3`);
    };

    if (!ffmpegLoaded) {
        return (
            <div className="text-center p-12 text-text-muted">
                <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                Loading audio processor...
            </div>
        );
    }

    const bitrates = ['320k', '256k', '192k', '128k', '96k', '64k'];

    return (
        <div className="space-y-8">
            {!file ? (
                <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
                    <DropZone
                        onFilesAdded={(files) => files.length > 0 && loadFile(files[0])}
                        accept={{ 'audio/*': ['.mp3', '.wav', '.ogg', '.aac', '.m4a'] }}
                    />
                    <p className="text-xs text-center text-text-muted mt-2">Max file size: 200MB</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Controls */}
                    <div className="space-y-6">
                        <div className="bg-card border border-card-border rounded-2xl p-6 flex flex-col items-center gap-4">
                            <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/20 rounded-xl flex items-center justify-center text-orange-500 text-2xl">
                                📉
                            </div>
                            <div className="text-center">
                                <p className="font-medium">{file.name}</p>
                                <p className="text-sm text-text-muted">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                            </div>
                            <Button variant="secondary" onClick={clear} className="text-xs px-2 py-1 h-8">Change Audio</Button>
                        </div>

                        <div className="bg-card border border-card-border rounded-2xl p-6 space-y-6">
                            <div>
                                <h3 className="font-bold text-sm mb-3">Target Quality (Bitrate)</h3>
                                <div className="grid grid-cols-3 gap-3">
                                    {bitrates.map((br) => (
                                        <button
                                            key={br}
                                            onClick={() => setOptions({ ...options, bitrate: br })}
                                            className={clsx(
                                                "py-2 px-3 rounded-lg text-sm font-medium transition-all border",
                                                options.bitrate === br
                                                    ? "bg-primary text-primary-foreground border-primary"
                                                    : "bg-card-bg border-card-border hover:border-primary/50"
                                            )}
                                        >
                                            {br}
                                        </button>
                                    ))}
                                </div>
                                <p className="text-xs text-text-muted mt-2">
                                    Higher is better quality, lower is smaller size. 128k is standard.
                                </p>
                            </div>

                            <div className="pt-4 border-t border-card-border">
                                <Button
                                    onClick={compress}
                                    isLoading={isProcessing}
                                    disabled={isProcessing}
                                    className="w-full h-12 text-lg"
                                >
                                    {isProcessing ? `Compressing... ${progress}%` : 'Compress Audio'}
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Result */}
                    <div className="bg-card border border-card-border rounded-2xl p-8 flex items-center justify-center bg-gray-50 dark:bg-[#151515]">
                        {!result ? (
                            <div className="text-center text-text-muted space-y-2">
                                <div className="text-4xl opacity-20">📦</div>
                                <p>Select bitrate and click Compress.</p>
                                <p className="text-xs max-w-xs mx-auto opacity-70">
                                    We use the MP3 format for efficient compression.
                                </p>
                            </div>
                        ) : (
                            <div className="text-center space-y-6 max-w-md animate-in fade-in zoom-in duration-300">
                                <div className="w-24 h-24 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto text-green-500 text-4xl mb-4">
                                    ✓
                                </div>
                                <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">Compressed!</h3>

                                <div className="flex justify-center gap-8 text-sm">
                                    <div>
                                        <p className="text-text-muted mb-1">Before</p>
                                        <p className="font-bold">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                    </div>
                                    <div className="text-3xl text-text-muted">→</div>
                                    <div>
                                        <p className="text-text-muted mb-1">After</p>
                                        <p className="font-bold text-green-600">{(result.size / 1024 / 1024).toFixed(2)} MB</p>
                                    </div>
                                </div>

                                <Button onClick={handleDownload} className="w-full h-12 text-lg bg-green-600 hover:bg-green-700">
                                    Download MP3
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
