"use client";
import React, { useState, useRef } from 'react';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';
import clsx from 'clsx';

export function AudioMetadataTool() {
  const [file, setFile] = useState<File | null>(null);
  const [metadata, setMetadata] = useState<Record<string, string> | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const ffmpegRef = useRef(new FFmpeg());

  const handleFilesAdded = async (files: File[]) => {
    if (files.length > 0) {
      const f = files[0];
      setFile(f);
      await getMetadata(f);
    }
  };

  const loadFFmpeg = async () => {
    if (ffmpegRef.current.loaded) return;
    const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.10/dist/umd';
    await ffmpegRef.current.load({
      coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
      wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
    });
  };

  const getMetadata = async (f: File) => {
    setIsProcessing(true);
    const ffmpeg = ffmpegRef.current;
    await loadFFmpeg();

    const inputName = 'input_audio';
    await ffmpeg.writeFile(inputName, await fetchFile(f));

    // We capture logs since FFmpeg output is usually on stderr
    const logs: string[] = [];
    ffmpeg.on('log', ({ message }) => logs.push(message));

    // Running a dummy command to trigger metadata printing
    await ffmpeg.exec(['-i', inputName]);

    // Simple parsing of logs for common metadata patterns
    const parsed: Record<string, string> = {};
    const relevantLogs = logs.filter(l => l.includes(': ') && !l.includes('ffmpeg version'));
    
    // Basic heuristics for parsing FFmpeg output
    relevantLogs.forEach(line => {
        const parts = line.split(':');
        if (parts.length >= 2) {
            const key = parts[0].trim().toLowerCase();
            const value = parts.slice(1).join(':').trim();
            if (key && value && !parsed[key]) {
                parsed[key] = value;
            }
        }
    });

    setMetadata(parsed);
    setIsProcessing(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
       <div className="bg-card p-10 rounded-[40px] border border-card-border shadow-2xl space-y-8">
          {!file ? (
             <DropZone onFilesAdded={handleFilesAdded} />
          ) : (
             <div className="space-y-8">
                <div className="flex items-center justify-between border-b border-card-border pb-6">
                    <div>
                        <h4 className="text-xl font-black text-foreground">{file.name}</h4>
                        <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest mt-1">{(file.size / (1024*1024)).toFixed(2)} MB • {file.type}</p>
                    </div>
                    <Button onClick={() => { setFile(null); setMetadata(null); }} variant="secondary" className="px-6 py-2 h-auto text-[10px] uppercase font-black">Change File</Button>
                </div>

                {isProcessing ? (
                   <div className="py-20 flex flex-col items-center justify-center space-y-4">
                      <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                      <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Decoding Headers...</p>
                   </div>
                ) : metadata ? (
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.entries(metadata).length > 0 ? (
                        Object.entries(metadata).map(([k, v]) => (
                            <div key={k} className="bg-background/50 border border-card-border p-4 rounded-2xl flex flex-col gap-1 group hover:border-primary/50 transition-all">
                                <span className="text-[10px] font-black text-text-muted uppercase tracking-widest">{k}</span>
                                <span className="text-xs font-bold text-foreground break-all">{v}</span>
                            </div>
                        ))
                      ) : (
                        <div className="col-span-full py-12 text-center opacity-40">
                            <p className="text-xs font-bold">No structured metadata found by FFmpeg</p>
                        </div>
                      )}
                   </div>
                ) : null}
             </div>
          )}
       </div>

       <div className="p-8 bg-card border border-card-border rounded-[32px] shadow-xl">
           <h5 className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-4">Technical Interpretation</h5>
           <ul className="space-y-3">
              <li className="flex items-start gap-3">
                 <div className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 shrink-0" />
                 <p className="text-xs font-medium text-text-muted"><span className="text-foreground font-bold">Sample Rate:</span> Higher values (e.g. 44.1kHz or 48kHz) imply CD/Studio quality.</p>
              </li>
              <li className="flex items-start gap-3">
                 <div className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 shrink-0" />
                 <p className="text-xs font-medium text-text-muted"><span className="text-foreground font-bold">Bitrate:</span> Determines compression level. 128kbps is standard, 320kbps is high quality.</p>
              </li>
           </ul>
       </div>
    </div>
  );
}
