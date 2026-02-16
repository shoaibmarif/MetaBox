"use client";
import React from 'react';
import { useVideoCompressor } from '@/hooks/useVideoCompressor';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import clsx from 'clsx';

export function VideoCompressor() {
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
    } = useVideoCompressor();

    const handleDownload = () => {
        if (!result) return;
        saveAs(result, `compressed-${file?.name || 'video.mp4'}`);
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
                        accept={{ 'video/*': ['.mp4', '.mov', '.avi', '.webm'] }}
                    />
                    <p className="text-xs text-center text-text-muted mt-2">Max file size: 500MB</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Controls */}
                    <div className="space-y-6">
                        <div className="bg-card border border-card-border rounded-2xl p-6 flex flex-col items-center gap-4">
                            <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/20 rounded-xl flex items-center justify-center text-purple-500 text-2xl">
                                🎬
                            </div>
                            <div className="text-center">
                                <p className="font-medium">{file.name}</p>
                                <p className="text-sm text-text-muted">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                            </div>
                            <Button variant="secondary" onClick={clear} className="text-xs px-2 py-1 h-8">Change Video</Button>
                        </div>

                        <div className="bg-card border border-card-border rounded-2xl p-6 space-y-6">
                            <div>
                                <h3 className="font-bold text-sm mb-3">Compression Level (CRF)</h3>
                                <div className="grid grid-cols-3 gap-2">
                                    {(['low', 'medium', 'high'] as const).map((q) => (
                                        <button
                                            key={q}
                                            onClick={() => setOptions({ ...options, quality: q })}
                                            className={clsx(
                                                "py-2 px-3 rounded text-sm capitalize transition-all border",
                                                options.quality === q
                                                    ? "bg-primary text-primary-foreground border-primary"
                                                    : "bg-card-bg border-card-border hover:border-primary/50"
                                            )}
                                        >
                                            {q}
                                        </button>
                                    ))}
                                </div>
                                <p className="text-xs text-text-muted mt-2">
                                    High = Larger file, better quality. Low = Smaller file, lower quality.
                                </p>
                            </div>

                            <div>
                                <h3 className="font-bold text-sm mb-3">Resolution</h3>
                                <select
                                    className="w-full bg-card-bg border border-card-border rounded px-3 py-2 text-sm"
                                    value={options.resolution || 'original'}
                                    onChange={(e) => setOptions({ ...options, resolution: e.target.value as any })}
                                >
                                    <option value="original">Original</option>
                                    <option value="720p">720p (HD)</option>
                                    <option value="480p">480p (SD)</option>
                                </select>
                            </div>

                            <div className="pt-4 border-t border-card-border">
                                <Button
                                    onClick={compress}
                                    isLoading={isProcessing}
                                    disabled={isProcessing}
                                    className="w-full h-12 text-lg"
                                >
                                    {isProcessing ? `Compressing... ${progress}%` : 'Compress Video'}
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Result */}
                    <div className="bg-card border border-card-border rounded-2xl p-8 flex items-center justify-center bg-gray-50 dark:bg-[#151515]">
                        {!result ? (
                            <div className="text-center text-text-muted space-y-2">
                                <div className="text-4xl opacity-20">📉</div>
                                <p>Adjust settings and click Compress.</p>
                                <p className="text-xs max-w-xs mx-auto opacity-70">
                                    Processing happens locally. Large files may take a while.
                                </p>
                            </div>
                        ) : (
                            <div className="text-center space-y-6 max-w-md animate-in fade-in zoom-in duration-300">
                                <div className="w-24 h-24 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto text-green-500 text-4xl mb-4">
                                    ✓
                                </div>
                                <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">Ready!</h3>

                                <div className="flex justify-center gap-8 text-sm">
                                    <div>
                                        <p className="text-text-muted mb-1">Original</p>
                                        <p className="font-bold">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                    </div>
                                    <div className="text-3xl text-text-muted">→</div>
                                    <div>
                                        <p className="text-text-muted mb-1">New</p>
                                        <p className="font-bold text-green-600">{(result.size / 1024 / 1024).toFixed(2)} MB</p>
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
