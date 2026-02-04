"use client";
import React from 'react';
import { useVideoCompressor } from '@/hooks/useVideoCompressor';
import { DropZone } from '@/components/DropZone';
import { FileCard } from '@/components/FileCard';
import { Button } from '@/components/Button';
import { Slider } from '@/components/Slider';

export function VideoCompressor() {
  const { 
    files, 
    addFiles, 
    removeFile, 
    updateSettings,
    settings, 
    isProcessing, 
    startCompression, 
    clearAll 
  } = useVideoCompressor();

  return (
    <div className="space-y-8">
      {/* Upload Area */}
      <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
         <DropZone onFilesAdded={addFiles} disabled={isProcessing} />
         
         <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-6 p-4 bg-background rounded-xl border border-card-border">
            <div className="w-full md:w-1/2">
                <Slider 
                   label="Compression Level (CRF)" 
                   value={parseInt(settings.crf)} 
                   min={18} 
                   max={35} 
                   step={1}
                   onChange={(val) => updateSettings({ ...settings, crf: val.toString() })}
                   formatValue={(val) => `CRF ${val}`}
                />
                <p className="text-xs text-text-muted mt-2">
                   Higher value = smaller file size, lower quality. Recommended: 23-28.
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
