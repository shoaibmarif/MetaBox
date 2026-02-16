"use client";
import React, { useState } from 'react';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import clsx from 'clsx';

export function Base64Converter() {
  const [mode, setMode] = useState<'toStr' | 'toImg'>('toStr');
  const [base64, setBase64] = useState('');
  const [fileName, setFileName] = useState('image.png');
  const [copied, setCopied] = useState(false);

  const handleToDataURL = (files: File[]) => {
    if (files.length > 0) {
      const f = files[0];
      setFileName(f.name);
      const reader = new FileReader();
      reader.onload = (e) => setBase64(e.target?.result as string);
      reader.readAsDataURL(f);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(base64);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadImage = () => {
    try {
      saveAs(base64, `converted-${fileName}`);
    } catch (e) {
      alert("Invalid Base64 string");
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
       {/* Mode Switcher */}
       <div className="flex justify-center">
          <div className="bg-card p-1 rounded-2xl border border-card-border flex">
             <button 
                onClick={() => { setMode('toStr'); setBase64(''); }}
                className={clsx(
                  "px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                  mode === 'toStr' ? "bg-primary text-background shadow-lg shadow-primary/20" : "text-text-muted hover:text-foreground"
                )}
             >
                Image to Base64
             </button>
             <button 
                onClick={() => { setMode('toImg'); setBase64(''); }}
                className={clsx(
                  "px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                  mode === 'toImg' ? "bg-primary text-background shadow-lg shadow-primary/20" : "text-text-muted hover:text-foreground"
                )}
             >
                Base64 to Image
             </button>
          </div>
       </div>

       <div className="bg-card p-8 rounded-[40px] border border-card-border shadow-2xl space-y-6">
          {mode === 'toStr' ? (
             <div className="space-y-6">
                {!base64 ? (
                  <DropZone onFilesAdded={handleToDataURL} />
                ) : (
                  <div className="space-y-4">
                     <div className="relative group">
                        <textarea 
                           readOnly
                           value={base64}
                           className="w-full h-64 bg-background border border-card-border p-6 rounded-3xl font-mono text-[10px] text-primary break-all outline-none focus:border-primary transition-all resize-none shadow-inner"
                        />
                        <div className="absolute top-4 right-4 flex gap-2">
                            <Button variant="secondary" onClick={copyToClipboard} className="h-10 px-4 text-[10px] uppercase font-black">
                                {copied ? 'Copied!' : 'Copy String'}
                            </Button>
                            <Button variant="ghost" onClick={() => setBase64('')} className="h-10 px-4 text-[10px] uppercase font-black bg-background">
                                Clear
                            </Button>
                        </div>
                     </div>
                     <div className="flex items-center gap-4 bg-primary/5 p-4 rounded-2xl border border-primary/20">
                        <div className="w-12 h-12 rounded-lg border border-card-border overflow-hidden bg-white shrink-0">
                           <img src={base64} alt="Preview" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 overflow-hidden">
                           <p className="text-[10px] font-black text-primary uppercase tracking-widest truncate">{fileName}</p>
                           <p className="text-[10px] text-text-muted font-bold">Characters: {base64.length.toLocaleString()}</p>
                        </div>
                     </div>
                  </div>
                )}
             </div>
          ) : (
             <div className="space-y-6">
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Paste Base64 Code</label>
                   <textarea 
                      placeholder="data:image/png;base64,..."
                      value={base64}
                      onChange={(e) => setBase64(e.target.value)}
                      className="w-full h-64 bg-background border border-card-border p-6 rounded-3xl font-mono text-[10px] text-foreground break-all outline-none focus:border-primary transition-all resize-none shadow-inner"
                   />
                </div>
                
                {base64 && base64.startsWith('data:image') && (
                   <div className="flex items-center justify-between bg-primary/5 p-8 rounded-[32px] border border-primary/20 animate-fade-in">
                      <div className="flex items-center gap-6">
                         <div className="w-20 h-20 rounded-2xl border-4 border-background shadow-xl overflow-hidden bg-white">
                            <img src={base64} alt="Decoded" className="w-full h-full object-cover" />
                         </div>
                         <div>
                            <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Ready to Export</span>
                            <h4 className="text-xl font-black text-foreground">Decoded Image</h4>
                         </div>
                      </div>
                      <Button onClick={downloadImage} variant="primary" className="h-14 px-10 text-[10px] uppercase font-black tracking-widest">
                         Download
                      </Button>
                   </div>
                )}

                {!base64 && (
                   <div className="py-20 flex flex-col items-center justify-center text-center opacity-30 select-none">
                       <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.85.83 6.72 2.24"/><path d="M21 3v9h-9"/><path d="M7.6 7l9.4 9.4"/></svg>
                       <p className="text-[10px] font-black uppercase tracking-[0.2em] mt-4">Waiting for base64 string...</p>
                   </div>
                )}
             </div>
          )}
       </div>
    </div>
  );
}
