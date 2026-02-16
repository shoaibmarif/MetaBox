"use client";
import React, { useEffect, useState } from 'react';
import { usePdfToImage } from '@/hooks/usePdfToImage';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import clsx from 'clsx';
// import { saveAs } from 'file-saver'; // Dynamic import used in hook

export function PdfToImage() {
    const {
        file,
        loadFile,
        images,
        isProcessing,
        progress,
        convert,
        downloadAll,
        clear
    } = usePdfToImage();

    // Auto-convert when file is loaded? Or let user click convert?
    // Let user click convert to be explicit.

    return (
        <div className="space-y-8">
            {!file ? (
                <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
                    <DropZone onFilesAdded={(files) => files.length > 0 && loadFile(files[0])} accept={{ 'application/pdf': ['.pdf'] }} />
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Sidebar / Controls */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-card border border-card-border rounded-2xl p-6 flex flex-col items-center gap-4">
                            <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-xl flex items-center justify-center text-red-500 text-2xl">
                                PDF
                            </div>
                            <div className="text-center">
                                <p className="font-medium">{file.name}</p>
                                <p className="text-sm text-text-muted">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                            </div>
                            <Button variant="secondary" onClick={clear} className="text-xs h-8 px-3">Change File</Button>
                        </div>

                        <div className="bg-card border border-card-border rounded-2xl p-6 space-y-4">
                            <h3 className="font-bold text-lg">Convert Options</h3>
                            <p className="text-sm text-text-muted">
                                We'll convert every page of this PDF into a high-quality JPG image.
                            </p>

                            {isProcessing ? (
                                <div className="space-y-2">
                                    <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
                                        <div
                                            className="bg-primary h-full transition-all duration-300"
                                            style={{ width: `${progress}%` }}
                                        />
                                    </div>
                                    <p className="text-center text-xs text-text-muted">Converting... {progress}%</p>
                                </div>
                            ) : images.length > 0 ? (
                                <div className="space-y-4">
                                    <div className="p-4 bg-green-100 dark:bg-green-900/20 rounded-xl text-center text-green-600 dark:text-green-400 font-medium">
                                        ✓ {images.length} Images Ready
                                    </div>
                                    <Button onClick={downloadAll} className="w-full h-12 text-lg bg-green-600 hover:bg-green-700">
                                        Download ZIP
                                    </Button>
                                    <Button onClick={() => loadFile(file)} variant="secondary" className="w-full">
                                        Re-process
                                    </Button>
                                </div>
                            ) : (
                                <Button onClick={convert} className="w-full h-12 text-lg">
                                    Convert to Images
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* Preview Grid */}
                    <div className="lg:col-span-2 bg-card border border-card-border rounded-2xl p-6 min-h-[500px] bg-gray-50 dark:bg-[#151515]">
                        {images.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-text-muted space-y-4">
                                <div className="text-6xl opacity-20">🖼️</div>
                                <p>Click "Convert" to see image previews here.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                {images.map((img) => (
                                    <div key={img.pageNumber} className="relative group aspect-[2/3] bg-white shadow-sm rounded-lg overflow-hidden border border-card-border">
                                        <img
                                            src={URL.createObjectURL(img.blob)}
                                            alt={`Page ${img.pageNumber}`}
                                            className="w-full h-full object-contain"
                                            onLoad={(e) => URL.revokeObjectURL((e.target as HTMLImageElement).src)}
                                        />
                                        <div className="absolute bottom-0 inset-x-0 bg-black/50 text-white text-xs py-1 text-center backdrop-blur-sm">
                                            Page {img.pageNumber}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
