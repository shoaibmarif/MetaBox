"use client";
import React, { useState, useRef } from 'react';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';
import clsx from 'clsx';

export function VideoMuteResize() {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  
  // Settings
  const [mute, setMute] = useState(false);
  const [resolution, setResolution] = useState<'original' | '1080p' | '720p' | '480p'>('original');
  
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
    const outputName = `processed-${file.name}`;
    await ffmpeg.writeFile(inputName, await fetchFile(file));

    // Construct Command
    // -an for mute
    // -vf scale=... for resize
    const args = ['-i', inputName];
    
    if (mute) args.push('-an');
    
    if (resolution !== 'original') {
        let scale = '-1:-1';
        if (resolution === '1080p') scale = '1920:1080';
        else if (resolution === '720p') scale = '1280:720';
        else if (resolution === '480p') scale = '854:480';
        
        args.push('-vf', `scale=${scale}:force_original_aspect_ratio=decrease,pad=${scale.replace(':', ':')}:(ow-iw)/2:(oh-ih)/2`);
    }

    args.push('-c:v', 'libx264', '-crf', '23', '-preset', 'fast', '-y', outputName);

    await ffmpeg.exec(args);

    const data = await ffmpeg.readFile(outputName);
    const blob = new Blob([new Uint8Array(data as any)], { type: 'video/mp4' });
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
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
                   </div>
                   <div className="flex-1 overflow-hidden">
                      <h4 className="text-lg font-black text-foreground truncate">{file.name}</h4>
                      <p className="text-xs font-bold text-text-muted">Video Optimization Engine Ready</p>
                   </div>
                   <button onClick={() => setFile(null)} className="text-[10px] font-black text-red-500 uppercase tracking-widest hover:underline">Change</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-4">
                      <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Audio Settings</label>
                      <button 
                         onClick={() => setMute(!mute)}
                         className={clsx(
                            "w-full flex items-center justify-between p-6 rounded-3xl border transition-all",
                            mute ? "bg-red-500/10 border-red-500 text-red-500" : "bg-background border-card-border text-foreground hover:border-primary"
                         )}
                      >
                         <span className="text-xs font-black uppercase tracking-widest">Mute Video</span>
                         <div className={clsx("w-6 h-6 rounded-full border-2 flex items-center justify-center", mute ? "border-red-500" : "border-card-border")}>
                            {mute && <div className="w-2.5 h-2.5 bg-red-500 rounded-full" />}
                         </div>
                      </button>
                   </div>

                   <div className="space-y-4">
                      <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Target Resolution</label>
                      <div className="grid grid-cols-2 gap-2">
                         {['original', '1080p', '720p', '480p'].map(res => (
                            <button 
                               key={res}
                               onClick={() => setResolution(res as any)}
                               className={clsx(
                                  "py-3 rounded-xl border text-[10px] font-black uppercase tracking-widest transition-all",
                                  resolution === res ? "bg-primary border-primary text-background" : "bg-background border-card-border text-text-muted hover:border-primary"
                               )}
                            >
                               {res}
                            </button>
                         ))}
                      </div>
                   </div>
                </div>

                {isProcessing && (
                   <div className="space-y-2">
                      <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                         <span className="text-primary">Recoding Video...</span>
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
                      {isProcessing ? 'Crunching Frames...' : 'Process Video'}
                   </Button>
                </div>
             </div>
          )}
       </div>
    </div>
  );
}
