"use client";
import React, { useState, useRef, useEffect } from 'react';
import { useColorTools } from '@/hooks/useColorTools';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import clsx from 'clsx';

export function ImageColorTools() {
    const {
        file,
        imageSrc,
        loadFile,
        palette,
        pickedColor,
        setPickedColor,
        isProcessing,
        clear
    } = useColorTools();

    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [hoverColor, setHoverColor] = useState<string | null>(null);
    const [cursorPos, setCursorPos] = useState<{ x: number, y: number } | null>(null);

    // Load image onto canvas
    useEffect(() => {
        if (!imageSrc || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return;

        const img = new Image();
        img.onload = () => {
            // Resize canvas to fit container but maintain aspect ratio
            // Or just fit image natural size?
            // If image is huge, picking might be slow if we draw huge canvas.
            // Let's limit display size via CSS, but canvas resolution should match visualization?
            // Let's keep intrinsic size for accuracy, but scale down visually.

            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);
        };
        img.src = imageSrc;
    }, [imageSrc]);

    const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;

        const x = (e.clientX - rect.left) * scaleX;
        const y = (e.clientY - rect.top) * scaleY;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const p = ctx.getImageData(Math.floor(x), Math.floor(y), 1, 1).data;
        const hex = "#" + ((1 << 24) + (p[0] << 16) + (p[1] << 8) + p[2]).toString(16).slice(1);

        setHoverColor(hex);
        setCursorPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    const handleCanvasClick = () => {
        if (hoverColor) {
            setPickedColor(hoverColor);
        }
    };

    const handleMouseLeave = () => {
        setHoverColor(null);
        setCursorPos(null);
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        // Show toast?
    };

    return (
        <div className="space-y-8">
            {!file ? (
                <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
                    <DropZone onFilesAdded={(files) => files.length > 0 && loadFile(files[0])} accept={{ 'image/*': [] }} />
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Main Canvas Area */}
                    <div className="lg:col-span-2 bg-card border border-card-border rounded-2xl p-4 overflow-hidden flex flex-col items-center">
                        <div className="relative max-w-full overflow-auto" style={{ maxHeight: '600px' }}>
                            <canvas
                                ref={canvasRef}
                                onMouseMove={handleCanvasMouseMove}
                                onClick={handleCanvasClick}
                                onMouseLeave={handleMouseLeave}
                                className="cursor-crosshair max-w-full h-auto shadow-lg"
                            />
                            {/* Magnifier / Cursor Indicator (Optional) */}
                            {cursorPos && hoverColor && (
                                <div
                                    className="fixed pointer-events-none z-50 rounded-full border-2 border-white shadow-lg flex items-center justify-center overflow-hidden"
                                    style={{
                                        width: '80px',
                                        height: '80px',
                                        left: cursorPos.x + 20, // offset
                                        top: cursorPos.y + 20,
                                        // Wait, cursorPos is relative to Canvas Client Rect. 
                                        // But 'fixed' is viewport. This is tricky.
                                        // Let's use simpler absolute positioning relative to parent if parent is relative?
                                        // Or just don't show magnifier for now, just the color patch nearby?
                                        display: 'none' // disabled for simplicity
                                    }}
                                >
                                    <div style={{ backgroundColor: hoverColor, width: '100%', height: '100%' }} />
                                </div>
                            )}
                        </div>
                        <div className="mt-4 flex gap-4 w-full items-center justify-between">
                            <p className="text-sm text-text-muted">Click image to pick a color.</p>
                            <Button variant="secondary" onClick={clear} className="px-3 py-1 text-sm">Pick New Image</Button>
                        </div>
                    </div>

                    {/* Info Panel */}
                    <div className="lg:col-span-1 space-y-6">

                        {/* Current Selection */}
                        <div className="bg-card border border-card-border rounded-2xl p-6">
                            <h3 className="font-bold text-lg mb-4">Selected Color</h3>
                            <div className="flex items-center gap-4">
                                <div
                                    className="w-20 h-20 rounded-xl shadow-inner border border-card-border transition-colors"
                                    style={{ backgroundColor: pickedColor || hoverColor || '#ffffff' }}
                                />
                                <div className="space-y-2 flex-1">
                                    <div className="flex justify-between items-center group cursor-pointer" onClick={() => copyToClipboard(pickedColor || hoverColor || '#ffffff')}>
                                        <span className="font-mono text-lg font-medium">{pickedColor || hoverColor || '---'}</span>
                                        <span className="text-xs text-text-muted opacity-0 group-hover:opacity-100 transition-opacity">Copy</span>
                                    </div>
                                    <p className="text-xs text-text-muted">
                                        {pickedColor ? "Click to copy" : hoverColor ? "Hovering..." : "Click image"}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Palette */}
                        <div className="bg-card border border-card-border rounded-2xl p-6">
                            <h3 className="font-bold text-lg mb-4">Dominant Palette</h3>
                            {isProcessing ? (
                                <div className="space-y-2 animate-pulse">
                                    <div className="h-10 bg-card-border rounded"></div>
                                    <div className="h-10 bg-card-border rounded"></div>
                                </div>
                            ) : palette ? (
                                <div className="grid grid-cols-2 gap-3">
                                    {palette.palette.map((color, i) => (
                                        <button
                                            key={i}
                                            onClick={() => { setPickedColor(color); copyToClipboard(color); }}
                                            className="flex items-center gap-3 p-2 rounded-lg hover:bg-card-bg border border-transparent hover:border-card-border transition-all text-left"
                                        >
                                            <div className="w-8 h-8 rounded-full shadow-sm border border-black/10" style={{ backgroundColor: color }} />
                                            <span className="font-mono text-sm">{color}</span>
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-text-muted text-sm">No palette extracted.</p>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
