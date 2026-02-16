"use client";
import React, { useState, useEffect } from 'react';
import { useImageBorder } from '@/hooks/useImageBorder';
import { BorderOptions } from '@/lib/borderUtils';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { Slider } from '@/components/Slider';
import clsx from 'clsx';

export function ImageBorder() {
    const {
        files,
        addFiles,
        removeFile,
        selectedFileId,
        selectFile,
        applyBorder,
        applyToAll,
        isProcessing,
        clearAll
    } = useImageBorder();

    const [options, setOptions] = useState<BorderOptions>({
        type: 'basic',
        color: '#ffffff',
        width: 20,
        radius: 0
    });

    const selectedFile = files.find(f => f.id === selectedFileId);

    // Automatically update preview URL logic in Hook? No, component.
    // We need to display `selectedFile.result` if available, else `thumbnail`.
    // Note: drawBorder is fast? If fast we can live preview?
    // It uses verify createCanvas. It might be okay for small images.
    // For large images, we should apply on click.

    const handleApply = () => {
        if (selectedFile) applyBorder(selectedFile.id, options);
    };

    const handleApplyAll = () => {
        applyToAll(options);
    };

    // Helper to download
    const downloadFile = (file: any) => {
        if (!file.result) return;
        const url = URL.createObjectURL(file.result);
        const a = document.createElement('a');
        a.href = url;
        a.download = file.result.name;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="space-y-8">
            {/* Upload Area */}
            {files.length === 0 ? (
                <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
                    <DropZone onFilesAdded={addFiles} accept={{ 'image/*': [] }} />
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[700px]">

                    {/* File List */}
                    <div className="lg:col-span-1 flex flex-col gap-4 bg-card border border-card-border rounded-2xl p-4 overflow-y-auto">
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="font-bold text-lg">Files</h3>
                            <Button variant="secondary" onClick={clearAll} className="px-3 py-1 text-sm">Clear</Button>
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
                                    {file.status === 'completed' && <span className="text-xs text-green-500">Done</span>}
                                </div>
                            </div>
                        ))}
                        <div className="mt-4">
                            <DropZone onFilesAdded={addFiles} className="h-20" />
                        </div>
                    </div>

                    {/* Editor Area */}
                    <div className="lg:col-span-2 flex flex-col bg-card border border-card-border rounded-2xl overflow-hidden">
                        {selectedFile ? (
                            <>
                                <div className="relative flex-1 bg-[#1a1a1a] min-h-[300px] flex items-center justify-center overflow-auto p-8">
                                    <img
                                        src={selectedFile.result ? URL.createObjectURL(selectedFile.result) : selectedFile.thumbnail}
                                        alt="Preview"
                                        className="max-w-none shadow-2xl transition-all duration-200"
                                        style={{
                                            // Show approximate preview via CSS if not processed?
                                            // Border via CSS is easy.
                                            // If not processed, show CSS preview.
                                            // But Polaroid is complex.
                                            // Basic border:
                                            border: !selectedFile.result && options.type === 'basic' ? `${options.width}px solid ${options.color}` : undefined,
                                            borderRadius: !selectedFile.result && options.type === 'basic' ? `${options.radius}px` : undefined,
                                            // Note: CSS border adds to size, causing layout shift.
                                            // Also CSS radius applies to border outer edge.
                                            // Our canvas logic: radius clips image?
                                            // Let's rely on "Apply" button for accurate result.
                                            maxHeight: '100%'
                                        }}
                                    />
                                </div>

                                {/* Controls */}
                                <div className="p-4 bg-background border-t border-card-border flex flex-col gap-6 h-[250px] overflow-y-auto">

                                    <div className="flex gap-4 border-b border-card-border pb-2">
                                        <button
                                            onClick={() => setOptions(o => ({ ...o, type: 'basic' }))}
                                            className={clsx("pb-2 px-1 text-sm font-medium transition-colors border-b-2", options.type === 'basic' ? "border-primary text-foreground" : "border-transparent text-text-muted hover:text-foreground")}
                                        >
                                            Basic Border
                                        </button>
                                        <button
                                            onClick={() => setOptions(o => ({ ...o, type: 'polaroid' }))}
                                            className={clsx("pb-2 px-1 text-sm font-medium transition-colors border-b-2", options.type === 'polaroid' ? "border-primary text-foreground" : "border-transparent text-text-muted hover:text-foreground")}
                                        >
                                            Polaroid Frame
                                        </button>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-4">
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-text-muted uppercase">Color</label>
                                                <div className="flex gap-2">
                                                    <input
                                                        type="color"
                                                        value={options.color}
                                                        onChange={(e) => setOptions(o => ({ ...o, color: e.target.value }))}
                                                        className="h-10 w-full rounded bg-transparent cursor-pointer"
                                                    />
                                                </div>
                                            </div>

                                            <Slider label="Width (px)" value={options.width} min={0} max={100} onChange={(v) => setOptions(o => ({ ...o, width: v }))} />
                                        </div>

                                        <div className="space-y-4">
                                            {options.type === 'basic' && (
                                                <Slider label="Radius (px)" value={options.radius} min={0} max={100} onChange={(v) => setOptions(o => ({ ...o, radius: v }))} />
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex gap-3 justify-end pt-2">
                                        <Button variant="secondary" onClick={handleApplyAll} isLoading={isProcessing}>
                                            Apply All
                                        </Button>
                                        <Button onClick={handleApply} isLoading={isProcessing}>
                                            Apply to Selected
                                        </Button>
                                        {selectedFile.status === 'completed' && (
                                            <Button onClick={() => downloadFile(selectedFile)} className="bg-green-600 hover:bg-green-700">
                                                Download
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center justify-center h-full text-text-muted">
                                Select an image to add border
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
