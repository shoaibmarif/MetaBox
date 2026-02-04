"use client";
import React from 'react';
import { useCompression } from '@/hooks/useCompression';
import { DropZone } from '@/components/DropZone';
import { FileCard } from '@/components/FileCard';
import { Button } from '@/components/Button';
import { Slider } from '@/components/Slider';

export function ImageCompressor() {
  const { 
    files, 
    addFiles, 
    removeFile, 
    updateQuality, 
    quality, 
    isProcessing, 
    startCompression, 
    clearAll 
  } = useCompression();

  // Stats
  const totalOriginal = files.reduce((acc, f) => acc + f.originalSize, 0);
  const totalCompressed = files.reduce((acc, f) => acc + (f.resultSize || f.originalSize), 0);
  const totalSavings = totalOriginal - totalCompressed;
  const savingsPercent = totalOriginal > 0 ? Math.round((totalSavings / totalOriginal) * 100) : 0;

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-8">
      {/* Upload Area */}
      <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
         <DropZone onFilesAdded={addFiles} disabled={isProcessing} />
         
         <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-6 p-4 bg-background rounded-xl border border-card-border">
            <div className="w-full md:w-1/2">
                <Slider 
                   label="Compression Level" 
                   value={Math.round(quality * 100)} 
                   min={10} 
                   max={100} 
                   step={5}
                   onChange={(val) => updateQuality(val / 100)}
                   formatValue={(val) => `${val}%`}
                />
                <p className="text-xs text-text-muted mt-2">
                   Lower quality = smaller file size. Recommended: 75-85%
                </p>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
                <Button 
                   variant="secondary" 
                   onClick={clearAll} 
                   disabled={files.length === 0 || isProcessing}
                   className="flex-1 md:flex-none"
                >
                   Clear All
                </Button>
                <Button 
                   onClick={startCompression} 
                   isLoading={isProcessing}
                   disabled={files.length === 0 || isProcessing || files.every(f => f.status === 'completed')}
                   className="flex-1 md:flex-none min-w-[140px]"
                >
                   {isProcessing ? 'Compressing...' : 'Compress All'}
                </Button>
            </div>
         </div>
      </div>

      {/* Stats Summary */}
      {files.length > 0 && (
         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-fade-in">
             <div className="bg-card p-4 rounded-xl border border-card-border text-center">
                 <div className="text-sm text-text-muted mb-1">Images</div>
                 <div className="text-xl font-bold">{files.length}</div>
             </div>
             <div className="bg-card p-4 rounded-xl border border-card-border text-center">
                 <div className="text-sm text-text-muted mb-1">Total Size</div>
                 <div className="text-xl font-bold">{formatSize(totalOriginal)}</div>
             </div>
             <div className="bg-card p-4 rounded-xl border border-card-border text-center">
                 <div className="text-sm text-text-muted mb-1">Expected Size</div>
                 <div className="text-xl font-bold text-primary">{formatSize(totalCompressed)}</div>
             </div>
             <div className="bg-card p-4 rounded-xl border border-card-border text-center">
                 <div className="text-sm text-text-muted mb-1">Savings</div>
                 <div className="text-xl font-bold text-success">{savingsPercent}%</div>
             </div>
         </div>
      )}

      {/* File List */}
      <div className="space-y-3">
         {files.map(file => (
            <FileCard 
              key={file.id} 
              file={file} 
              onRemove={removeFile} 
            />
         ))}
      </div>
    </div>
  );
}
