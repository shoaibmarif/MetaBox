"use client";
import React, { useState, useEffect, useRef } from 'react';
import { useAudioEffects } from '@/hooks/useAudioEffects';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import clsx from 'clsx';

export function AudioEffects() {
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
    } = useAudioEffects();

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
            setDuration(audioRef.current.duration);
        }
    };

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
                                        ref={audioRef}
                                        src={audioSrc}
                                        controls
                                        className="w-full"
                                        onLoadedMetadata={handleLoadedMetadata}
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

                            <h3 className="font-bold text-sm">Effect Settings</h3>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-medium text-text-muted uppercase">Fade In (sec)</label>
                                    <input
                                        type="number"
                                        min="0"
                                        max={duration}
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
                                        max={duration}
                                        step="0.5"
                                        value={options.fadeOut}
                                        onChange={(e) => setOptions({ ...options, fadeOut: parseFloat(e.target.value) })}
                                        className="w-full bg-card-bg border border-card-border rounded px-2 py-2 text-sm"
                                    />
                                </div>
                            </div>

                            {/* Echo Toggle */}
                            <div className="space-y-3">
                                <button
                                    onClick={() => setOptions({ ...options, echo: !options.echo })}
                                    className={clsx(
                                        "w-full py-3 px-4 rounded-xl border text-left transition-all flex items-center justify-between",
                                        options.echo
                                            ? "bg-primary/10 border-primary text-primary"
                                            : "bg-card-bg border-card-border hover:border-primary/50"
                                    )}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="text-xl">📢</div>
                                        <div>
                                            <div className="font-medium">Echo Effect</div>
                                            <div className="text-xs opacity-70">Add spacious reverb</div>
                                        </div>
                                    </div>
                                    <div className={clsx("w-5 h-5 rounded-full border flex items-center justify-center", options.echo ? "bg-primary border-primary text-white" : "border-gray-400")}>
                                        {options.echo && "✓"}
                                    </div>
                                </button>
                            </div>

                            <div className="pt-4 border-t border-card-border">
                                <Button
                                    onClick={process}
                                    isLoading={isProcessing}
                                    disabled={isProcessing}
                                    className="w-full h-12 text-lg"
                                >
                                    {isProcessing ? `Processing... ${progress}%` : 'Apply Effects'}
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Result */}
                    <div className="bg-card border border-card-border rounded-2xl p-8 flex items-center justify-center bg-gray-50 dark:bg-[#151515]">
                        {!result ? (
                            <div className="text-center text-text-muted space-y-2">
                                <div className="text-4xl opacity-20">✨</div>
                                <p>Adjust settings and click Apply.</p>
                            </div>
                        ) : (
                            <div className="text-center space-y-6 max-w-md animate-in fade-in zoom-in duration-300">
                                <div className="w-24 h-24 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto text-green-500 text-4xl mb-4">
                                    ✓
                                </div>
                                <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">Effects Applied!</h3>

                                <audio controls src={URL.createObjectURL(result)} className="w-full mb-4" />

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
