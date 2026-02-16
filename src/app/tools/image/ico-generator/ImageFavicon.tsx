"use client";
import React from 'react';
import { useFavicon } from '@/hooks/useFavicon';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';

export function ImageFavicon() {
    const {
        file,
        loadFile,
        result,
        isProcessing,
        generate,
        downloadZip,
        clear
    } = useFavicon();

    const [urls, setUrls] = React.useState<Record<string, string>>({});

    React.useEffect(() => {
        if (!result) {
            setUrls({});
            return;
        }
        const newUrls: Record<string, string> = {};
        Object.entries(result.pngs).forEach(([size, blob]) => {
            newUrls[size] = URL.createObjectURL(blob);
        });
        setUrls(newUrls);
        return () => {
            Object.values(newUrls).forEach(u => URL.revokeObjectURL(u));
        };
    }, [result]);

    const downloadIco = () => {
        if (result) {
            saveAs(result.ico, "favicon.ico");
        }
    };

    return (
        <div className="space-y-8">
            {!file ? (
                <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
                    <DropZone onFilesAdded={(files) => files.length > 0 && loadFile(files[0])} accept={{ 'image/*': [] }} />
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Preview & Actions */}
                    <div className="space-y-6">
                        <div className="bg-card border border-card-border rounded-2xl p-6 flex flex-col items-center gap-6">
                            <div className="w-32 h-32 bg-card-bg rounded-xl flex items-center justify-center border border-card-border">
                                <img src={URL.createObjectURL(file)} alt="Source" className="max-w-full max-h-full object-contain" />
                            </div>
                            <p className="text-sm font-medium">{file.name}</p>

                            {!result ? (
                                <div className="flex gap-2 w-full">
                                    <Button variant="secondary" onClick={clear} className="flex-1 px-4 py-2 text-sm">Cancel</Button>
                                    <Button onClick={generate} isLoading={isProcessing} className="flex-1 px-4 py-2 text-sm">Generate Favicons</Button>
                                </div>
                            ) : (
                                <div className="w-full space-y-3">
                                    <Button onClick={downloadIco} className="w-full px-4 py-2 text-sm">Download favicon.ico</Button>
                                    <Button variant="secondary" onClick={downloadZip} className="w-full px-4 py-2 text-sm">Download ZIP Package</Button>
                                    <Button variant="ghost" onClick={clear} className="w-full text-xs text-text-muted">Start Over</Button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Results Preview */}
                    <div className="bg-card border border-card-border rounded-2xl p-6">
                        <h3 className="font-bold text-lg mb-4">Preview</h3>
                        {result ? (
                            <div className="space-y-6">
                                <div className="grid grid-cols-3 gap-4">
                                    {[16, 32, 48].map(size => (
                                        <div key={size} className="flex flex-col items-center gap-2">
                                            <div className="bg-card-bg border border-card-border p-4 rounded-lg flex items-center justify-center w-full aspect-square">
                                                <img src={urls[size]} alt={`${size}px`} style={{ width: size, height: size }} className="image-pixelated" />
                                            </div>
                                            <span className="text-xs text-text-muted">{size}x{size}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="pt-4 border-t border-card-border">
                                    <h4 className="font-bold text-sm mb-2">App Icons</h4>
                                    <div className="flex gap-4">
                                        <div className="flex flex-col items-center gap-2">
                                            <div className="bg-card-bg border border-card-border p-2 rounded-xl">
                                                <img src={urls[180]} alt="180px" className="w-12 h-12 rounded-lg" />
                                            </div>
                                            <span className="text-xs text-text-muted">Apple Touch</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-2">
                                            <div className="bg-card-bg border border-card-border p-2 rounded-full">
                                                <img src={urls[192]} alt="192px" className="w-12 h-12 rounded-full" />
                                            </div>
                                            <span className="text-xs text-text-muted">Android</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center justify-center h-48 text-text-muted text-sm">
                                Click Generate to see previews
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
