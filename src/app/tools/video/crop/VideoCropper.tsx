"use client";
import React, { useState, useCallback, useRef } from 'react';
import Cropper from 'react-easy-crop';
import { useVideoCropper } from '@/hooks/useVideoCropper';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import clsx from 'clsx';
import { Area } from 'react-easy-crop';

export function VideoCropper() {
    const {
        file,
        loadFile,
        result,
        isProcessing,
        progress,
        setCrop, // We will update this right before processing or on crop complete
        processCrop,
        clear,
        ffmpegLoaded
    } = useVideoCropper();

    const [videoSrc, setVideoSrc] = useState<string | null>(null);
    const [crop, onCropChange] = useState({ x: 0, y: 0 });
    const [zoom, onZoomChange] = useState(1);

    // We need to track the pixel crop to pass to the hook
    const [pixels, setPixels] = useState<Area | null>(null);

    React.useEffect(() => {
        if (file) {
            const url = URL.createObjectURL(file);
            setVideoSrc(url);
            return () => URL.revokeObjectURL(url);
        } else {
            setVideoSrc(null);
        }
    }, [file]);

    const onCropComplete = useCallback((croppedArea: Area, croppedAreaPixels: Area) => {
        setPixels(croppedAreaPixels);
        setCrop({
            x: croppedAreaPixels.x,
            y: croppedAreaPixels.y,
            width: croppedAreaPixels.width,
            height: croppedAreaPixels.height
        });
    }, [setCrop]);

    const handleDownload = () => {
        if (!result) return;
        saveAs(result, `cropped-${file?.name || 'video.mp4'}`);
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

                    {/* Cropper UI */}
                    <div className="space-y-6">
                        <div className="bg-card border border-card-border rounded-2xl p-6 flex flex-col items-center gap-4">
                            <div className="relative w-full h-[400px] bg-black rounded-lg overflow-hidden border border-gray-800">
                                {videoSrc && (
                                    <Cropper
                                        video={videoSrc}
                                        crop={crop}
                                        zoom={zoom}
                                        aspect={undefined} // Free crop by default
                                        onCropChange={onCropChange}
                                        onZoomChange={onZoomChange}
                                        onCropComplete={onCropComplete}
                                    />
                                )}
                            </div>

                            <div className="w-full space-y-4">
                                <div>
                                    <label className="text-xs font-medium text-text-muted">Zoom</label>
                                    <input
                                        type="range"
                                        value={zoom}
                                        min={1}
                                        max={3}
                                        step={0.1}
                                        aria-labelledby="Zoom"
                                        onChange={(e) => onZoomChange(Number(e.target.value))}
                                        className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                                    />
                                </div>

                                <div className="text-center flex justify-between items-center">
                                    <div className="text-left">
                                        <p className="font-medium truncate max-w-[200px]">{file.name}</p>
                                        <p className="text-xs text-text-muted">
                                            {pixels ? `${pixels.width} x ${pixels.height}` : 'Calculating...'}
                                        </p>
                                    </div>
                                    <Button variant="secondary" onClick={clear} className="text-xs px-2 py-1 h-8">Change Video</Button>
                                </div>
                            </div>
                        </div>

                        <div className="bg-card border border-card-border rounded-2xl p-6 space-y-4">
                            <div className="pt-2">
                                <Button
                                    onClick={processCrop}
                                    isLoading={isProcessing}
                                    disabled={isProcessing}
                                    className="w-full h-12 text-lg"
                                >
                                    {isProcessing ? `Cropping... ${progress}%` : 'Crop Video'}
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Result */}
                    <div className="bg-card border border-card-border rounded-2xl p-8 flex items-center justify-center bg-gray-50 dark:bg-[#151515]">
                        {!result ? (
                            <div className="text-center text-text-muted space-y-2">
                                <div className="text-4xl opacity-20">✂️</div>
                                <p>Adjust the crop area and click Crop.</p>
                                <p className="text-xs max-w-xs mx-auto opacity-70">
                                    Video is re-encoded to apply the crop.
                                </p>
                            </div>
                        ) : (
                            <div className="text-center space-y-6 max-w-md animate-in fade-in zoom-in duration-300">
                                <div className="w-24 h-24 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto text-green-500 text-4xl mb-4">
                                    ✓
                                </div>
                                <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">Cropped!</h3>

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
