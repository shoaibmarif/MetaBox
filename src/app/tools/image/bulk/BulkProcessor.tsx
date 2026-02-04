"use client";
import React, { useState, useCallback } from 'react';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import JSZip from 'jszip';
import clsx from 'clsx';
import imageCompression from 'browser-image-compression';

type BatchFile = {
    id: string;
    file: File;
    status: 'pending' | 'processing' | 'completed' | 'error';
    progress: number;
    result?: Blob;
};

export function BulkProcessor() {
  const [files, setFiles] = useState<BatchFile[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Batch Settings
  const [format, setFormat] = useState<'original' | 'webp' | 'png' | 'jpeg'>('webp');
  const [quality, setQuality] = useState(0.8);
  const [maxWidth, setMaxWidth] = useState(1920);

  const onFilesAdded = (newFiles: File[]) => {
    const batchFiles: BatchFile[] = newFiles.map(f => ({
        id: Math.random().toString(36).substr(2, 9),
        file: f,
        status: 'pending',
        progress: 0
    }));
    setFiles(prev => [...prev, ...batchFiles]);
  };

  const processBatch = async () => {
    setIsProcessing(true);
    const updatedFiles = [...files];

    for (let i = 0; i < updatedFiles.length; i++) {
        const item = updatedFiles[i];
        if (item.status === 'completed') continue;

        item.status = 'processing';
        item.progress = 10;
        setFiles([...updatedFiles]);

        try {
            const options = {
                maxSizeMB: quality * 2,
                maxWidthOrHeight: maxWidth,
                useWebWorker: true,
                fileType: format === 'original' ? item.file.type : `image/${format}`,
                onProgress: (p: number) => {
                    item.progress = p;
                    setFiles([...updatedFiles]);
                }
            };

            const compressedBlob = await imageCompression(item.file, options);
            item.result = compressedBlob;
            item.status = 'completed';
            item.progress = 100;
        } catch (error) {
            item.status = 'error';
        }
        setFiles([...updatedFiles]);
    }
    setIsProcessing(false);
  };

  const downloadAll = async () => {
    const zip = new JSZip();
    files.forEach(f => {
        if (f.result) {
            zip.file(`processed-${f.file.name.split('.')[0]}.${format === 'original' ? f.file.name.split('.').pop() : format}`, f.result);
        }
    });

    const content = await zip.generateAsync({ type: 'blob' });
    saveAs(content, 'megabox-bulk-processed.zip');
  };

  const removeFile = (id: string) => {
    setFiles(files.filter(f => f.id !== id));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
       {/* List side */}
       <div className="lg:col-span-2 space-y-6">
          <div className="bg-card p-8 rounded-[40px] border border-card-border shadow-2xl min-h-[600px] flex flex-col">
             <div className="flex items-center justify-between mb-6">
                <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Batch Queue ({files.length})</span>
                {files.length > 0 && (
                    <button onClick={() => setFiles([])} className="text-[10px] font-black text-red-500 uppercase tracking-widest hover:underline">Clear All</button>
                )}
             </div>

             {files.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center p-12 border-4 border-dashed border-card-border/50 rounded-[32px]">
                   <DropZone onFilesAdded={onFilesAdded} className="border-none bg-transparent" />
                </div>
             ) : (
                <div className="flex-1 space-y-3 overflow-y-auto max-h-[600px] pr-2 custom-scrollbar">
                   {files.map(f => (
                      <div key={f.id} className="bg-background/50 border border-card-border p-4 rounded-2xl flex items-center justify-between group animate-scale-in">
                         <div className="flex items-center gap-4 flex-1 overflow-hidden">
                            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center shrink-0 border border-card-border">
                               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
                            </div>
                            <div className="flex-1 overflow-hidden">
                               <p className="text-xs font-bold text-foreground truncate">{f.file.name}</p>
                               <div className="flex items-center gap-2">
                                  <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                                     <div 
                                        className={clsx("h-full transition-all duration-300", f.status === 'error' ? 'bg-red-500' : 'bg-primary')} 
                                        style={{ width: `${f.progress}%` }} 
                                     />
                                  </div>
                                  <span className="text-[8px] font-black text-text-muted uppercase shrink-0">{f.status}</span>
                               </div>
                            </div>
                         </div>
                         <button onClick={() => removeFile(f.id)} className="ml-4 p-2 opacity-0 group-hover:opacity-100 text-text-muted hover:text-red-500 transition-all">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
                         </button>
                      </div>
                   ))}
                   <div className="pt-4">
                      <DropZone onFilesAdded={onFilesAdded} className="py-8 border-dashed bg-background/30" />
                   </div>
                </div>
             )}
          </div>
       </div>

       {/* Settings side */}
       <div className="space-y-6">
          <div className="bg-card p-8 rounded-[40px] border border-card-border shadow-2xl space-y-8 sticky top-24">
             <div className="space-y-6">
                <div className="space-y-4">
                   <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Output Format</label>
                   <div className="grid grid-cols-2 gap-2">
                      {['original', 'webp', 'png', 'jpeg'].map(fmt => (
                         <button 
                            key={fmt}
                            onClick={() => setFormat(fmt as any)}
                            className={clsx(
                               "py-3 rounded-xl border text-[10px] font-black uppercase tracking-widest transition-all",
                               format === fmt ? "bg-primary border-primary text-background" : "bg-background border-card-border text-text-muted hover:border-primary"
                            )}
                         >
                            {fmt}
                         </button>
                      ))}
                   </div>
                </div>

                <div className="space-y-4">
                   <div className="flex justify-between items-center ml-1">
                      <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Quality</label>
                      <span className="text-[10px] font-black text-foreground">{Math.round(quality * 100)}%</span>
                   </div>
                   <input type="range" min="0.1" max="1" step="0.05" value={quality} onChange={(e) => setQuality(Number(e.target.value))} className="w-full accent-primary" />
                </div>

                <div className="space-y-4">
                   <div className="flex justify-between items-center ml-1">
                      <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Max Width</label>
                      <span className="text-[10px] font-black text-foreground">{maxWidth}px</span>
                   </div>
                   <select 
                      value={maxWidth} 
                      onChange={(e) => setMaxWidth(Number(e.target.value))}
                      className="w-full bg-background border border-card-border p-4 rounded-xl text-xs font-bold outline-none focus:border-primary"
                   >
                      <option value={1920}>Full HD (1920px)</option>
                      <option value={1280}>HD (1280px)</option>
                      <option value={800}>Medium (800px)</option>
                      <option value={400}>Small (400px)</option>
                   </select>
                </div>
             </div>

             <div className="pt-6 space-y-3">
                <Button 
                   onClick={processBatch} 
                   variant="primary" 
                   className="w-full py-6 text-sm uppercase font-black" 
                   disabled={isProcessing || files.length === 0}
                >
                   {isProcessing ? 'Processing Batch...' : 'Start Bulk Action'}
                </Button>
                {files.some(f => f.status === 'completed') && (
                   <Button onClick={downloadAll} variant="secondary" className="w-full py-4 text-[10px] uppercase font-black tracking-widest bg-success/10 border-success/20 text-success hover:bg-success hover:text-white">
                      Download All as ZIP
                   </Button>
                )}
             </div>
          </div>
       </div>
    </div>
  );
}
