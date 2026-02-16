"use client";
import React, { useState, useRef } from 'react';
import { useVideoToAudio } from '@/hooks/useVideoToAudio';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import clsx from 'clsx';
import { AudioFormat } from '@/lib/videoToAudioUtils';

export function VideoToAudio() {
    const {
        file,
        loadFile,
        result,
        isProcessing,
        progress,
        options,
        setOptions,
        extract,
        clear,
        ffmpegLoaded
    } = useVideoToAudio();

    const [videoSrc, setVideoSrc] = useState<string | null>(null);

    React.useEffect(() => {
        if (file) {
            const url = URL.createObjectURL(file);
            setVideoSrc(url);
            return () => URL.revokeObjectURL(url);
        } else {
            setVideoSrc(null);
        }
    }, [file]);

    const handleDownload = () => {
        if (!result) return;
        saveAs(result, `${file?.name.split('.')[0] || 'audio'}.${options.format}`);
    };

    const formats: AudioFormat[] = ['mp3', 'aac', 'wav'];

    if (!ffmpegLoaded) {
        return (
            <div className="text-center p-12 text-text-muted">
                <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                Loading extractor...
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
                            <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden border border-gray-800 flex items-center justify-center">
                                {videoSrc && (
                                    <video
                                        src={videoSrc}
                                        controls // Allow playback to verify audio content
                                        className="w-full h-full"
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
                            <div>
                                <h3 className="font-bold text-sm mb-3">Output Format</h3>
                                <div className="grid grid-cols-3 gap-3">
                                    {formats.map((fmt) => (
                                        <button
                                            key={fmt}
                                            onClick={() => setOptions({ format: fmt })}
                                            className={clsx(
                                                "py-2 px-3 rounded-lg text-sm font-medium uppercase transition-all border",
                                                options.format === fmt
                                                    ? "bg-primary text-primary-foreground border-primary"
                                                    : "bg-card-bg border-card-border hover:border-primary/50"
                                            )}
                                        >
                                            {fmt}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-4 border-t border-card-border">
                                <Button
                                    onClick={extract}
                                    isLoading={isProcessing}
                                    disabled={isProcessing}
                                    className="w-full h-12 text-lg"
                                >
                                    {isProcessing ? `Extracting... ${progress}%` : 'Extract Audio'}
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Result */}
                    <div className="bg-card border border-card-border rounded-2xl p-8 flex items-center justify-center bg-gray-50 dark:bg-[#151515]">
                        {!result ? (
                            <div className="text-center text-text-muted space-y-2">
                                <div className="text-4xl opacity-20">🎼</div>
                                <p>Select format and click Extract.</p>
                                <p className="text-xs max-w-xs mx-auto opacity-70">
                                    We will strip the video and save the audio track.
                                </p>
                            </div>
                        ) : (
                            <div className="text-center space-y-6 max-w-md animate-in fade-in zoom-in duration-300">
                                <div className="w-24 h-24 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto text-green-500 text-4xl mb-4">
                                    ✓
                                </div>
                                <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">Extracted!</h3>

                                <Button onClick={handleDownload} className="w-full h-12 text-lg bg-green-600 hover:bg-green-700">
                                    Download {options.format.toUpperCase()}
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
