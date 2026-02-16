"use client";
import React from 'react';
import { usePdfSplitter } from '@/hooks/usePdfSplitter';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import clsx from 'clsx';

export function PdfSplitter() {
    const {
        file,
        loadFile,
        pageCount,
        mode,
        setMode,
        range,
        setRange,
        result,
        setResult,
        isProcessing,
        split,
        clear
    } = usePdfSplitter();

    const handleDownload = () => {
        if (!result) return;
        if (mode === 'all') {
            saveAs(result, `split-pages-${Date.now()}.zip`);
        } else {
            saveAs(result, `extracted-pages-${Date.now()}.pdf`);
        }
    };

    return (
        <div className="space-y-8">
            {!file ? (
                <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
                    <DropZone onFilesAdded={(files) => files.length > 0 && loadFile(files[0])} accept={{ 'application/pdf': ['.pdf'] }} />
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Setup Panel */}
                    <div className="space-y-6">
                        <div className="bg-card border border-card-border rounded-2xl p-6 flex flex-col items-center gap-4">
                            <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-xl flex items-center justify-center text-red-500 text-2xl">
                                PDF
                            </div>
                            <div className="text-center">
                                <p className="font-medium">{file.name}</p>
                                <p className="text-sm text-text-muted">{pageCount} Pages • {(file.size / 1024 / 1024).toFixed(2)} MB</p>
                            </div>
                            <Button variant="secondary" onClick={clear} className="text-xs px-2 py-1 h-8">Change File</Button>
                        </div>

                        <div className="bg-card border border-card-border rounded-2xl p-6 space-y-6">
                            <h3 className="font-bold text-lg">Split Options</h3>

                            <div className="flex gap-4 p-1 bg-card-bg rounded-lg border border-card-border">
                                <button
                                    onClick={() => setMode('all')}
                                    className={clsx(
                                        "flex-1 py-2 text-sm font-medium rounded-md transition-all",
                                        mode === 'all' ? "bg-primary text-primary-foreground shadow-sm" : "hover:text-foreground text-text-muted"
                                    )}
                                >
                                    Extract All Pages
                                </button>
                                <button
                                    onClick={() => setMode('range')}
                                    className={clsx(
                                        "flex-1 py-2 text-sm font-medium rounded-md transition-all",
                                        mode === 'range' ? "bg-primary text-primary-foreground shadow-sm" : "hover:text-foreground text-text-muted"
                                    )}
                                >
                                    Select Range
                                </button>
                            </div>

                            {mode === 'all' ? (
                                <p className="text-sm text-text-muted">
                                    Every page of this PDF will be saved as a separate PDF file. The result will be a ZIP archive containing {pageCount} files.
                                </p>
                            ) : (
                                <div className="space-y-3">
                                    <label className="text-sm font-medium">Page Range</label>
                                    <input
                                        type="text"
                                        value={range}
                                        onChange={(e) => setRange(e.target.value)}
                                        placeholder="e.g. 1-5, 8, 11-13"
                                        className="w-full bg-card-bg border border-card-border rounded px-3 py-2 text-sm"
                                    />
                                    <p className="text-xs text-text-muted">
                                        Enter page numbers and/or ranges separated by commas.
                                    </p>
                                </div>
                            )}

                            <div className="pt-4 border-t border-card-border">
                                <Button onClick={split} isLoading={isProcessing} className="w-full h-12 text-lg">
                                    {mode === 'all' ? 'Split All Pages' : 'Extract Pages'}
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Result Panel */}
                    <div className="bg-card border border-card-border rounded-2xl p-8 flex items-center justify-center bg-gray-50 dark:bg-[#151515]">
                        {!result ? (
                            <div className="text-center text-text-muted space-y-2">
                                <div className="text-4xl opacity-20">✂️</div>
                                <p>Ready to split.</p>
                            </div>
                        ) : (
                            <div className="text-center space-y-6 max-w-md animate-in fade-in zoom-in duration-300">
                                <div className="w-24 h-24 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto text-green-500 text-4xl mb-4">
                                    ✓
                                </div>
                                <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">Done!</h3>
                                <p className="text-text-muted">
                                    {mode === 'all' ? 'Pages extracted successfully.' : 'New PDF created.'}
                                </p>
                                <Button onClick={handleDownload} className="w-full h-12 text-lg bg-green-600 hover:bg-green-700">
                                    Download {mode === 'all' ? 'ZIP' : 'PDF'}
                                </Button>
                                <Button variant="ghost" onClick={() => setResult(null)} className="text-xs">
                                    Reset
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
