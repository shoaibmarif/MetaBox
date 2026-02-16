"use client";
import React from 'react';
import { usePdfMerger } from '@/hooks/usePdfMerger';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';

export function PdfMerger() {
    const {
        files,
        addFiles,
        removeFile,
        moveFile,
        result,
        isProcessing,
        merge,
        clearAll
    } = usePdfMerger();

    const handleDownload = () => {
        if (result) {
            saveAs(result, `merged-document-${Date.now()}.pdf`);
        }
    };

    return (
        <div className="space-y-8">
            {files.length === 0 ? (
                <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
                    <DropZone onFilesAdded={addFiles} accept={{ 'application/pdf': ['.pdf'] }} />
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[700px]">

                    {/* File List */}
                    <div className="lg:col-span-1 flex flex-col gap-4 bg-card border border-card-border rounded-2xl p-4 overflow-y-auto">
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="font-bold text-lg">PDFs ({files.length})</h3>
                            <Button variant="secondary" onClick={clearAll} className="px-3 py-1 text-sm">Clear</Button>
                        </div>

                        <div className="space-y-2 flex-1 overflow-y-auto min-h-[200px]">
                            {files.map((file, index) => (
                                <div
                                    key={file.id}
                                    className="p-3 rounded-xl border border-card-border bg-card-bg flex items-center gap-3 group"
                                >
                                    <div className="flex flex-col gap-1">
                                        <button onClick={() => moveFile(file.id, 'up')} disabled={index === 0} className="text-text-muted hover:text-foreground disabled:opacity-30">▲</button>
                                        <button onClick={() => moveFile(file.id, 'down')} disabled={index === files.length - 1} className="text-text-muted hover:text-foreground disabled:opacity-30">▼</button>
                                    </div>
                                    <div className="w-10 h-10 bg-red-100 dark:bg-red-900/20 rounded flex items-center justify-center text-red-500">
                                        PDF
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-medium truncate">{file.file.name}</p>
                                        <p className="text-xs text-text-muted">{(file.file.size / 1024).toFixed(1)} KB</p>
                                    </div>
                                    <button onClick={() => removeFile(file.id)} className="text-red-500 hover:text-red-600 p-2">×</button>
                                </div>
                            ))}
                        </div>

                        <div className="py-2 border-t border-card-border">
                            <DropZone onFilesAdded={addFiles} className="h-20" accept={{ 'application/pdf': ['.pdf'] }} />
                        </div>
                    </div>

                    {/* Actions & Result */}
                    <div className="lg:col-span-2 flex flex-col gap-6 justify-center items-center bg-card border border-card-border rounded-2xl p-8 bg-gray-50 dark:bg-[#151515]">

                        {!result ? (
                            <div className="text-center space-y-6 max-w-md">
                                <div className="text-6xl mb-4">📑</div>
                                <h3 className="text-2xl font-bold">Ready to Merge?</h3>
                                <p className="text-text-muted">
                                    Arranged your files in the correct order? Click below to combine them into a single PDF.
                                </p>
                                <Button onClick={merge} isLoading={isProcessing} className="w-full h-12 text-lg">
                                    Merge {files.length} Files
                                </Button>
                            </div>
                        ) : (
                            <div className="text-center space-y-6 max-w-md animate-in fade-in zoom-in duration-300">
                                <div className="w-24 h-24 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto text-green-500 text-4xl mb-4">
                                    ✓
                                </div>
                                <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">Merge Complete!</h3>
                                <p className="text-text-muted">
                                    Your merged PDF is ready ({(result.size / 1024 / 1024).toFixed(2)} MB).
                                </p>
                                <div className="flex gap-4">
                                    <Button onClick={clearAll} variant="secondary" className="flex-1">
                                        Merge New
                                    </Button>
                                    <Button onClick={handleDownload} className="flex-1 bg-green-600 hover:bg-green-700 h-10">
                                        Download PDF
                                    </Button>
                                </div>
                            </div>
                        )}

                    </div>
                </div>
            )}
        </div>
    );
}
