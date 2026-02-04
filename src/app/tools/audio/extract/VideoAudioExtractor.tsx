"use client";
import React, { useState, useRef } from 'react';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';
import clsx from 'clsx';

export function VideoAudioExtractor() {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [format, setFormat] = useState<'mp3' | 'wav' | 'aac'>('mp3');
  
  const ffmpegRef = useRef(new FFmpeg());

  const handleFilesAdded = (files: File[]) => {
    if (files.length > 0) setFile(files[0]);
  };

  const loadFFmpeg = async () => {
    const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.10/dist/umd';
    const ffmpeg = ffmpegRef.current;
    if (ffmpeg.loaded) return;

    await ffmpeg.load({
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

    ffmpeg.on('progress', ({ progress }) => {
      setProgress(Math.round(progress * 100));
    });

    const inputName = 'input_video';
    const outputName = `output.${format}`;

    await ffmpeg.writeFile(inputName, await fetchFile(file));

    // Command to extract audio
    // -i input -vn (no video) -acodec ... output
    if(format === 'mp3') {
        await ffmpeg.exec(['-i', inputName, '-vn', '-ab', '192k', '-ar', '44100', '-y', outputName]);
    } else {
        await ffmpeg.exec(['-i', inputName, '-vn', '-y', outputName]);
    }

    const data = await ffmpeg.readFile(outputName);
    const blob = new Blob([data], { type: `audio/${format}` });
    saveAs(blob, `${file.name.split('.')[0]}.${format}`);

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
                      <p className="text-xs font-bold text-text-muted">{(file.size / (1024 * 1024)).toFixed(2)} MB • Ready to Extract</p>
                   </div>
                   <button onClick={() => setFile(null)} className="text-[10px] font-black text-red-500 uppercase tracking-widest hover:underline">Remove</button>
                </div>

                <div className="space-y-6">
                   <div className="space-y-4">
                      <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Target Format</label>
                      <div className="grid grid-cols-3 gap-3">
                         {['mp3', 'wav', 'aac'].map(f => (
                            <button 
                               key={f}
                               onClick={() => setFormat(f as any)}
                               className={clsx(
                                  "py-4 rounded-2xl border text-[10px] font-black uppercase tracking-widest transition-all",
                                  format === f ? "bg-primary border-primary text-background shadow-lg shadow-primary/20" : "bg-background border-card-border text-text-muted hover:border-primary"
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
                            <span className="text-primary">Extracting Pulse...</span>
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
                         {isProcessing ? 'Working...' : 'Extract Audio Track'}
                      </Button>
                   </div>
                </div>
             </div>
          )}
       </div>

       <div className="p-8 bg-primary/5 border border-primary/20 rounded-3xl flex items-start gap-4">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0 text-sm">💡</div>
          <p className="text-[11px] font-medium text-text-muted leading-relaxed">
             <span className="font-bold text-foreground">Pro Tip:</span> Extraction is done 100% locally in your browser. Large video files (200MB+) might take a minute depending on your CPU speed. We recommend <span className="text-primary font-bold">MP3</span> for small file sizes and <span className="text-primary font-bold">WAV</span> for lossless quality.
          </p>
       </div>
    </div>
  );
}
