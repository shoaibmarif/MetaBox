"use client";
import React, { useState, useRef } from 'react';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';
import clsx from 'clsx';

export function AudioSpeedTool() {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [speed, setSpeed] = useState(1.0); // 0.5 to 2.0
  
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

  const handleProcess = async () => {
    if (!file) return;
    setIsProcessing(true);
    setProgress(0);

    const ffmpeg = ffmpegRef.current;
    await loadFFmpeg();

    ffmpeg.on('progress', ({ progress }) => setProgress(Math.round(progress * 100)));

    const inputName = 'input_audio';
    const outputName = `speed-${speed}x-${file.name}`;
    await ffmpeg.writeFile(inputName, await fetchFile(file));

    // atempo filter (0.5 to 2.0). 
    // To go faster than 2.0, you need to chain filters like: atempo=2.0,atempo=2.0 for 4.0x
    let filter = `atempo=${speed}`;
    if (speed > 2.0) {
        filter = `atempo=2.0,atempo=${speed / 2}`;
    } else if (speed < 0.5) {
        filter = `atempo=0.5,atempo=${speed / 0.5}`;
    }

    await ffmpeg.exec(['-i', inputName, '-filter:a', filter, '-y', outputName]);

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
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M2 12h20M7.5 7.5L16.5 16.5M16.5 7.5L7.5 16.5"/></svg>
                   </div>
                   <div className="flex-1 overflow-hidden">
                      <h4 className="text-lg font-black text-foreground truncate">{file.name}</h4>
                      <p className="text-xs font-bold text-text-muted">High-Fidelity Time Stretching Ready</p>
                   </div>
                   <button onClick={() => setFile(null)} className="text-[10px] font-black text-red-500 uppercase tracking-widest hover:underline">Change</button>
                </div>

                <div className="space-y-8">
                   <div className="space-y-4">
                      <div className="flex justify-between items-center ml-1">
                         <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Playback Speed</label>
                         <span className="text-2xl font-black text-foreground">{speed}x</span>
                      </div>
                      <input 
                        type="range" min="0.5" max="2.0" step="0.1" value={speed} 
                        onChange={(e) => setSpeed(Number(e.target.value))} 
                        className="w-full accent-primary h-2 bg-background border border-card-border rounded-lg appearance-none cursor-pointer" 
                      />
                      <div className="flex justify-between px-1">
                         <button onClick={() => setSpeed(0.5)} className="text-[10px] font-bold text-text-muted hover:text-primary transition-colors italic">Slower (0.5x)</button>
                         <button onClick={() => setSpeed(1.0)} className="text-[10px] font-black text-primary hover:scale-110 transition-transform">Normal (1.0x)</button>
                         <button onClick={() => setSpeed(2.0)} className="text-[10px] font-bold text-text-muted hover:text-primary transition-colors italic">Faster (2.0x)</button>
                      </div>
                   </div>

                   {isProcessing && (
                      <div className="space-y-2">
                         <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                            <span className="text-primary">Stretching Time...</span>
                            <span className="text-foreground">{progress}%</span>
                         </div>
                         <div className="h-2 bg-background border border-card-border rounded-full overflow-hidden">
                            <div className="h-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }} />
                         </div>
                      </div>
                   )}

                   <div className="pt-4">
                      <Button 
                         onClick={handleProcess} 
                         variant="primary" 
                         className="w-full py-6 text-sm uppercase font-black"
                         disabled={isProcessing}
                      >
                         {isProcessing ? 'Processing...' : 'Apply Tempo Shift'}
                      </Button>
                   </div>
                </div>
             </div>
          )}
       </div>
    </div>
  );
}
