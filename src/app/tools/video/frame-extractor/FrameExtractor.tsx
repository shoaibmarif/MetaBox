"use client";
import React, { useState, useRef } from 'react';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';
import JSZip from 'jszip';
import clsx from 'clsx';

export function FrameExtractor() {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  
  // Settings
  const [mode, setMode] = useState<'single' | 'interval'>('single');
  const [second, setSecond] = useState(1);
  const [interval, setIntervalVal] = useState(5); // every 5 seconds
  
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

  const handleExtract = async () => {
    if (!file) return;
    setIsProcessing(true);
    setProgress(0);

    const ffmpeg = ffmpegRef.current;
    await loadFFmpeg();

    ffmpeg.on('progress', ({ progress }) => setProgress(Math.round(progress * 100)));

    const inputName = 'input_video';
    await ffmpeg.writeFile(inputName, await fetchFile(file));

    if (mode === 'single') {
        const outputName = 'frame.png';
        // -ss before -i for fast seeking
        await ffmpeg.exec(['-ss', second.toString(), '-i', inputName, '-vframes', '1', '-q:v', '2', '-y', outputName]);
        
        const data = await ffmpeg.readFile(outputName);
        const blob = new Blob([new Uint8Array(data as any)], { type: 'image/png' });
        saveAs(blob, `frame-at-${second}s.png`);
    } else {
        // Interval extraction
        // -vf fps=1/interval
        const outputPattern = 'thumb%03d.png';
        await ffmpeg.exec(['-i', inputName, '-vf', `fps=1/${interval}`, '-y', outputPattern]);

        // Gather all generated files
        const zip = new JSZip();
        // Since we don't know exactly how many files were created, we try to read until failure
        for (let i = 1; i < 1000; i++) {
            const fileName = `thumb${String(i).padStart(3, '0')}.png`;
            try {
                const data = await ffmpeg.readFile(fileName);
                zip.file(fileName, data);
            } catch (e) {
                break; // No more files
            }
        }

        const zipBlob = await zip.generateAsync({ type: 'blob' });
        saveAs(zipBlob, `frames-${file.name.split('.')[0]}.zip`);
    }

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
                      <p className="text-xs font-bold text-text-muted">Precision Frame Extraction Hooked</p>
                   </div>
                   <button onClick={() => setFile(null)} className="text-[10px] font-black text-red-500 uppercase tracking-widest hover:underline">Change</button>
                </div>

                <div className="space-y-8">
                   <div className="flex bg-background p-1 rounded-2xl border border-card-border max-w-sm mx-auto">
                      <button 
                         onClick={() => setMode('single')}
                         className={clsx("flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all", mode === 'single' ? "bg-primary text-background shadow-lg shadow-primary/20" : "text-text-muted hover:text-foreground")}
                      >
                         Single Frame
                      </button>
                      <button 
                         onClick={() => setMode('interval')}
                         className={clsx("flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all", mode === 'interval' ? "bg-primary text-background shadow-lg shadow-primary/20" : "text-text-muted hover:text-foreground")}
                      >
                         Every N Seconds
                      </button>
                   </div>

                   {mode === 'single' ? (
                      <div className="space-y-4 max-w-md mx-auto">
                         <div className="flex justify-between items-center ml-1">
                            <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Timestamp (Seconds)</label>
                            <span className="text-[10px] font-black text-foreground">{second}s</span>
                         </div>
                         <input type="number" value={second} onChange={(e) => setSecond(Number(e.target.value))} className="w-full bg-background border border-card-border p-4 rounded-xl text-xs font-bold outline-none focus:border-primary" />
                      </div>
                   ) : (
                      <div className="space-y-4 max-w-md mx-auto">
                         <div className="flex justify-between items-center ml-1">
                            <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Extract Every</label>
                            <span className="text-[10px] font-black text-foreground">{interval}s</span>
                         </div>
                         <input type="range" min="1" max="60" value={interval} onChange={(e) => setIntervalVal(Number(e.target.value))} className="w-full accent-primary" />
                         <p className="text-[8px] font-bold text-center text-text-muted italic">A frame will be extracted every {interval} seconds of the video duration.</p>
                      </div>
                   )}
                </div>

                {isProcessing && (
                   <div className="space-y-2">
                      <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                         <span className="text-primary">Scanning Timeline...</span>
                         <span className="text-foreground">{progress}%</span>
                      </div>
                      <div className="h-2 bg-background border border-card-border rounded-full overflow-hidden">
                         <div className="h-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }} />
                      </div>
                   </div>
                )}

                <div className="pt-4">
                   <Button 
                      onClick={handleExtract} 
                      variant="primary" 
                      className="w-full py-6 text-sm uppercase font-black"
                      disabled={isProcessing}
                   >
                      {isProcessing ? 'Hunting Frames...' : mode === 'single' ? 'Extract Specific Frame' : 'Extract All Frames to ZIP'}
                   </Button>
                </div>
             </div>
          )}
       </div>
    </div>
  );
}
