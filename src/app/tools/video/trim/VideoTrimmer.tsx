"use client";
import React, { useRef, useState } from 'react';
import { useVideoTrimmer } from '@/hooks/useVideoTrimmer';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';

export function VideoTrimmer() {
  const { 
    file, 
    setFile, 
    trimRange, 
    setTrimRange, 
    isProcessing, 
    startTrim, 
    clear 
  } = useVideoTrimmer();

  const videoRef = useRef<HTMLVideoElement>(null);
  const [duration, setDuration] = useState(0);

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
        const dur = videoRef.current.duration;
        setDuration(dur);
        setTrimRange({ start: 0, end: dur });
    }
  };

  const handleDownload = () => {
    if (file?.result) {
       saveAs(file.result, `trimmed_${file.file.name}`);
    }
  };

  const formatTime = (time: number) => {
      const minutes = Math.floor(time / 60);
      const seconds = Math.floor(time % 60);
      return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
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
            <p className="text-center text-xs text-text-muted mt-2">Single file mode. Supports MP4, WebM (Preview limited by browser support).</p>
         </div>
      ) : (
         <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold truncate max-w-md" title={file.file.name}>{file.file.name}</h3>
                <Button variant="ghost" onClick={clear}>Change File</Button>
            </div>

            {/* Video Preview */}
            <div className="bg-black rounded-xl overflow-hidden aspect-video flex items-center justify-center border border-card-border">
                <video 
                   ref={videoRef}
                   src={URL.createObjectURL(file.file)}
                   className="max-h-[400px] w-full"
                   controls
                   onLoadedMetadata={handleLoadedMetadata}
                />
            </div>

            {/* Simple Range Inputs */}
             <div className="bg-card p-6 rounded-2xl border border-card-border space-y-6">
                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="text-xs text-text-muted uppercase font-bold tracking-wider mb-2 block">Start Time: {formatTime(trimRange.start)}</label>
                        <input 
                           type="range" 
                           min={0} 
                           max={duration} 
                           value={trimRange.start} 
                           step={0.1}
                           className="w-full h-2 bg-card-bg rounded-lg appearance-none cursor-pointer accent-primary"
                           onChange={(e) => {
                               const val = parseFloat(e.target.value);
                               if (val < trimRange.end) setTrimRange({ ...trimRange, start: val });
                           }}
                        />
                    </div>
                    <div>
                        <label className="text-xs text-text-muted uppercase font-bold tracking-wider mb-2 block">End Time: {formatTime(trimRange.end)}</label>
                        <input 
                           type="range" 
                           min={0} 
                           max={duration} 
                           value={trimRange.end} 
                           step={0.1}
                           className="w-full h-2 bg-card-bg rounded-lg appearance-none cursor-pointer accent-primary"
                           onChange={(e) => {
                               const val = parseFloat(e.target.value);
                               if (val > trimRange.start) setTrimRange({ ...trimRange, end: val });
                           }}
                        />
                    </div>
                </div>

                <div className="flex justify-center pt-4 border-t border-card-border">
                   {file.status === 'completed' ? (
                       <Button onClick={handleDownload} className="animate-fade-in w-full md:w-auto min-w-[200px]" variant="primary">
                           Download Trimmed Video
                       </Button>
                   ) : (
                       <Button 
                          onClick={startTrim} 
                          isLoading={file.status === 'processing'}
                          className="w-full md:w-auto min-w-[200px]"
                       >
                          {file.status === 'processing' ? 'Processing...' : 'Trim Video'}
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
