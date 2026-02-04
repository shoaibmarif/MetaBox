"use client";
import React, { useState, useRef } from 'react';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';
import clsx from 'clsx';

export function StereoConverter() {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [targetMode, setTargetMode] = useState<'mono' | 'stereo'>('mono');
  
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

  const handleConvert = async () => {
    if (!file) return;
    setIsProcessing(true);
    setProgress(0);

    const ffmpeg = ffmpegRef.current;
    await loadFFmpeg();

    ffmpeg.on('progress', ({ progress }) => setProgress(Math.round(progress * 100)));

    const inputName = 'input_audio';
    const outputName = `channel-${targetMode}-${file.name}`;
    await ffmpeg.writeFile(inputName, await fetchFile(file));

    // Command: -ac 1 (mono) or -ac 2 (stereo)
    const acValue = targetMode === 'mono' ? '1' : '2';
    await ffmpeg.exec(['-i', inputName, '-ac', acValue, '-y', outputName]);

    const data = await ffmpeg.readFile(outputName);
    const blob = new Blob([data], { type: file.type });
    saveAs(blob, outputName);

    setIsProcessing(false);
    setProgress(0);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
       <div className="bg-card p-10 rounded-[40px] border border-card-border shadow-2xl space-y-8 text-center lg:text-left">
          {!file ? (
             <DropZone onFilesAdded={handleFilesAdded} />
          ) : (
             <div className="space-y-8">
                <div className="flex items-center gap-6 p-6 bg-background/50 border border-card-border rounded-3xl">
                   <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 1 10 10"/><path d="M12 22a10 10 0 0 1-10-10"/></svg>
                   </div>
                   <div className="flex-1 overflow-hidden">
                      <h4 className="text-lg font-black text-foreground truncate">{file.name}</h4>
                      <p className="text-xs font-bold text-text-muted">Audio Channel Mapping Engine Ready</p>
                   </div>
                   <button onClick={() => setFile(null)} className="text-[10px] font-black text-red-500 uppercase tracking-widest hover:underline">Remove</button>
                </div>

                <div className="space-y-6">
                   <div className="space-y-4">
                      <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Target Channel Layout</label>
                      <div className="grid grid-cols-2 gap-4">
                         <button 
                            onClick={() => setTargetMode('mono')}
                            className={clsx(
                               "flex flex-col items-center gap-3 p-6 rounded-3xl border transition-all",
                               targetMode === 'mono' ? "bg-primary/10 border-primary text-primary shadow-lg" : "bg-background border-card-border text-text-muted hover:border-primary"
                            )}
                         >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20V4M12 20l-4-4M12 20l4-4M12 4l-4 4M12 4l4 4"/></svg>
                            <span className="text-xs font-black uppercase tracking-widest">To Mono (1 Ch)</span>
                         </button>
                         <button 
                            onClick={() => setTargetMode('stereo')}
                            className={clsx(
                               "flex flex-col items-center gap-3 p-6 rounded-3xl border transition-all",
                               targetMode === 'stereo' ? "bg-primary/10 border-primary text-primary shadow-lg" : "bg-background border-card-border text-text-muted hover:border-primary"
                            )}
                         >
                            <div className="flex gap-1">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20V4M12 20l-4-4M12 20l4-4M12 4l-4 4M12 4l4 4"/></svg>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20V4M12 20l-4-4M12 20l4-4M12 4l-4 4M12 4l4 4"/></svg>
                            </div>
                            <span className="text-xs font-black uppercase tracking-widest">To Stereo (2 Ch)</span>
                         </button>
                      </div>
                   </div>

                   {isProcessing && (
                      <div className="space-y-2 text-left">
                         <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                            <span className="text-primary">Remapping Channels...</span>
                            <span className="text-foreground">{progress}%</span>
                         </div>
                         <div className="h-2 bg-background border border-card-border rounded-full overflow-hidden">
                            <div className="h-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }} />
                         </div>
                      </div>
                   )}

                   <div className="pt-4">
                      <Button 
                         onClick={handleConvert} 
                         variant="primary" 
                         className="w-full py-6 text-sm uppercase font-black"
                         disabled={isProcessing}
                      >
                         {isProcessing ? 'Processing...' : 'Run Transformation'}
                      </Button>
                   </div>
                </div>
             </div>
          )}
       </div>
    </div>
  );
}
