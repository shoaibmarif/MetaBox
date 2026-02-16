"use client";
import React, { useState, useEffect, useRef } from 'react';
import { useVideoRotator } from '@/hooks/useVideoRotator';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import clsx from 'clsx';
import { RotateVideoOptions } from '@/lib/videoRotateUtils';

export function VideoRotator() {
    const {
        file,
        loadFile,
        result,
        isProcessing,
        progress,
        options,
        setOptions,
        rotate,
        clear,
        ffmpegLoaded
    } = useVideoRotator();

    const [videoSrc, setVideoSrc] = useState<string | null>(null);
    const videoRef = useRef<HTMLVideoElement>(null);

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
        saveAs(result, `rotated-${file?.name || 'video.mp4'}`);
    };

    const rotateClockwise = () => {
        const current = options.rotation;
        let next: RotateVideoOptions['rotation'] = 0;
        if (current === 0) next = 90;
        if (current === 90) next = 180;
        if (current === 180) next = 270;
        if (current === 270) next = 0;
        setOptions({ ...options, rotation: next });
    };

    const toggleFlipH = () => setOptions({ ...options, flipH: !options.flipH });
    const toggleFlipV = () => setOptions({ ...options, flipV: !options.flipV });

    // Calculate transforms for preview
    const getPreviewTransform = () => {
        const transforms = [];
        if (options.rotation) transforms.push(`rotate(${options.rotation}deg)`);
        if (options.flipH) transforms.push('scaleX(-1)');
        if (options.flipV) transforms.push('scaleY(-1)');
        return transforms.join(' ');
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
                            <div className="relative w-full h-[400px] bg-black rounded-lg overflow-hidden border border-gray-800 flex items-center justify-center">
                                {videoSrc && (
                                    <video
                                        ref={videoRef}
                                        src={videoSrc}
                                        controls={false} // Hide controls to avoid interference with transform?
                                        // Actually controls are fine but transforms on video element can be tricky for controls.
                                        // Let's keep controls off for preview or wrap in container?
                                        // Transforms on video element work visually.
                                        style={{
                                            transform: getPreviewTransform(),
                                            maxWidth: '100%',
                                            maxHeight: '100%',
                                            transition: 'transform 0.3s ease'
                                        }}
                                        className="object-contain"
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
                            <h3 className="font-bold text-sm">Transform Options</h3>

                            <div className="grid grid-cols-3 gap-3">
                                <Button variant="secondary" onClick={rotateClockwise} className="flex flex-col h-20 gap-2">
                                    <span className="text-2xl">↻</span>
                                    <span className="text-xs">Rotate 90°</span>
                                </Button>
                                <Button
                                    variant={options.flipH ? "primary" : "secondary"}
                                    onClick={toggleFlipH}
                                    className="flex flex-col h-20 gap-2"
                                >
                                    <span className="text-2xl">↔</span>
                                    <span className="text-xs">Flip H</span>
                                </Button>
                                <Button
                                    variant={options.flipV ? "primary" : "secondary"}
                                    onClick={toggleFlipV}
                                    className="flex flex-col h-20 gap-2"
                                >
                                    <span className="text-2xl">↕</span>
                                    <span className="text-xs">Flip V</span>
                                </Button>
                            </div>

                            <div className="p-4 bg-card-bg rounded-lg text-sm space-y-1">
                                <div className="flex justify-between">
                                    <span className="text-text-muted">Rotation:</span>
                                    <span className="font-medium">{options.rotation}°</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-text-muted">Flip Horizontal:</span>
                                    <span className={options.flipH ? "text-primary" : ""}>{options.flipH ? 'Yes' : 'No'}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-text-muted">Flip Vertical:</span>
                                    <span className={options.flipV ? "text-primary" : ""}>{options.flipV ? 'Yes' : 'No'}</span>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-card-border">
                                <Button
                                    onClick={rotate}
                                    isLoading={isProcessing}
                                    disabled={isProcessing}
                                    className="w-full h-12 text-lg"
                                >
                                    {isProcessing ? `Processing... ${progress}%` : 'Apply Transform'}
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Result */}
                    <div className="bg-card border border-card-border rounded-2xl p-8 flex items-center justify-center bg-gray-50 dark:bg-[#151515]">
                        {!result ? (
                            <div className="text-center text-text-muted space-y-2">
                                <div className="text-4xl opacity-20">🔄</div>
                                <p>Set rotation/flip and click Apply.</p>
                                <p className="text-xs max-w-xs mx-auto opacity-70">
                                    Video is re-encoded.
                                </p>
                            </div>
                        ) : (
                            <div className="text-center space-y-6 max-w-md animate-in fade-in zoom-in duration-300">
                                <div className="w-24 h-24 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto text-green-500 text-4xl mb-4">
                                    ✓
                                </div>
                                <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">Transformed!</h3>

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
