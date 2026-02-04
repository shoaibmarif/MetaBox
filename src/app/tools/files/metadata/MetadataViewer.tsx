"use client";
import React from 'react';
import { useMetadata } from '@/hooks/useMetadata';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';

export function MetadataViewer() {
  const { result, isProcessing, analyzeFile, clear } = useMetadata();

  return (
    <div className="space-y-8">
      {!result ? (
        <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
           <DropZone 
             onFilesAdded={(files) => {
                 if (files.length > 0) analyzeFile(files[0]);
             }} 
             disabled={isProcessing} 
           />
           <p className="text-center text-xs text-text-muted mt-2">
               Supports JPEG, PNG, TIFF, WebP, HEIC. View Exif, IPTC, XMP, ICC data.
           </p>
        </div>
      ) : (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold truncate max-w-md" title={result.file.name}>{result.file.name}</h3>
                <Button variant="ghost" onClick={clear}>Analyze Another</Button>
            </div>

            {result.error ? (
                <div className="text-red-500 bg-red-500/10 p-4 rounded-xl text-center">
                    {result.error}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(result.data || {}).length === 0 ? (
                        <p className="col-span-full text-center text-text-muted">No metadata found.</p>
                    ) : (
                        Object.entries(result.data || {}).map(([key, value]) => (
                            <div key={key} className="bg-card border border-card-border p-3 rounded-lg flex flex-col">
                                <span className="text-xs text-text-muted uppercase font-bold tracking-wider mb-1">{key}</span>
                                <span className="font-mono text-sm break-all">
                                    {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                                </span>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
      )}
    </div>
  );
}
