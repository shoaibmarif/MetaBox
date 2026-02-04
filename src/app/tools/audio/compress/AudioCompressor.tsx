"use client";
import React from 'react';
import { useAudioCompressor } from '@/hooks/useAudioCompressor';
import { DropZone } from '@/components/DropZone';
import { FileCard } from '@/components/FileCard';
import { Button } from '@/components/Button';

const BITRATES = [
  { value: '320k', label: '320 kbps (High)' },
  { value: '192k', label: '192 kbps (Good)' },
  { value: '128k', label: '128 kbps (Standard)' },
  { value: '64k', label: '64 kbps (Low)' },
  { value: '32k', label: '32 kbps (Minimum)' },
];

export function AudioCompressor() {
  const { 
    files, 
    addFiles, 
    removeFile, 
    updateSettings,
    settings, 
    isProcessing, 
    startCompression, 
    clearAll 
  } = useAudioCompressor();

  return (
    <div className="space-y-8">
      {/* Upload Area */}
      <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
         <DropZone onFilesAdded={addFiles} disabled={isProcessing} />
         
         <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-6 p-4 bg-background rounded-xl border border-card-border">
            <div className="w-full md:w-1/2 flex items-center gap-4">
                <label className="text-sm font-medium whitespace-nowrap">Target Bitrate:</label>
                <select 
                   value={settings.bitrate}
                   onChange={(e) => updateSettings({ ...settings, bitrate: e.target.value })}
                   className="bg-card-bg border border-card-border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 outline-none w-full"
                   disabled={isProcessing}
                >
                   {BITRATES.map(b => (
                       <option key={b.value} value={b.value}>{b.label}</option>
                   ))}
                </select>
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
