"use client";
import React from 'react';
import { useAudioConverter } from '@/hooks/useAudioConverter';
import { DropZone } from '@/components/DropZone';
import { FileCard } from '@/components/FileCard';
import { Button } from '@/components/Button';

const FORMATS = [
  { value: 'mp3', label: 'MP3' },
  { value: 'wav', label: 'WAV' },
  { value: 'ogg', label: 'OGG' },
  { value: 'aac', label: 'AAC' },
  { value: 'flac', label: 'FLAC' },
  { value: 'm4a', label: 'M4A' },
  { value: 'aiff', label: 'AIFF' },
];

export function AudioConverter() {
  const { 
    files, 
    addFiles, 
    removeFile, 
    updateAllFormats, 
    targetFormat, 
    isProcessing, 
    startConversion, 
    clearAll 
  } = useAudioConverter();

  return (
    <div className="space-y-8">
      {/* Upload Area */}
      <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
         <DropZone onFilesAdded={addFiles} disabled={isProcessing} />
         <p className="text-center text-xs text-text-muted mt-2">Supports MP3, WAV, OGG, AAC • Max 20MB per file</p>
         
         <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-6 p-4 bg-background rounded-xl border border-card-border">
            <div className="w-full md:w-1/2 flex items-center gap-4">
                <label className="text-sm font-medium whitespace-nowrap">Convert All To:</label>
                <select 
                   value={targetFormat}
                   onChange={(e) => updateAllFormats(e.target.value)}
                   className="bg-card-bg border border-card-border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 outline-none w-full md:w-auto"
                   disabled={isProcessing}
                >
                   {FORMATS.map(f => (
                       <option key={f.value} value={f.value}>{f.label}</option>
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
                   onClick={startConversion} 
                   isLoading={isProcessing}
                   disabled={files.length === 0 || isProcessing || files.every(f => f.status === 'completed')}
                   className="flex-1 md:flex-none min-w-[140px]"
                >
                   {isProcessing ? 'Converting...' : 'Convert All'}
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
