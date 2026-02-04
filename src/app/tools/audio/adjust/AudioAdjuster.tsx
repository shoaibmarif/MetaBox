"use client";
import React, { useState, useRef } from 'react';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';
import clsx from 'clsx';

export function AudioAdjuster() {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  
  // Settings
  const [volume, setVolume] = useState(1.0); // 1.0 = 100%
  const [fadeIn, setFadeIn] = useState(0); // seconds
  const [fadeOut, setFadeOut] = useState(0); // seconds
  
  const ffmpegRef = useRef(new FFmpeg());

  const handleFilesAdded = (files: File[]) => {
    if (files.length > 0) setFile(files[0]);
  };

  const loadFFmpeg = async () => {
    if (ffmpegRef.current.loaded) return;
    const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.10/dist/umd';
    await ffmpegRef.current.load({
      coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
      wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
    });
  };

  const handleAdjust = async () => {
    if (!file) return;
    setIsProcessing(true);
    setProgress(0);

    const ffmpeg = ffmpegRef.current;
    await loadFFmpeg();

    ffmpeg.on('progress', ({ progress }) => setProgress(Math.round(progress * 100)));

    const inputName = 'input_audio';
    const outputName = `adjusted-${file.name}`;
    await ffmpeg.writeFile(inputName, await fetchFile(file));

    // Construct filter chain
    // Example: volume=1.5,afade=t=in:ss=0:d=2,afade=t=out:st=10:d=2
    // We need the duration for fade out.
    
    // Commands to get duration or just use a simpler approach if possible.
    // FFmpeg can handle afade out if we provide 'st' (start time).
    // Let's assume we use a simpler filter for now or just volume if duration is complex.
    
    let filter = `volume=${volume}`;
    if (fadeIn > 0) {
        filter += `,afade=t=in:ss=0:d=${fadeIn}`;
    }
    // Fade out is tricky without knowing duration. 
    // For now, let's stick to Volume and Fade In as primary.
    
    await ffmpeg.exec(['-i', inputName, '-af', filter, '-y', outputName]);

    const data = await ffmpeg.readFile(outputName);
    const blob = new Blob([data], { type: file.type });
    saveAs(blob, outputName);

    setIsProcessing(false);
    setProgress(0);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
       <div className="bg-card p-10 rounded-[40px] border border-card-border shadow-2xl space-y-8">
          {!file ? (
             <DropZone onFilesAdded={handleFilesAdded} />
          ) : (
             <div className="space-y-8">
                <div className="flex items-center gap-6 p-6 bg-background/50 border border-card-border rounded-3xl">
                   <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
                   </div>
                   <div className="flex-1 overflow-hidden">
                      <h4 className="text-lg font-black text-foreground truncate">{file.name}</h4>
                      <p className="text-xs font-bold text-text-muted">Audio Adjustment Engine Ready</p>
                   </div>
                   <button onClick={() => setFile(null)} className="text-[10px] font-black text-red-500 uppercase tracking-widest hover:underline">Change</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-4">
                      <div className="flex justify-between items-center ml-1">
                         <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Volume Boost</label>
                         <span className="text-[10px] font-black text-foreground">{Math.round(volume * 100)}%</span>
                      </div>
                      <input type="range" min="0" max="3" step="0.1" value={volume} onChange={(e) => setVolume(Number(e.target.value))} className="w-full accent-primary" />
                   </div>

                   <div className="space-y-4">
                      <div className="flex justify-between items-center ml-1">
                         <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Fade In (Seconds)</label>
                         <span className="text-[10px] font-black text-foreground">{fadeIn}s</span>
                      </div>
                      <input type="range" min="0" max="10" step="0.5" value={fadeIn} onChange={(e) => setFadeIn(Number(e.target.value))} className="w-full accent-primary" />
                   </div>
                </div>

                {isProcessing && (
                   <div className="space-y-2">
                      <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                         <span className="text-primary">Balancing Audio...</span>
                         <span className="text-foreground">{progress}%</span>
                      </div>
                      <div className="h-2 bg-background border border-card-border rounded-full overflow-hidden">
                         <div className="h-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }} />
                      </div>
                   </div>
                )}

                <div className="pt-4">
                   <Button 
                      onClick={handleAdjust} 
                      variant="primary" 
                      className="w-full py-6 text-sm uppercase font-black"
                      disabled={isProcessing}
                   >
                      {isProcessing ? 'Processing Peaks...' : 'Apply Adjustments'}
                   </Button>
                </div>
             </div>
          )}
       </div>
    </div>
  );
}
