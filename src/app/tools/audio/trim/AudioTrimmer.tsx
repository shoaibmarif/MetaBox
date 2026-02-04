"use client";
import React from 'react';
import { useAudioTrimmer } from '@/hooks/useAudioTrimmer';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { WaveformEditor } from '@/components/WaveformEditor';
import { saveAs } from 'file-saver';

export function AudioTrimmer() {
  const { 
    file, 
    setFile, 
    trimRange, 
    setTrimRange, 
    isProcessing, 
    startTrim, 
    clear 
  } = useAudioTrimmer();

  const handleDownload = () => {
    if (file?.result) {
       saveAs(file.result, `trimmed_${file.file.name}`);
    }
  };

  const formatTime = (time: number) => {
      const minutes = Math.floor(time / 60);
      const seconds = Math.floor(time % 60);
      const ms = Math.floor((time % 1) * 100);
      return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-8">
      {!file ? (
         <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
            <DropZone 
               onFilesAdded={(files) => {
                   if (files.length > 0) setFile(files[0]);
               }} 
               disabled={isProcessing} 
            />
            <p className="text-center text-xs text-text-muted mt-2">Single file mode. Supports MP3, WAV, OGG.</p>
         </div>
      ) : (
         <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold truncate max-w-md" title={file.file.name}>{file.file.name}</h3>
                <Button variant="ghost" size="sm" onClick={clear}>Change File</Button>
            </div>

            <WaveformEditor 
               file={file.file} 
               onRangeChange={(start, end) => setTrimRange({ start, end })} 
            />

            <div className="bg-card p-6 rounded-2xl border border-card-border space-y-6">
                <div className="flex gap-4 items-end justify-center">
                    <div className="text-center">
                        <label className="text-xs text-text-muted uppercase font-bold tracking-wider">Start Time</label>
                        <div className="text-2xl font-mono text-primary bg-background/50 px-4 py-2 rounded-lg border border-card-border mt-1 min-w-[120px]">
                            {formatTime(trimRange.start)}
                        </div>
                    </div>
                    <div className="text-text-muted pb-4">-</div>
                    <div className="text-center">
                        <label className="text-xs text-text-muted uppercase font-bold tracking-wider">End Time</label>
                        <div className="text-2xl font-mono text-primary bg-background/50 px-4 py-2 rounded-lg border border-card-border mt-1 min-w-[120px]">
                            {formatTime(trimRange.end)}
                        </div>
                    </div>
                </div>

                <div className="flex justify-center pt-4 border-t border-card-border">
                   {file.status === 'completed' ? (
                       <Button onClick={handleDownload} className="animate-fade-in w-full md:w-auto min-w-[200px]" variant="primary">
                           Download Trimmed Audio ({formatTime(trimRange.end - trimRange.start)})
                       </Button>
                   ) : (
                       <Button 
                          onClick={startTrim} 
                          isLoading={file.status === 'processing'}
                          className="w-full md:w-auto min-w-[200px]"
                       >
                          {file.status === 'processing' ? 'Processing...' : 'Trim Audio'}
                       </Button>
                   )}
                </div>
                {file.status === 'error' && (
                    <p className="text-red-500 text-center text-sm">{file.error}</p>
                )}
            </div>
         </div>
      )}
    </div>
  );
}
