"use client";
import React, { useState, useRef } from 'react';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import clsx from 'clsx';

export function ImageTransformer() {
  const [file, setFile] = useState<File | null>(null);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [rotation, setRotation] = useState(0); // degrees
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const handleFilesAdded = (files: File[]) => {
    if (files.length > 0) {
      const f = files[0];
      setFile(f);
      const reader = new FileReader();
      reader.onload = (e) => setImageSrc(e.target?.result as string);
      reader.readAsDataURL(f);
    }
  };

  const handleExport = async () => {
    if (!imageRef.current || !canvasRef.current) return;
    setIsProcessing(true);

    const img = imageRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Calculate dimensions based on rotation
    const rad = (rotation * Math.PI) / 180;
    const sin = Math.abs(Math.sin(rad));
    const cos = Math.abs(Math.cos(rad));
    
    const width = img.naturalWidth;
    const height = img.naturalHeight;
    
    const newWidth = width * cos + height * sin;
    const newHeight = width * sin + height * cos;

    canvas.width = newWidth;
    canvas.height = newHeight;

    ctx.translate(newWidth / 2, newHeight / 2);
    ctx.rotate(rad);
    ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);
    ctx.drawImage(img, -width / 2, -height / 2);

    canvas.toBlob((blob) => {
      if (blob) {
        saveAs(blob, `transformed-${file?.name}`);
      }
      setIsProcessing(false);
    }, file?.type || 'image/jpeg', 0.95);
  };

  if (!imageSrc) {
    return (
      <div className="bg-card rounded-[32px] border border-card-border p-12 shadow-2xl">
        <DropZone onFilesAdded={handleFilesAdded} />
        <p className="text-center text-xs text-text-muted mt-6 font-bold uppercase tracking-widest">
            Fix orientation and perspective in seconds
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-card p-4 rounded-[40px] border border-card-border shadow-2xl overflow-hidden flex items-center justify-center min-h-[500px] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] dark:bg-[radial-gradient(#2a2a2a_1px,transparent_1px)]">
          <div 
            className="transition-all duration-500 ease-out"
            style={{ 
              transform: `rotate(${rotation}deg) scaleX(${flipH ? -1 : 1}) scaleY(${flipV ? -1 : 1})`,
              maxWidth: '100%',
              maxHeight: '100%'
            }}
          >
            <img 
              ref={imageRef}
              src={imageSrc} 
              alt="Preview" 
              className="max-h-[70vh] w-auto shadow-2xl rounded-sm"
            />
          </div>
        </div>
      </div>

      <div className="space-y-6">
         <div className="bg-card p-8 rounded-[40px] border border-card-border shadow-2xl space-y-8">
            <div className="space-y-4">
               <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Rotation</label>
               <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => setRotation(r => (r - 90) % 360)}
                    className="flex flex-col items-center gap-2 p-4 bg-background border border-card-border rounded-2xl hover:border-primary transition-all group"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:text-primary transition-colors"><path d="M2.5 2v6h6M2.5 8a10 10 0 1 1 2.36 6.36"/></svg>
                    <span className="text-[10px] font-black uppercase tracking-widest text-text-muted group-hover:text-foreground">-90°</span>
                  </button>
                  <button 
                    onClick={() => setRotation(r => (r + 90) % 360)}
                    className="flex flex-col items-center gap-2 p-4 bg-background border border-card-border rounded-2xl hover:border-primary transition-all group"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:text-primary transition-colors"><path d="M21.5 2v6h-6M21.5 8a10 10 0 1 0-2.36 6.36"/></svg>
                    <span className="text-[10px] font-black uppercase tracking-widest text-text-muted group-hover:text-foreground">+90°</span>
                  </button>
               </div>
               <div className="pt-2">
                 <input 
                   type="range" min="-180" max="180" value={rotation}
                   onChange={(e) => setRotation(Number(e.target.value))}
                   className="w-full accent-primary"
                 />
                 <div className="flex justify-between mt-1 px-1">
                    <span className="text-[10px] font-bold text-text-muted">-180°</span>
                    <span className="text-[10px] font-black text-primary">{rotation}°</span>
                    <span className="text-[10px] font-bold text-text-muted">180°</span>
                 </div>
               </div>
            </div>

            <div className="space-y-4">
               <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Flip</label>
               <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => setFlipH(!flipH)}
                    className={clsx(
                      "flex flex-col items-center gap-2 p-4 border rounded-2xl transition-all group",
                      flipH ? "bg-primary/10 border-primary text-primary" : "bg-background border-card-border text-text-muted hover:border-primary"
                    )}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 12H4M10 2l-4 4 4 4M10 22l-4-4 4-4"/></svg>
                    <span className="text-[10px] font-black uppercase tracking-widest">Horizontal</span>
                  </button>
                  <button 
                    onClick={() => setFlipV(!flipV)}
                    className={clsx(
                      "flex flex-col items-center gap-2 p-4 border rounded-2xl transition-all group",
                      flipV ? "bg-primary/10 border-primary text-primary" : "bg-background border-card-border text-text-muted hover:border-primary"
                    )}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20V4M2 10l4-4 4 4M22 10l-4-4-4 4"/></svg>
                    <span className="text-[10px] font-black uppercase tracking-widest">Vertical</span>
                  </button>
               </div>
            </div>

            <div className="pt-4 space-y-3">
               <Button 
                 onClick={handleExport} 
                 variant="primary" 
                 className="w-full py-6 text-sm uppercase tracking-[0.2em]"
                 disabled={isProcessing}
               >
                 {isProcessing ? 'Processing...' : 'Download Result'}
               </Button>
               <Button 
                 onClick={() => { setFile(null); setImageSrc(null); setRotation(0); setFlipH(false); setFlipV(false); }} 
                 variant="secondary" 
                 className="w-full"
               >
                 Start Over
               </Button>
            </div>
         </div>

         <canvas ref={canvasRef} className="hidden" />
      </div>
    </div>
  );
}
