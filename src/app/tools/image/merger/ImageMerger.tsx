"use client";
import React, { useState, useEffect } from 'react';
import { useImageMerger } from '@/hooks/useImageMerger';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { Slider } from '@/components/Slider';
import clsx from 'clsx';
import { MergeOptions } from '@/lib/mergeUtils';

export function ImageMerger() {
    const {
        files,
        addFiles,
        removeFile,
        moveFile,
        updateOptions,
        options,
        result,
        isProcessing,
        clearAll
    } = useImageMerger();

    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    useEffect(() => {
        if (result) {
            const url = URL.createObjectURL(result);
            setPreviewUrl(url);
            return () => URL.revokeObjectURL(url);
        } else {
            setPreviewUrl(null);
        }
    }, [result]);

    const handleDownload = () => {
        if (!previewUrl) return;
        const a = document.createElement('a');
        a.href = previewUrl;
        a.download = `merged-image-${Date.now()}.jpg`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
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

                    {/* File List & Controls */}
                    <div className="lg:col-span-1 flex flex-col gap-4 bg-card border border-card-border rounded-2xl p-4 overflow-y-auto">
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="font-bold text-lg">Images ({files.length})</h3>
                            <Button variant="secondary" onClick={clearAll} className="px-3 py-1 text-sm">Clear</Button>
                        </div>

                        {/* Draggable-ish List */}
                        <div className="space-y-2 flex-1 overflow-y-auto min-h-[200px]">
                            {files.map((file, index) => (
                                <div
                                    key={file.id}
                                    className="p-2 rounded-xl border border-card-border bg-card-bg flex items-center gap-3 group"
                                >
                                    <div className="flex flex-col gap-1">
                                        <button onClick={() => moveFile(file.id, 'up')} disabled={index === 0} className="text-text-muted hover:text-foreground disabled:opacity-30">▲</button>
                                        <button onClick={() => moveFile(file.id, 'down')} disabled={index === files.length - 1} className="text-text-muted hover:text-foreground disabled:opacity-30">▼</button>
                                    </div>
                                    <img src={file.thumbnail} alt="" className="w-12 h-12 object-cover rounded-lg bg-card" />
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-medium truncate">{file.file.name}</p>
                                    </div>
                                    <button onClick={() => removeFile(file.id)} className="text-red-500 hover:text-red-600 p-2">×</button>
                                </div>
                            ))}
                        </div>

                        <div className="py-2 border-t border-card-border">
                            <DropZone onFilesAdded={addFiles} className="h-20" />
                        </div>

                        {/* Options */}
                        <div className="space-y-4 pt-2 border-t border-card-border">
                            <h4 className="font-bold text-sm text-text-muted uppercase">Layout</h4>
                            <div className="grid grid-cols-3 gap-2">
                                <button
                                    onClick={() => updateOptions({ layout: 'horizontal' })}
                                    className={clsx("p-2 rounded border text-sm transition-all", options.layout === 'horizontal' ? "bg-primary border-primary text-white" : "bg-card border-card-border hover:border-primary")}
                                >
                                    Horizontal
                                </button>
                                <button
                                    onClick={() => updateOptions({ layout: 'vertical' })}
                                    className={clsx("p-2 rounded border text-sm transition-all", options.layout === 'vertical' ? "bg-primary border-primary text-white" : "bg-card border-card-border hover:border-primary")}
                                >
                                    Vertical
                                </button>
                                <button
                                    onClick={() => updateOptions({ layout: 'grid' })}
                                    className={clsx("p-2 rounded border text-sm transition-all", options.layout === 'grid' ? "bg-primary border-primary text-white" : "bg-card border-card-border hover:border-primary")}
                                >
                                    Grid
                                </button>
                            </div>

                            {options.layout === 'grid' && (
                                <Slider label="Columns" value={options.columns || 2} min={2} max={5} step={1} onChange={(v) => updateOptions({ columns: v })} />
                            )}

                            <Slider label="Gap (px)" value={options.gap} min={0} max={50} onChange={(v) => updateOptions({ gap: v })} />

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-text-muted uppercase">Background</label>
                                <div className="flex gap-2">
                                    <input
                                        type="color"
                                        value={options.backgroundColor}
                                        onChange={(e) => updateOptions({ backgroundColor: e.target.value })}
                                        className="h-10 w-full rounded bg-transparent cursor-pointer"
                                    />
                                    <input
                                        type="text"
                                        value={options.backgroundColor}
                                        onChange={(e) => updateOptions({ backgroundColor: e.target.value })}
                                        className="h-10 w-24 bg-card border border-card-border rounded px-2 font-mono text-sm"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Preview Area */}
                    <div className="lg:col-span-2 flex flex-col bg-card border border-card-border rounded-2xl overflow-hidden">
                        <div className="relative flex-1 bg-[#1a1a1a] min-h-[300px] flex items-center justify-center overflow-auto p-8">
                            {isProcessing ? (
                                <div className="animate-pulse text-white">Merging...</div>
                            ) : previewUrl ? (
                                <img
                                    src={previewUrl}
                                    alt="Preview"
                                    className="max-w-none shadow-2xl"
                                    style={{ maxHeight: '100%' }}
                                />
                            ) : (
                                <div className="text-text-muted">No preview</div>
                            )}
                        </div>

                        <div className="p-4 bg-background border-t border-card-border flex justify-end">
                            <Button onClick={handleDownload} disabled={!result || isProcessing} className="px-8 py-3 text-lg">
                                Download Merged Image
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
