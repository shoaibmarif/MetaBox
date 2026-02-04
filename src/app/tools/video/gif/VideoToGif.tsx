"use client";
import React, { useState, useRef } from 'react';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';
import clsx from 'clsx';

export function VideoToGif() {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  
  // Settings
  const [fps, setFps] = useState(15);
  const [width, setWidth] = useState(480);
  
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

    const inputName = 'input_video';
    const outputName = `animated-${file.name.split('.')[0]}.gif`;
    await ffmpeg.writeFile(inputName, await fetchFile(file));

    // High Quality GIF Generation Strategy:
    // 1. Generate palette
    // 2. Use palette to generate GIF
    const paletteName = 'palette.png';
    const filters = `fps=${fps},scale=${width}:-1:flags=lanczos`;

    // Step 1: Palette
    await ffmpeg.exec(['-i', inputName, '-vf', `${filters},palettegen`, '-y', paletteName]);

    // Step 2: GIF
    await ffmpeg.exec([
        '-i', inputName, 
        '-i', paletteName, 
        '-filter_complex', `${filters}[x];[x][1:v]paletteuse`, 
        '-y', outputName
    ]);

    const data = await ffmpeg.readFile(outputName);
    const blob = new Blob([new Uint8Array(data as any)], { type: 'image/gif' });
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
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
                   </div>
                   <div className="flex-1 overflow-hidden">
                      <h4 className="text-lg font-black text-foreground truncate">{file.name}</h4>
                      <p className="text-xs font-bold text-text-muted">High-Quality GIF Engine Ready</p>
                   </div>
                   <button onClick={() => setFile(null)} className="text-[10px] font-black text-red-500 uppercase tracking-widest hover:underline">Change</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-4">
                      <div className="flex justify-between items-center ml-1">
                         <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Frames Per Second</label>
                         <span className="text-[10px] font-black text-foreground">{fps} FPS</span>
                      </div>
                      <input type="range" min="5" max="30" step="1" value={fps} onChange={(e) => setFps(Number(e.target.value))} className="w-full accent-primary" />
                      <p className="text-[8px] font-bold text-text-muted italic text-right">Higher FPS = Smoother but Larger File</p>
                   </div>

                   <div className="space-y-4">
                      <div className="flex justify-between items-center ml-1">
                         <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Target Width</label>
                         <span className="text-[10px] font-black text-foreground">{width}px</span>
                      </div>
                      <select 
                         value={width} 
                         onChange={(e) => setWidth(Number(e.target.value))}
                         className="w-full bg-background border border-card-border p-4 rounded-xl text-xs font-bold outline-none focus:border-primary"
                      >
                         <option value={800}>Large (800px)</option>
                         <option value={480}>Medium (480px)</option>
                         <option value={320}>Small (320px)</option>
                         <option value={150}>Thumbnail (150px)</option>
                      </select>
                   </div>
                </div>

                {isProcessing && (
                   <div className="space-y-2">
                      <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                         <span className="text-primary">Generating Palette & Frames...</span>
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
                      {isProcessing ? 'Optimizing Colors...' : 'Generate GIF'}
                   </Button>
                </div>
             </div>
          )}
       </div>
    </div>
  );
}
