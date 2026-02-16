"use client";
import React from 'react';
import { useImageToPdf } from '@/hooks/useImageToPdf';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { Slider } from '@/components/Slider';
import clsx from 'clsx';
import { saveAs } from 'file-saver';

export function ImageToPdf() {
    const {
        files,
        addFiles,
        removeFile,
        moveFile,
        options,
        setOptions,
        result,
        isProcessing,
        convert,
        clearAll
    } = useImageToPdf();

    const handleDownload = () => {
        if (result) {
            saveAs(result, `images-to-pdf-${Date.now()}.pdf`);
        }
    };

    return (
        <div className="space-y-8">
            {files.length === 0 ? (
                <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
                    <DropZone onFilesAdded={addFiles} accept={{ 'image/*': [] }} />
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[700px]">

                    {/* File List */}
                    <div className="lg:col-span-1 flex flex-col gap-4 bg-card border border-card-border rounded-2xl p-4 overflow-y-auto">
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="font-bold text-lg">Images ({files.length})</h3>
                            <Button variant="secondary" onClick={clearAll} className="px-3 py-1 text-sm">Clear</Button>
                        </div>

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
                    </div>

                    {/* Settings & Preview */}
                    <div className="lg:col-span-2 flex flex-col gap-6">

                        {/* Settings Panel */}
                        <div className="bg-card border border-card-border rounded-2xl p-6 space-y-6">
                            <h3 className="font-bold text-lg border-b border-card-border pb-4">PDF Settings</h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-text-muted">Page Size</label>
                                    <select
                                        value={options.pageSize}
                                        onChange={(e) => setOptions(o => ({ ...o, pageSize: e.target.value as any }))}
                                        className="w-full bg-card-bg border border-card-border rounded-lg px-3 py-2 text-sm focus:border-primary outline-none"
                                    >
                                        <option value="a4">A4 (210 x 297 mm)</option>
                                        <option value="letter">Letter (8.5 x 11 in)</option>
                                        <option value="fit">Fit to Image Size</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-text-muted">Orientation</label>
                                    <select
                                        value={options.orientation}
                                        onChange={(e) => setOptions(o => ({ ...o, orientation: e.target.value as any }))}
                                        disabled={options.pageSize === 'fit'}
                                        className="w-full bg-card-bg border border-card-border rounded-lg px-3 py-2 text-sm focus:border-primary outline-none disabled:opacity-50"
                                    >
                                        <option value="portrait">Portrait</option>
                                        <option value="landscape">Landscape</option>
                                    </select>
                                </div>

                                <div className="md:col-span-2">
                                    <Slider label="Margin (px)" value={options.margin} min={0} max={100} onChange={(v) => setOptions(o => ({ ...o, margin: v }))} />
                                </div>
                            </div>

                            <div className="pt-4 border-t border-card-border flex justify-end gap-3">
                                <Button onClick={convert} isLoading={isProcessing} className="px-6">
                                    Convert to PDF
                                </Button>
                                {result && (
                                    <Button onClick={handleDownload} className="bg-green-600 hover:bg-green-700 px-6">
                                        Download PDF
                                    </Button>
                                )}
                            </div>
                        </div>

                        {/* Preview (Placeholder) */}
                        <div className="flex-1 bg-card border border-card-border rounded-2xl flex items-center justify-center p-8 bg-gray-100 dark:bg-[#1a1a1a]">
                            {result ? (
                                <div className="text-center space-y-4">
                                    <div className="text-6xl text-red-500">📄</div>
                                    <div className="text-lg font-bold">PDF Ready!</div>
                                    <p className="text-sm text-text-muted">{(result.size / 1024 / 1024).toFixed(2)} MB</p>
                                </div>
                            ) : (
                                <div className="text-center text-text-muted">
                                    <div className="text-4xl mb-2 opacity-20">📄</div>
                                    <p>Configure settings and click Convert to generate PDF.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
