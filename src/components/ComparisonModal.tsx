import React, { useState, useRef, useEffect, MouseEvent } from 'react';
import clsx from 'clsx';
import { Button } from './Button';

interface ComparisonModalProps {
    originalUrl: string;
    compressedUrl: string;
    originalSize: number;
    compressedSize: number;
    fileName: string;
    isOpen: boolean;
    onClose: () => void;
    formatSize: (bytes: number) => string;
}

export function ComparisonModal({
    originalUrl,
    compressedUrl,
    originalSize,
    compressedSize,
    fileName,
    isOpen,
    onClose,
    formatSize
}: ComparisonModalProps) {
    const [sliderPosition, setSliderPosition] = useState(50);
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Close on Escape
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [isOpen, onClose]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!isDragging || !containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
        const percent = (x / rect.width) * 100;
        setSliderPosition(percent);
    };

    const handleMouseDown = () => setIsDragging(true);
    const handleMouseUp = () => setIsDragging(false);

    if (!isOpen) return null;

    const reduction = Math.round(((originalSize - compressedSize) / originalSize) * 100);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-background w-full max-w-6xl rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[90vh]">

                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-border bg-card">
                    <div>
                        <h2 className="text-xl font-bold">Quality Comparison</h2>
                        <p className="text-sm text-text-muted">Drag the slider to compare</p>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="text-right">
                            <div className="text-sm font-bold text-success flex items-center gap-2">
                                <span className="bg-success/10 px-2 py-0.5 rounded-full text-xs">SAVED {reduction}%</span>
                                <span>{formatSize(originalSize - compressedSize)}</span>
                            </div>
                        </div>
                        <Button variant="ghost" onClick={onClose} className="rounded-full h-10 w-10 p-0 hover:bg-danger/10 hover:text-danger">
                            ✕
                        </Button>
                    </div>
                </div>

                {/* Main Comparison Area */}
                <div
                    className="relative flex-1 bg-[url('/grid.svg')] bg-center overflow-hidden cursor-ew-resize select-none"
                    ref={containerRef}
                    onMouseMove={handleMouseMove}
                    onMouseDown={handleMouseDown}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseUp}
                >
                    {/* Container for images to ensure they overlap perfectly */}
                    <div className="absolute inset-4 sm:inset-8">
                        {/* Compressed Image (Background layer) */}
                        <img
                            src={compressedUrl}
                            alt="Compressed"
                            className="w-full h-full object-contain pointer-events-none select-none"
                        />

                        {/* Original Image (Foreground layer - clipped) */}
                        <div
                            className="absolute inset-0 overflow-hidden"
                            style={{ width: `${sliderPosition}%`, borderRight: '2px solid white' }}
                        >
                            <img
                                src={originalUrl}
                                alt="Original"
                                className="w-full h-full object-contain pointer-events-none select-none max-w-none"
                                style={{ width: containerRef.current ? `${containerRef.current.clientWidth - 64}px` : '100%' }} // -64 for padding
                            />
                        </div>

                        {/* Slider Handle Button */}
                        <div
                            className="absolute top-0 bottom-0 w-8 -ml-4 flex items-center justify-center pointer-events-none z-10"
                            style={{ left: `${sliderPosition}%` }}
                        >
                            <div className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center text-primary transform scale-110">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M14 8l-4 4 4 4" /><path d="M10 8l4 4-4 4" /></svg>
                            </div>
                        </div>

                        {/* Labels */}
                        <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md pointer-events-none z-20">
                            ORIGINAL
                        </div>
                        <div className="absolute top-4 right-4 bg-success/80 text-white px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md pointer-events-none z-20">
                            COMPRESSED
                        </div>
                    </div>
                </div>

                {/* Footer Info */}
                <div className="p-6 border-t border-border bg-card flex justify-between items-center">
                    <div className="flex gap-8 text-sm">
                        <div>
                            <p className="text-text-muted text-xs uppercase font-bold mb-1">Original Size</p>
                            <p className="font-mono text-lg">{formatSize(originalSize)}</p>
                        </div>
                        <div>
                            <p className="text-text-muted text-xs uppercase font-bold mb-1">Compressed Size</p>
                            <p className="font-mono text-lg text-success">{formatSize(compressedSize)}</p>
                        </div>
                    </div>

                    <Button
                        onClick={() => {
                            const link = document.createElement('a');
                            link.href = compressedUrl;
                            link.download = `min-${fileName}`;
                            link.click();
                        }}
                        className="bg-primary hover:bg-primary/90 text-white font-bold rounded-xl px-8 shadow-lg shadow-primary/20"
                    >
                        Download Result
                    </Button>
                </div>
            </div>
        </div>
    );
}
