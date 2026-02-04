"use client";
import React, { useState, useRef, useEffect } from 'react';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import clsx from 'clsx';

export function ColorPickerTool() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [pickedColor, setPickedColor] = useState('#10b981');
  const [history, setHistory] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const handleFilesAdded = (files: File[]) => {
    if (files.length > 0) {
      const reader = new FileReader();
      reader.onload = (e) => setImageSrc(e.target?.result as string);
      reader.readAsDataURL(files[0]);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current || !canvasRef.current) return;
    pickColor(e);
  };

  const pickColor = (e: React.MouseEvent<HTMLDivElement>) => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
    const img = imageRef.current!;

    // Ensure canvas matches image natural size for accuracy
    if (canvas.width !== img.naturalWidth) {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        ctx.drawImage(img, 0, 0);
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * img.naturalWidth;
    const y = ((e.clientY - rect.top) / rect.height) * img.naturalHeight;

    const pixel = ctx.getImageData(x, y, 1, 1).data;
    const hex = `#${((1 << 24) + (pixel[0] << 16) + (pixel[1] << 8) + pixel[2]).toString(16).slice(1)}`;
    setPickedColor(hex);
  };

  const handleSaveColor = () => {
    if (!history.includes(pickedColor)) {
        setHistory([pickedColor, ...history].slice(0, 10));
    }
  };

  const copyToClipboard = (val: string) => {
    navigator.clipboard.writeText(val);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const rgb = pickedColor.match(/[A-Za-z0-9]{2}/g)?.map(v => parseInt(v, 16)) || [0,0,0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
      {/* Viewer */}
      <div className="lg:col-span-2 space-y-6">
        {!imageSrc ? (
          <div className="bg-card rounded-[40px] border border-card-border p-12 shadow-2xl">
             <DropZone onFilesAdded={handleFilesAdded} />
          </div>
        ) : (
          <div className="bg-card p-4 rounded-[40px] border border-card-border shadow-2xl relative group cursor-crosshair overflow-hidden">
             <div 
               className="relative"
               onMouseMove={handleMouseMove}
               onClick={handleSaveColor}
             >
                <img 
                  ref={imageRef}
                  src={imageSrc} 
                  alt="Picker Source" 
                  className="max-w-full h-auto rounded-3xl"
                  onLoad={() => {
                      // Initial draw to canvas
                      const canvas = canvasRef.current!;
                      canvas.width = imageRef.current!.naturalWidth;
                      canvas.height = imageRef.current!.naturalHeight;
                      canvas.getContext('2d')!.drawImage(imageRef.current!, 0, 0);
                  }}
                />
             </div>
             <canvas ref={canvasRef} className="hidden" />
          </div>
        )}
      </div>

      {/* Sidebar Controls */}
      <div className="space-y-6">
         <div className="bg-card p-8 rounded-[40px] border border-card-border shadow-2xl space-y-8 sticky top-24">
            <div className="space-y-6 flex flex-col items-center text-center">
                <div 
                   className="w-32 h-32 rounded-[2.5rem] border-8 border-background shadow-2xl transition-transform duration-300 hover:scale-105"
                   style={{ backgroundColor: pickedColor }}
                />
                <div className="space-y-1">
                   <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Current Color</span>
                   <h3 className="text-4xl font-black text-foreground uppercase tracking-tight">{pickedColor}</h3>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-3">
               <div className="bg-background border border-card-border p-4 rounded-2xl flex justify-between items-center group">
                  <div>
                    <span className="text-[10px] font-black text-text-muted uppercase tracking-widest block mb-0.5">HEX</span>
                    <span className="font-mono text-sm font-bold uppercase">{pickedColor}</span>
                  </div>
                  <button onClick={() => copyToClipboard(pickedColor)} className="text-primary opacity-0 group-hover:opacity-100 transition-all font-black text-[10px] uppercase">Copy</button>
               </div>
               <div className="bg-background border border-card-border p-4 rounded-2xl flex justify-between items-center group">
                  <div>
                    <span className="text-[10px] font-black text-text-muted uppercase tracking-widest block mb-0.5">RGB</span>
                    <span className="font-mono text-sm font-bold uppercase">{rgb.join(', ')}</span>
                  </div>
                  <button onClick={() => copyToClipboard(`rgb(${rgb.join(', ')})`)} className="text-primary opacity-0 group-hover:opacity-100 transition-all font-black text-[10px] uppercase">Copy</button>
               </div>
            </div>

            {history.length > 0 && (
              <div className="space-y-4">
                 <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Recent Pallete</label>
                 <div className="flex flex-wrap gap-3">
                    {history.map(c => (
                      <button 
                        key={c}
                        onClick={() => setPickedColor(c)}
                        className="w-10 h-10 rounded-xl border-2 border-background shadow-lg shadow-black/10 hover:scale-110 transition-all"
                        style={{ backgroundColor: c }}
                        title={c}
                      />
                    ))}
                 </div>
              </div>
            )}

            <div className="pt-4">
               <Button onClick={() => setImageSrc(null)} variant="secondary" className="w-full">
                  Load New Image
               </Button>
            </div>
         </div>
         {copied && (
            <div className="fixed bottom-8 right-8 bg-primary text-background px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl animate-bounce-in z-[100]">
                Color Copied!
            </div>
         )}
      </div>
    </div>
  );
}
