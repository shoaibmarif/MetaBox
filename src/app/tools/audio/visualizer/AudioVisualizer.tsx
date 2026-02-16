"use client";
import React, { useState, useEffect } from 'react';
import { useAudioVisualizer } from '@/hooks/useAudioVisualizer';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import clsx from 'clsx';
import { VisualizerOptions } from '@/lib/audioVisualizerUtils';

export function AudioVisualizer() {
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
    } = useAudioVisualizer();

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
        saveAs(result, `visualizer-${file?.name || 'audio'}.mp4`);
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

                            <h3 className="font-bold text-sm">Visualizer Style</h3>

                            {/* Mode Selection */}
                            <div className="space-y-3">
                                <label className="text-xs font-medium text-text-muted uppercase">Waveform Mode</label>
                                <div className="grid grid-cols-2 gap-2">
                                    {['line', 'point', 'p2p', 'cline'].map((mode) => (
                                        <button
                                            key={mode}
                                            onClick={() => setOptions({ ...options, mode: mode as any })}
                                            className={clsx(
                                                "py-2 px-3 rounded-lg text-sm font-medium transition-all border capitalize",
                                                options.mode === mode
                                                    ? "bg-primary text-primary-foreground border-primary"
                                                    : "bg-card-bg border-card-border hover:border-primary/50"
                                            )}
                                        >
                                            {mode}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Color Selection */}
                            <div className="space-y-3">
                                <label className="text-xs font-medium text-text-muted uppercase">Wave Color</label>
                                <div className="flex flex-wrap gap-2">
                                    {['white', 'red', 'green', 'blue', 'cyan', 'yellow', 'magenta'].map((color) => (
                                        <button
                                            key={color}
                                            onClick={() => setOptions({ ...options, color })}
                                            className={clsx(
                                                "w-8 h-8 rounded-full border-2 transition-transform hover:scale-110",
                                                options.color === color ? "border-primary scale-110 shadow-lg" : "border-transparent"
                                            )}
                                            style={{ backgroundColor: color }}
                                            title={color}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Resolution */}
                            <div className="space-y-2">
                                <label className="text-xs font-medium text-text-muted uppercase">Resolution</label>
                                <select
                                    value={`${options.width}x${options.height}`}
                                    onChange={(e) => {
                                        const [w, h] = e.target.value.split('x').map(Number);
                                        setOptions({ ...options, width: w, height: h });
                                    }}
                                    className="w-full bg-card-bg border border-card-border rounded px-2 py-2 text-sm"
                                >
                                    <option value="1280x720">HD (1280x720)</option>
                                    <option value="1920x1080">Full HD (1920x1080)</option>
                                    <option value="1080x1080">Square (1080x1080)</option>
                                    <option value="1080x1920">Vertical (1080x1920)</option>
                                </select>
                            </div>

                            <div className="pt-4 border-t border-card-border">
                                <Button
                                    onClick={process}
                                    isLoading={isProcessing}
                                    disabled={isProcessing}
                                    className="w-full h-12 text-lg"
                                >
                                    {isProcessing ? `Processing... ${progress}%` : 'Generate Video'}
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Result */}
                    <div className="bg-card border border-card-border rounded-2xl p-8 flex items-center justify-center bg-gray-50 dark:bg-[#151515]">
                        {!result ? (
                            <div className="text-center text-text-muted space-y-2">
                                <div className="text-4xl opacity-20">🎞️</div>
                                <p>Select style and Generate.</p>
                            </div>
                        ) : (
                            <div className="text-center space-y-6 max-w-md animate-in fade-in zoom-in duration-300 w-full">
                                <div className="w-24 h-24 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto text-green-500 text-4xl mb-4">
                                    ✓
                                </div>
                                <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">Video Created!</h3>

                                <video controls src={URL.createObjectURL(result)} className="w-full aspect-video bg-black rounded-lg mb-4" />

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
