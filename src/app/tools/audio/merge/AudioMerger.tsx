"use client";
import React, { useState, useRef } from 'react';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';
import clsx from 'clsx';

type MergeItem = {
    id: string;
    file: File;
};

export function AudioMerger() {
  const [items, setItems] = useState<MergeItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [format, setFormat] = useState<'mp3' | 'wav'>('mp3');
  
  const ffmpegRef = useRef(new FFmpeg());

  const handleFilesAdded = (files: File[]) => {
    const newItems = files.map(f => ({ id: Math.random().toString(36).substr(2,9), file: f }));
    setItems(prev => [...prev, ...newItems]);
  };

  const loadFFmpeg = async () => {
    if (ffmpegRef.current.loaded) return;
    const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.10/dist/umd';
    await ffmpegRef.current.load({
      coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
      wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
    });
  };

  const handleMerge = async () => {
    if (items.length < 2) return;
    setIsProcessing(true);
    setProgress(0);

    const ffmpeg = ffmpegRef.current;
    await loadFFmpeg();

    ffmpeg.on('progress', ({ progress }) => setProgress(Math.round(progress * 100)));

    const inputNames: string[] = [];
    const filterParts: string[] = [];

    for (let i = 0; i < items.length; i++) {
        const name = `input${i}.${items[i].file.name.split('.').pop()}`;
        await ffmpeg.writeFile(name, await fetchFile(items[i].file));
        inputNames.push(name);
        filterParts.push(`[${i}:0]`);
    }

    const outputName = `merged.${format}`;
    
    // Command to concat: ffmpeg -i 1 -i 2 -filter_complex "[0:0][1:0]concat=n=2:v=0:a=1[out]" -map "[out]" output
    const args = inputNames.flatMap(n => ['-i', n]);
    args.push('-filter_complex', `${filterParts.join('')}concat=n=${items.length}:v=0:a=1[out]`, '-map', '[out]', '-y', outputName);

    await ffmpeg.exec(args);

    const data = await ffmpeg.readFile(outputName);
    const blob = new Blob([new Uint8Array(data as any)], { type: `audio/${format}` });
    saveAs(blob, `merged-audio.${format}`);

    setIsProcessing(false);
    setProgress(0);
  };

  const moveItem = (id: string, dir: 'up' | 'down') => {
      const idx = items.findIndex(i => i.id === id);
      if ((dir === 'up' && idx === 0) || (dir === 'down' && idx === items.length - 1)) return;
      
      const newItems = [...items];
      const target = dir === 'up' ? idx - 1 : idx + 1;
      [newItems[idx], newItems[target]] = [newItems[target], newItems[idx]];
      setItems(newItems);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in max-w-6xl mx-auto">
       <div className="lg:col-span-2 space-y-6">
          <div className="bg-card p-10 rounded-[40px] border border-card-border shadow-2xl min-h-[500px] flex flex-col">
             <div className="flex items-center justify-between mb-8">
                <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Tracks to Merge ({items.length})</span>
                {items.length > 0 && (
                    <button onClick={() => setItems([])} className="text-[10px] font-black text-red-500 uppercase tracking-widest hover:underline">Clear Queue</button>
                )}
             </div>

             {items.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center border-4 border-dashed border-card-border/50 rounded-[32px] p-12">
                   <DropZone onFilesAdded={handleFilesAdded} className="border-none bg-transparent" />
                </div>
             ) : (
                <div className="flex-1 space-y-3 overflow-y-auto max-h-[500px] pr-2 custom-scrollbar">
                   {items.map((item, idx) => (
                      <div key={item.id} className="bg-background/50 border border-card-border p-5 rounded-2xl flex items-center justify-between group">
                         <div className="flex items-center gap-5 flex-1 overflow-hidden">
                            <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-[10px] font-black text-primary">{idx + 1}</span>
                            <div className="flex-1 overflow-hidden">
                               <p className="text-sm font-bold text-foreground truncate">{item.file.name}</p>
                               <p className="text-[10px] text-text-muted font-bold">{(item.file.size / (1024 * 1024)).toFixed(2)} MB</p>
                            </div>
                         </div>
                         <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all">
                             <button onClick={() => moveItem(item.id, 'up')} className="p-2 hover:text-primary transition-colors"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 15l-6-6-6 6"/></svg></button>
                             <button onClick={() => moveItem(item.id, 'down')} className="p-2 hover:text-primary transition-colors"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 9l6 6 6-6"/></svg></button>
                             <button onClick={() => setItems(items.filter(i => i.id !== item.id))} className="p-2 hover:text-red-500 transition-colors ml-2"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg></button>
                         </div>
                      </div>
                   ))}
                   <div className="pt-4">
                      <DropZone onFilesAdded={handleFilesAdded} className="py-8 border-dashed bg-background/30" />
                   </div>
                </div>
             )}
          </div>
       </div>

       <div className="space-y-6">
          <div className="bg-card p-8 rounded-[40px] border border-card-border shadow-2xl space-y-8 sticky top-24">
             <div className="space-y-6 text-center lg:text-left">
                <div className="space-y-4">
                   <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Output Format</label>
                   <div className="grid grid-cols-2 gap-2">
                      {['mp3', 'wav'].map(f => (
                         <button 
                            key={f}
                            onClick={() => setFormat(f as any)}
                            className={clsx(
                               "py-3 rounded-xl border text-[10px] font-black uppercase tracking-widest transition-all",
                               format === f ? "bg-primary border-primary text-background" : "bg-background border-card-border text-text-muted hover:border-primary"
                            )}
                         >
                            {f}
                         </button>
                      ))}
                   </div>
                </div>

                {isProcessing && (
                   <div className="space-y-2">
                      <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                         <span className="text-primary">Merging Waves...</span>
                         <span className="text-foreground">{progress}%</span>
                      </div>
                      <div className="h-2 bg-background border border-card-border rounded-full overflow-hidden shadow-inner">
                         <div className="h-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }} />
                      </div>
                   </div>
                )}
             </div>

             <div className="pt-6">
                <Button 
                   onClick={handleMerge} 
                   variant="primary" 
                   className="w-full py-6 text-sm uppercase font-black" 
                   disabled={isProcessing || items.length < 2}
                >
                   {items.length < 2 ? 'Add 2+ Tracks' : isProcessing ? 'Processing...' : 'Merge Tracks Now'}
                </Button>
                <div className="mt-6 p-4 bg-primary/5 rounded-2xl border border-primary/20">
                   <p className="text-[10px] font-medium text-text-muted leading-relaxed text-center">
                    <span className="text-primary font-black">Warning:</span> Ensure all tracks have similar sample rates for best results.
                   </p>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
}
