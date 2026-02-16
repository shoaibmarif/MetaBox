"use client";
import React from 'react';
import { usePdfMetadata } from '@/hooks/usePdfMetadata';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import { PdfMetadata } from '@/lib/pdfMetadataUtils';

export function PdfMetadataEditor() {
    const {
        file,
        loadFile,
        metadata,
        setMetadata,
        originalMetadata,
        result,
        isProcessing,
        save,
        clear
    } = usePdfMetadata();

    const handleDownload = () => {
        if (!result) return;
        saveAs(result, `edited-${file?.name || 'document.pdf'}`);
    };

    const handleChange = (field: keyof PdfMetadata, value: string) => {
        setMetadata(prev => ({ ...prev, [field]: value }));
    };

    return (
        <div className="space-y-8">
            {!file ? (
                <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
                    <DropZone onFilesAdded={(files) => files.length > 0 && loadFile(files[0])} accept={{ 'application/pdf': ['.pdf'] }} />
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Editor Form */}
                    <div className="space-y-6">
                        <div className="bg-card border border-card-border rounded-2xl p-6 flex flex-col items-center gap-4">
                            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-xl flex items-center justify-center text-blue-500 text-2xl">
                                📋
                            </div>
                            <div className="text-center">
                                <p className="font-medium">{file.name}</p>
                                <p className="text-sm text-text-muted">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                            </div>
                            <Button variant="secondary" onClick={clear} className="text-xs px-2 py-1 h-8">Change File</Button>
                        </div>

                        <div className="bg-card border border-card-border rounded-2xl p-6 space-y-4">
                            <h3 className="font-bold text-lg">Metadata Properties</h3>

                            <div className="space-y-3">
                                <MetaField label="Title" value={metadata.title} onChange={v => handleChange('title', v)} />
                                <MetaField label="Author" value={metadata.author} onChange={v => handleChange('author', v)} />
                                <MetaField label="Subject" value={metadata.subject} onChange={v => handleChange('subject', v)} />
                                <MetaField label="Keywords" value={metadata.keywords} onChange={v => handleChange('keywords', v)} placeholder="Comma separated, e.g. finance, report, 2024" />
                                <MetaField label="Creator" value={metadata.creator} onChange={v => handleChange('creator', v)} />
                                <MetaField label="Producer" value={metadata.producer} onChange={v => handleChange('producer', v)} />
                            </div>

                            <div className="pt-4 border-t border-card-border">
                                <Button
                                    onClick={save}
                                    isLoading={isProcessing}
                                    className="w-full h-12 text-lg"
                                >
                                    Save Metadata
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Result / Preview info */}
                    <div className="bg-card border border-card-border rounded-2xl p-8 flex flex-col items-center justify-center bg-gray-50 dark:bg-[#151515]">
                        {!result ? (
                            <div className="text-center text-text-muted space-y-2">
                                <div className="text-4xl opacity-20">✏️</div>
                                <p>Edit the fields and click Save.</p>
                                <div className="text-xs max-w-xs mx-auto opacity-70 mt-4 text-left space-y-1">
                                    <p><strong>Original Metadata:</strong></p>
                                    <p>Title: {originalMetadata?.title || '-'}</p>
                                    <p>Author: {originalMetadata?.author || '-'}</p>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center space-y-6 max-w-md animate-in fade-in zoom-in duration-300">
                                <div className="w-24 h-24 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto text-green-500 text-4xl mb-4">
                                    ✓
                                </div>
                                <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">Metadata Updated!</h3>
                                <p className="text-text-muted">
                                    The PDF properties have been successfully updated.
                                </p>

                                <Button onClick={handleDownload} className="w-full h-12 text-lg bg-green-600 hover:bg-green-700">
                                    Download Updated PDF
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

function MetaField({ label, value, onChange, placeholder }: { label: string, value?: string, onChange: (val: string) => void, placeholder?: string }) {
    return (
        <div>
            <label className="block text-xs font-medium text-text-muted mb-1 uppercase tracking-wide">{label}</label>
            <input
                type="text"
                value={value || ''}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full bg-card-bg border border-card-border rounded px-3 py-2 text-sm focus:ring-1 focus:ring-primary outline-none"
            />
        </div>
    );
}
