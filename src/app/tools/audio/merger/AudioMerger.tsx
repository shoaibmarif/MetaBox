"use client";
import React from 'react';
import { useAudioMerger } from '@/hooks/useAudioMerger';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import clsx from 'clsx';

export function AudioMerger() {
    const {
        files,
        addFiles,
        removeFile,
        moveFile,
        result,
        setResult,
        isProcessing,
        progress,
        merge,
        clear,
        ffmpegLoaded
    } = useAudioMerger();

    const handleDownload = () => {
        if (!result) return;
        saveAs(result, 'merged-audio.mp3');
    };

    if (!ffmpegLoaded) {
        return (
            <div className="text-center p-12 text-text-muted">
                <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                Loading merger...
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {files.length === 0 ? (
                <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
                    <DropZone
                        onFilesAdded={addFiles}
                        accept={{ 'audio/*': ['.mp3', '.wav', '.aac', '.ogg', '.m4a'] }}
                    />
                    <p className="text-xs text-center text-text-muted mt-2">Select multiple files (Max 100MB each)</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* File List & Controls */}
                    <div className="space-y-6">
                        <div className="bg-card border border-card-border rounded-2xl p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="font-bold text-sm">Selected Files ({files.length})</h3>
                                <Button variant="secondary" onClick={clear} className="text-xs h-8 px-2">Clear All</Button>
                            </div>

                            <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                                {files.map((file, index) => (
                                    <div key={index} className="bg-card-bg border border-card-border rounded-lg p-3 flex items-center justify-between gap-3 animate-in fade-in slide-in-from-left-2" style={{ animationDelay: `${index * 50}ms` }}>
                                        <div className="flex items-center gap-3 overflow-hidden flex-1">
                                            <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded flex items-center justify-center text-blue-500 text-xs font-bold">
                                                {index + 1}
                                            </div>
                                            <div className="truncate">
                                                <p className="text-sm font-medium truncate">{file.name}</p>
                                                <p className="text-xs text-text-muted">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-1">
                                            <button
                                                onClick={() => moveFile(index, 'up')}
                                                disabled={index === 0}
                                                className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded disabled:opacity-30"
                                            >
                                                ▲
                                            </button>
                                            <button
                                                onClick={() => moveFile(index, 'down')}
                                                disabled={index === files.length - 1}
                                                className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded disabled:opacity-30"
                                            >
                                                ▼
                                            </button>
                                            <button
                                                onClick={() => removeFile(index)}
                                                className="p-1 hover:bg-red-100 dark:hover:bg-red-900/30 text-red-500 rounded ml-2"
                                            >
                                                ✕
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="md:hidden pt-4">
                                {/* Mobile-only add more button if needed, but standard flow assumes drag drop initially or using a separate 'add' button could be good enhancement later */}
                            </div>
                        </div>

                        <div className="bg-card border border-card-border rounded-2xl p-4 flex items-center justify-between">
                            <div>
                                <h4 className="text-sm font-medium">Add More Audio?</h4>
                                <p className="text-xs text-text-muted">Combine as many tracks as you need.</p>
                            </div>
                            {/* Mini DropZone for adding more */}
                            <div className="w-32 h-12 relative cursor-pointer opacity-80 hover:opacity-100">
                                <DropZone
                                    onFilesAdded={addFiles}
                                    accept={{ 'audio/*': ['.mp3', '.wav', '.aac', '.ogg', '.m4a'] }}
                                    className="absolute inset-0 border border-dashed border-primary/50 bg-primary/5 rounded-lg flex items-center justify-center text-xs text-primary font-medium"
                                />
                                <span className="absolute inset-0 flex items-center justify-center pointer-events-none text-xs font-bold text-primary">+ Add Files</span>
                            </div>
                        </div>

                        <Button
                            onClick={merge}
                            isLoading={isProcessing}
                            disabled={isProcessing || files.length < 2}
                            className="w-full h-14 text-lg"
                        >
                            {isProcessing ? `Merging... ${progress}%` : `Merge ${files.length} Files`}
                        </Button>
                        {files.length < 2 && (
                            <p className="text-xs text-center text-text-muted">Add at least 2 files to merge.</p>
                        )}
                    </div>

                    {/* Result */}
                    <div className="bg-card border border-card-border rounded-2xl p-8 flex items-center justify-center bg-gray-50 dark:bg-[#151515]">
                        {!result ? (
                            <div className="text-center text-text-muted space-y-2">
                                <div className="text-4xl opacity-20">🔗</div>
                                <p>Arrange files and click Merge.</p>
                                <p className="text-xs max-w-xs mx-auto opacity-70">
                                    Files will be joined sequentially into a single MP3 track.
                                </p>
                            </div>
                        ) : (
                            <div className="text-center space-y-6 max-w-md animate-in fade-in zoom-in duration-300">
                                <div className="w-24 h-24 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto text-green-500 text-4xl mb-4">
                                    ✓
                                </div>
                                <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">Merged Successfully!</h3>

                                <audio controls src={URL.createObjectURL(result)} className="w-full mb-4" />

                                <Button onClick={handleDownload} className="w-full h-12 text-lg bg-green-600 hover:bg-green-700">
                                    Download Merged MP3
                                </Button>
                                <Button variant="ghost" onClick={() => setResult(null)} className="text-xs">
                                    Modify Selection
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
