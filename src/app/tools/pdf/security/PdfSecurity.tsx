"use client";
import React from 'react';
import { usePdfSecurity } from '@/hooks/usePdfSecurity';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import clsx from 'clsx';

export function PdfSecurity() {
    const {
        file,
        loadFile,
        mode,
        setMode,
        password,
        setPassword,
        result,
        setResult,
        isProcessing,
        process,
        clear
    } = usePdfSecurity();

    const handleDownload = () => {
        if (!result) return;
        const prefix = mode === 'protect' ? 'protected' : 'unlocked';
        saveAs(result, `${prefix}-${file?.name || 'document.pdf'}`);
    };

    return (
        <div className="space-y-8">
            {!file ? (
                <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
                    <DropZone onFilesAdded={(files) => files.length > 0 && loadFile(files[0])} accept={{ 'application/pdf': ['.pdf'] }} />
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Controls */}
                    <div className="space-y-6">
                        <div className="bg-card border border-card-border rounded-2xl p-6 flex flex-col items-center gap-4">
                            <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-xl flex items-center justify-center text-red-500 text-2xl">
                                🔒
                            </div>
                            <div className="text-center">
                                <p className="font-medium">{file.name}</p>
                                <p className="text-sm text-text-muted">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                            </div>
                            <Button variant="secondary" onClick={clear} className="text-xs px-2 py-1 h-8">Change File</Button>
                        </div>

                        <div className="bg-card border border-card-border rounded-2xl p-6 space-y-6">
                            <div className="flex gap-4 p-1 bg-card-bg rounded-lg border border-card-border">
                                <button
                                    onClick={() => { setMode('protect'); setResult(null); }}
                                    className={clsx(
                                        "flex-1 py-2 text-sm font-medium rounded-md transition-all",
                                        mode === 'protect' ? "bg-primary text-primary-foreground shadow-sm" : "hover:text-foreground text-text-muted"
                                    )}
                                >
                                    Protect PDF
                                </button>
                                <button
                                    onClick={() => { setMode('unlock'); setResult(null); }}
                                    className={clsx(
                                        "flex-1 py-2 text-sm font-medium rounded-md transition-all",
                                        mode === 'unlock' ? "bg-primary text-primary-foreground shadow-sm" : "hover:text-foreground text-text-muted"
                                    )}
                                >
                                    Unlock PDF
                                </button>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        {mode === 'protect' ? 'Set Password' : 'Enter Password to Unlock'}
                                    </label>
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder={mode === 'protect' ? "New Password" : "File Password"}
                                        className="w-full bg-card-bg border border-card-border rounded px-3 py-2 text-sm"
                                    />
                                    {mode === 'protect' && (
                                        <p className="text-xs text-text-muted mt-1">
                                            This password will be required to open the file.
                                        </p>
                                    )}
                                </div>

                                <div className="pt-4 border-t border-card-border">
                                    <Button
                                        onClick={process}
                                        isLoading={isProcessing}
                                        disabled={!password}
                                        className="w-full h-12 text-lg"
                                    >
                                        {mode === 'protect' ? 'Encrypt PDF' : 'Unlock PDF'}
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Result */}
                    <div className="bg-card border border-card-border rounded-2xl p-8 flex items-center justify-center bg-gray-50 dark:bg-[#151515]">
                        {!result ? (
                            <div className="text-center text-text-muted space-y-2">
                                <div className="text-4xl opacity-20">
                                    {mode === 'protect' ? '🛡️' : '🔓'}
                                </div>
                                <p>
                                    {mode === 'protect'
                                        ? 'Ready to secure your document.'
                                        : 'Enter the password to remove security.'}
                                </p>
                            </div>
                        ) : (
                            <div className="text-center space-y-6 max-w-md animate-in fade-in zoom-in duration-300">
                                <div className="w-24 h-24 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto text-green-500 text-4xl mb-4">
                                    ✓
                                </div>
                                <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">
                                    {mode === 'protect' ? 'Secured!' : 'Unlocked!'}
                                </h3>
                                <p className="text-text-muted">
                                    {mode === 'protect'
                                        ? 'Your file is now password protected.'
                                        : 'Security has been removed.'}
                                </p>


                                <Button onClick={handleDownload} className="w-full h-12 text-lg bg-green-600 hover:bg-green-700">
                                    Download {mode === 'protect' ? 'Protected' : 'Unlocked'} PDF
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
