"use client";
import React, { useState, useEffect } from 'react';
import { useImageWatermark } from '@/hooks/useImageWatermark';
import { WatermarkOptions } from '@/lib/watermarkUtils';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { Slider } from '@/components/Slider';
import clsx from 'clsx';
import { FileCard } from '@/components/FileCard';

const POSITIONS = [
    { label: 'Top Left', value: 'top-left' },
    { label: 'Top Right', value: 'top-right' },
    { label: 'Center', value: 'center' },
    { label: 'Bottom Left', value: 'bottom-left' },
    { label: 'Bottom Right', value: 'bottom-right' }
];

export function ImageWatermark() {
    const {
        files,
        addFiles,
        removeFile,
        selectedFileId,
        selectFile,
        applyWatermark,
        isProcessing,
        clearAll
    } = useImageWatermark();

    const [wmType, setWmType] = useState<'text' | 'image'>('text');

    // Text Config
    const [text, setText] = useState('My Watermark');
    const [fontSize, setFontSize] = useState(48);
    const [color, setColor] = useState('#ffffff');
    const [opacity, setOpacity] = useState(0.8);

    // Image Config
    const [wmImage, setWmImage] = useState<File | null>(null);
    const [wmImagePreview, setWmImagePreview] = useState<string | null>(null);
    const [wmSize, setWmSize] = useState(0.3); // 30% width by default

    // Common Config
    const [position, setPosition] = useState<WatermarkOptions['position']>('center');

    const selectedFile = files.find(f => f.id === selectedFileId);

    const handleApply = () => {
        if (!selectedFile) return;

        const options: WatermarkOptions = {
            type: wmType,
            opacity: opacity,
            position: position,
            // Text specific
            text: wmType === 'text' ? text : undefined,
            font: 'Arial',
            size: wmType === 'text' ? fontSize : wmSize, // watermarkUtils logic handles size diff
            color: color,
            // Image specific
            image: wmType === 'image' && wmImage ? wmImage : undefined
        };

        applyWatermark(selectedFile.id, options);
    };

    // Effect to trigger download 
    useEffect(() => {
        if (selectedFile?.status === 'completed' && selectedFile.result) {
            const url = URL.createObjectURL(selectedFile.result);
            const a = document.createElement('a');
            a.href = url;
            a.download = `watermarked-${selectedFile.file.name}`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }
    }, [selectedFile?.status, selectedFile?.result]);

    const handleWmImageUpload = (files: File[]) => {
        if (files.length > 0) {
            setWmImage(files[0]);
            setWmImagePreview(URL.createObjectURL(files[0]));
        }
    };

    return (
        <div className="space-y-8">
            {/* Upload Area */}
            {files.length === 0 ? (
                <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
                    <DropZone onFilesAdded={addFiles} disabled={isProcessing} accept={{ 'image/*': [] }} />
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[700px]">

                    {/* File List */}
                    <div className="lg:col-span-1 flex flex-col gap-4 bg-card border border-card-border rounded-2xl p-4 overflow-y-auto">
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="font-bold text-lg">Files</h3>
                            <Button variant="secondary" onClick={clearAll}>Clear All</Button>
                        </div>
                        {files.map(file => (
                            <div
                                key={file.id}
                                onClick={() => selectFile(file.id)}
                                className={clsx(
                                    "p-3 rounded-xl border cursor-pointer transition-all flex items-center gap-3",
                                    selectedFileId === file.id
                                        ? "border-primary bg-primary/5"
                                        : "border-card-border hover:border-primary/50"
                                )}
                            >
                                <img src={file.thumbnail} alt="" className="w-12 h-12 object-cover rounded-lg bg-card-bg" />
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm font-medium truncate">{file.file.name}</p>
                                    <p className="text-xs text-text-muted">{(file.file.size / 1024).toFixed(1)} KB</p>
                                </div>
                            </div>
                        ))}
                        <div className="mt-4">
                            <DropZone onFilesAdded={addFiles} className="h-32" />
                        </div>
                    </div>

                    {/* Editor Area */}
                    <div className="lg:col-span-2 flex flex-col bg-card border border-card-border rounded-2xl overflow-hidden">
                        {selectedFile ? (
                            <>
                                <div className="relative flex-1 bg-[#1a1a1a] min-h-[300px] flex items-center justify-center overflow-hidden p-8">
                                    <div className="relative inline-block max-w-full max-h-full">
                                        <img
                                            src={selectedFile.thumbnail}
                                            alt="Preview"
                                            className="max-w-full max-h-full object-contain shadow-2xl"
                                        />

                                        {/* Overlay Preview */}
                                        <div
                                            className="absolute pointer-events-none flex items-center justify-center p-4"
                                            style={{
                                                top: (position as string).includes('top') ? 0 : position === 'center' ? 0 : undefined,
                                                bottom: (position as string).includes('bottom') ? 0 : position === 'center' ? 0 : undefined,
                                                left: (position as string).includes('left') ? 0 : position === 'center' ? 0 : undefined,
                                                right: (position as string).includes('right') ? 0 : position === 'center' ? 0 : undefined,
                                                margin: 'auto', // Center centering hack
                                                width: position === 'center' ? '100%' : 'auto',
                                                height: position === 'center' ? '100%' : 'auto',
                                            }}
                                        >
                                            {wmType === 'text' ? (
                                                <span style={{
                                                    fontSize: `${fontSize / 2}px`, // Scaled down for preview approximation? Or exact?
                                                    // Ideally we need to scale fontSize relative to image view size vs real size. 
                                                    // This is tricky. For now, let's just show it.
                                                    // Better: Use `transform: scale()` on parent?
                                                    // Simplest: Just Apply styling.
                                                    color: color,
                                                    opacity: opacity,
                                                    fontWeight: 'bold',
                                                    textShadow: '0 2px 4px rgba(0,0,0,0.5)'
                                                }}>
                                                    {text}
                                                </span>
                                            ) : wmImagePreview ? (
                                                <img
                                                    src={wmImagePreview}
                                                    alt="WM"
                                                    style={{
                                                        width: `${wmSize * 100}%`, // Rough approximation if using % size
                                                        opacity: opacity
                                                    }}
                                                />
                                            ) : null}
                                        </div>
                                    </div>
                                </div>

                                {/* Controls */}
                                <div className="p-4 bg-background border-t border-card-border flex flex-col gap-6 h-[350px] overflow-y-auto">

                                    {/* Tabs */}
                                    <div className="flex gap-4 border-b border-card-border pb-2">
                                        <button
                                            onClick={() => setWmType('text')}
                                            className={clsx("pb-2 px-1 text-sm font-medium transition-colors border-b-2", wmType === 'text' ? "border-primary text-foreground" : "border-transparent text-text-muted hover:text-foreground")}
                                        >
                                            Text Watermark
                                        </button>
                                        <button
                                            onClick={() => setWmType('image')}
                                            className={clsx("pb-2 px-1 text-sm font-medium transition-colors border-b-2", wmType === 'image' ? "border-primary text-foreground" : "border-transparent text-text-muted hover:text-foreground")}
                                        >
                                            Image Watermark
                                        </button>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-4">
                                            {wmType === 'text' ? (
                                                <>
                                                    <div className="space-y-2">
                                                        <label className="text-xs font-bold text-text-muted uppercase">Text</label>
                                                        <input
                                                            type="text"
                                                            value={text}
                                                            onChange={(e) => setText(e.target.value)}
                                                            className="w-full bg-card border border-card-border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                                                        />
                                                    </div>
                                                    <div className="flex gap-4">
                                                        <div className="space-y-2 flex-1">
                                                            <label className="text-xs font-bold text-text-muted uppercase">Color</label>
                                                            <input
                                                                type="color"
                                                                value={color}
                                                                onChange={(e) => setColor(e.target.value)}
                                                                className="h-9 w-full rounded bg-transparent cursor-pointer"
                                                            />
                                                        </div>
                                                        <div className="flex-1">
                                                            <Slider label="Size (px)" value={fontSize} min={12} max={200} onChange={setFontSize} />
                                                        </div>
                                                    </div>
                                                </>
                                            ) : (
                                                <div className="space-y-4">
                                                    <div className="space-y-2">
                                                        <label className="text-xs font-bold text-text-muted uppercase">Upload Logo</label>
                                                        <div className="h-20 border-2 border-dashed border-card-border rounded-lg hover:border-primary/50 transition-colors">
                                                            <DropZone
                                                                onFilesAdded={handleWmImageUpload}
                                                                accept={{ 'image/png': [], 'image/jpeg': [] }}
                                                                className="h-full min-h-0 py-2"
                                                            />
                                                        </div>
                                                    </div>
                                                    <Slider label="Scale" value={wmSize} min={0.05} max={1} step={0.05} onChange={setWmSize} formatValue={(v) => `${Math.round(v * 100)}%`} />
                                                </div>
                                            )}

                                            <Slider label="Opacity" value={opacity} min={0} max={1} step={0.1} onChange={setOpacity} formatValue={(v) => `${Math.round(v * 100)}%`} />
                                        </div>

                                        <div className="space-y-4">
                                            <label className="text-xs font-bold text-text-muted uppercase block">Position</label>
                                            <div className="grid grid-cols-3 gap-2 max-w-[200px]">
                                                {['top-left', 'center', 'top-right', 'center', 'center', 'center', 'bottom-left', 'center', 'bottom-right'].map((pos, i) => (
                                                    /* Simplistic grid. Let's make it real 3x3 */
                                                    i === 4 ? (
                                                        <button
                                                            key={i}
                                                            onClick={() => setPosition('center')}
                                                            className={clsx("aspect-square rounded border transition-all", position === 'center' ? "bg-primary border-primary" : "bg-card border-card-border hover:border-primary")}
                                                        />
                                                    ) : (
                                                        (i === 1 || i === 3 || i === 5 || i === 7) ? <div key={i} /> : // skip non-corners for now except center? No let's support corners + center
                                                            <button
                                                                key={i}
                                                                onClick={() => setPosition(pos as any)}
                                                                className={clsx("aspect-square rounded border transition-all", position === pos ? "bg-primary border-primary" : "bg-card border-card-border hover:border-primary")}
                                                            />
                                                    )
                                                ))}
                                            </div>
                                            <p className="text-xs text-text-muted">
                                                Select a corner or center position.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex justify-end pt-2">
                                        <Button onClick={handleApply} isLoading={isProcessing} className="w-full md:w-auto">
                                            Apply Watermark
                                        </Button>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center justify-center h-full text-text-muted">
                                Select an image to add watermark
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
