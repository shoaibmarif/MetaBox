"use client";
import React, { useState, useRef } from 'react';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';
import clsx from 'clsx';

type Preset = {
    id: string;
    name: string;
    label: string;
    limitMB?: number;
    args: string[];
    description: string;
    bg: string;
};

const PRESETS: Preset[] = [
    { 
        id: 'discord', 
        name: 'Discord Basic', 
        label: '8MB Limit', 
        limitMB: 8, 
        args: ['-c:v', 'libx264', '-crf', '28', '-b:v', '1M', '-preset', 'faster', '-c:a', 'aac', '-b:a', '128k'],
        description: 'Optimized for the standard Discord upload limit.',
        bg: 'bg-[#5865F2]'
    },
    { 
        id: 'twitter', 
        name: 'Twitter / X', 
        label: 'Optimized', 
        limitMB: 0,
        args: ['-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-level:v', '4.2', '-c:a', 'aac', '-b:a', '128k'],
        description: 'Meets X requirements for high-quality playback.',
        bg: 'bg-black'
    },
    { 
        id: 'whatsapp', 
        name: 'WhatsApp', 
        label: 'Compact', 
        limitMB: 16,
        args: ['-c:v', 'libx264', '-crf', '32', '-preset', 'veryfast', '-c:a', 'aac', '-b:a', '64k', '-fs', '16M'],
        description: 'Aggressive compression for fast mobile sharing.',
        bg: 'bg-[#25D366]'
    },
    { 
        id: 'instagram', 
        name: 'Instagram', 
        label: 'Social', 
        limitMB: 0,
        args: ['-c:v', 'libx264', '-crf', '23', '-vf', 'scale=1080:1080:force_original_aspect_ratio=increase,crop=1080:1080', '-c:a', 'aac'],
        description: 'Square crop 1080x1080 for Instagram feed.',
        bg: 'bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]'
    }
];

export function VideoPresets() {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activePreset, setActivePreset] = useState<Preset>(PRESETS[0]);
  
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
    const outputName = `optimized-${activePreset.id}-${file.name}`;
    await ffmpeg.writeFile(inputName, await fetchFile(file));

    const finalArgs = ['-i', inputName, ...activePreset.args, '-y', outputName];
    await ffmpeg.exec(finalArgs);

    const data = await ffmpeg.readFile(outputName);
    const blob = new Blob([new Uint8Array(data as any)], { type: 'video/mp4' });
    saveAs(blob, outputName);

    setIsProcessing(false);
    setProgress(0);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
             <div className="bg-card p-10 rounded-[40px] border border-card-border shadow-2xl space-y-8 h-full">
                {!file ? (
                   <DropZone onFilesAdded={handleFilesAdded} />
                ) : (
                   <div className="space-y-6">
                      <div className="p-6 bg-background rounded-3xl border border-card-border flex flex-col items-center text-center">
                         <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7.5 15.5L4 12l3.5-3.5M16.5 15.5L20 12l-3.5-3.5M12 4v16"/></svg>
                         </div>
                         <h4 className="text-sm font-black text-foreground truncate w-full">{file.name}</h4>
                         <p className="text-[10px] font-bold text-text-muted mt-1 uppercase tracking-widest">{(file.size / (1024*1024)).toFixed(2)} MB</p>
                         <button onClick={() => setFile(null)} className="mt-4 text-[10px] font-black text-red-500 uppercase hover:underline">Change File</button>
                      </div>

                      {isProcessing && (
                        <div className="space-y-2">
                            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                                <span className="text-primary">Applying {activePreset.name} Preset...</span>
                                <span className="text-foreground">{progress}%</span>
                            </div>
                            <div className="h-1.5 bg-background rounded-full overflow-hidden">
                                <div className="h-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }} />
                            </div>
                        </div>
                      )}

                      <Button 
                         onClick={handleProcess} 
                         variant="primary" 
                         className="w-full py-6 text-sm uppercase font-black"
                         disabled={isProcessing}
                      >
                         {isProcessing ? 'Optimizing...' : 'Start Optimization'}
                      </Button>
                   </div>
                )}
             </div>
          </div>

          <div className="lg:col-span-2">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {PRESETS.map(preset => (
                   <button 
                      key={preset.id}
                      onClick={() => setActivePreset(preset)}
                      className={clsx(
                         "p-8 rounded-[40px] border-2 text-left transition-all duration-300 hover:scale-[1.02]",
                         activePreset.id === preset.id ? "bg-card border-primary ring-4 ring-primary/10 shadow-2xl" : "bg-card/50 border-card-border opacity-70 hover:opacity-100 shadow-xl"
                      )}
                   >
                      <div className="flex justify-between items-start mb-6">
                         <div className={clsx("px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest text-white shadow-xl", preset.bg)}>
                            {preset.id}
                         </div>
                         {preset.limitMB && (
                            <span className="text-[10px] font-bold text-text-muted">Max: {preset.limitMB}MB</span>
                         )}
                      </div>
                      <h4 className="text-2xl font-black text-foreground mb-2">{preset.name}</h4>
                      <p className="text-xs font-medium text-text-muted leading-relaxed line-clamp-2">{preset.description}</p>
                   </button>
                ))}
             </div>
          </div>
       </div>
    </div>
  );
}
