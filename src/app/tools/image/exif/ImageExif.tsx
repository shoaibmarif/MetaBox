"use client";
import React from 'react';
import { useExif } from '@/hooks/useExif';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import clsx from 'clsx';

export function ImageExif() {
    const {
        file,
        loadFile,
        metadata,
        removeMetadata,
        isProcessing,
        clear
    } = useExif();

    const downloadCleaned = () => {
        if (file?.result) {
            const url = URL.createObjectURL(file.result);
            const a = document.createElement('a');
            a.href = url;
            a.download = (file.result as File).name || 'clean-image.jpg';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }
    };

    const formatValue = (val: any): string => {
        if (val instanceof Date) return val.toLocaleString();
        if (Array.isArray(val)) return val.join(', ');
        if (typeof val === 'object' && val !== null) return JSON.stringify(val);
        return String(val);
    };

    // Filter out binary buffers or huge data
    const filteredMetadata = metadata ? Object.entries(metadata).filter(([k, v]) => {
        if (k === 'MakerNote') return false;
        if (k === 'UserComment' && v instanceof Uint8Array) return false; // often binary
        return true;
    }) : [];

    return (
        <div className="space-y-8">
            {!file ? (
                <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
                    <DropZone onFilesAdded={(files) => files.length > 0 && loadFile(files[0])} accept={{ 'image/jpeg': [], 'image/png': [], 'image/tiff': [], 'image/webp': [] }} />
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Image & Actions */}
                    <div className="space-y-6">
                        <div className="bg-card border border-card-border rounded-2xl p-4 flex flex-col items-center">
                            <img src={file.thumbnail} alt="Preview" className="max-h-[400px] max-w-full rounded-lg shadow-sm" />
                            <div className="mt-4 flex gap-2">
                                <Button variant="secondary" onClick={clear} className="px-4 py-2 text-sm">Open New Image</Button>
                            </div>
                        </div>

                        <div className="bg-card border border-card-border rounded-2xl p-6 space-y-4">
                            <h3 className="font-bold text-lg">Privacy Actions</h3>
                            <p className="text-sm text-text-muted">
                                Remove GPS location, device info, and other hidden metadata from this image.
                            </p>

                            {file.result ? (
                                <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center justify-between">
                                    <span className="text-sm font-medium text-green-500">Metadata Removed!</span>
                                    <Button onClick={downloadCleaned} className="px-4 py-2 text-sm">Download Clean Image</Button>
                                </div>
                            ) : (
                                <Button onClick={removeMetadata} isLoading={isProcessing} className="w-full">
                                    Remove All Metadata
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* Metadata Table */}
                    <div className="bg-card border border-card-border rounded-2xl overflow-hidden flex flex-col max-h-[700px]">
                        <div className="p-4 border-b border-card-border bg-card-bg">
                            <h3 className="font-bold text-lg">Detected Metadata</h3>
                        </div>
                        <div className="overflow-y-auto flex-1 p-0">
                            {isProcessing ? (
                                <div className="p-8 text-center text-text-muted">Reading EXIF...</div>
                            ) : filteredMetadata.length > 0 ? (
                                <table className="w-full text-sm">
                                    <tbody className="divide-y divide-card-border">
                                        {filteredMetadata.map(([key, value]) => (
                                            <tr key={key} className="hover:bg-card-bg/50 transition-colors">
                                                <td className="px-4 py-3 font-medium text-text-muted w-1/3 break-all">{key}</td>
                                                <td className="px-4 py-3 text-foreground break-all">{formatValue(value)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <div className="p-8 text-center text-text-muted">
                                    No EXIF data found.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
