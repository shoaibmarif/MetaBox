"use client";
import React, { useState, useRef, useEffect } from 'react';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';

export function ImageCropper() {
  const [file, setFile] = useState<File | null>(null);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Crop state
  const [crop, setCrop] = useState({ x: 10, y: 10, width: 80, height: 80 }); // Percentages
  const [aspectRatio, setAspectRatio] = useState<number | null>(null);
  
  const containerRef = useRef<HTMLDivElement>(null);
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

  const handleCropChange = (e: React.MouseEvent | React.TouchEvent, type: string) => {
    // Basic implementation of dragging handles would go here
    // For now, let's provide presets and a simpler UI
  };

  const handleExport = async () => {
    if (!imageRef.current || !canvasRef.current) return;
    setIsProcessing(true);

    const img = imageRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const scaleX = img.naturalWidth / 100;
    const scaleY = img.naturalHeight / 100;

    canvas.width = (crop.width * scaleX);
    canvas.height = (crop.height * scaleY);

    ctx.drawImage(
      img,
      crop.x * scaleX,
      crop.y * scaleY,
      crop.width * scaleX,
      crop.height * scaleY,
      0,
      0,
      canvas.width,
      canvas.height
    );

    canvas.toBlob((blob) => {
      if (blob) {
        saveAs(blob, `cropped-${file?.name}`);
      }
      setIsProcessing(false);
    }, file?.type || 'image/jpeg', 0.95);
  };

  const presets = [
    { label: 'Free', value: null },
    { label: '1:1', value: 1 },
    { label: '4:3', value: 4/3 },
    { label: '16:9', value: 16/9 },
    { label: '9:16', value: 9/16 },
  ];

  if (!imageSrc) {
    return (
      <div className="bg-card rounded-[32px] border border-card-border p-12 shadow-2xl">
        <DropZone onFilesAdded={handleFilesAdded} />
        <p className="text-center text-xs text-text-muted mt-6 font-bold uppercase tracking-widest">
            Supports PNG, JPG, WebP, AVIF
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
      {/* Editor Side */}
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-card p-4 rounded-[40px] border border-card-border shadow-2xl overflow-hidden relative group">
          <div ref={containerRef} className="relative inline-block w-full">
            <img 
              ref={imageRef}
              src={imageSrc} 
              alt="To crop" 
              className="max-w-full h-auto rounded-3xl"
            />
            {/* Simple Visual Crop Box overlay for now */}
            <div 
               className="absolute border-2 border-primary shadow-[0_0_0_9999px_rgba(0,0,0,0.5)] z-10 rounded-sm pointer-events-none"
               style={{
                 left: `${crop.x}%`,
                 top: `${crop.y}%`,
                 width: `${crop.width}%`,
                 height: `${crop.height}%`
               }}
            >
              <div className="absolute top-0 left-0 w-3 h-3 bg-primary -translate-x-1/2 -translate-y-1/2 rounded-full" />
              <div className="absolute top-0 right-0 w-3 h-3 bg-primary translate-x-1/2 -translate-y-1/2 rounded-full" />
              <div className="absolute bottom-0 left-0 w-3 h-3 bg-primary -translate-x-1/2 translate-y-1/2 rounded-full" />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-primary translate-x-1/2 translate-y-1/2 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Controls Side */}
      <div className="space-y-6">
         <div className="bg-card p-8 rounded-[40px] border border-card-border shadow-2xl space-y-8">
            <div className="space-y-4">
               <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Crop Controls</label>
               <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <span className="text-[10px] text-text-muted font-bold ml-1">Width (%)</span>
                    <input 
                      type="range" min="10" max="100" value={crop.width}
                      onChange={(e) => setCrop({ ...crop, width: Number(e.target.value) })}
                      className="w-full accent-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <span className="text-[10px] text-text-muted font-bold ml-1">Height (%)</span>
                    <input 
                      type="range" min="10" max="100" value={crop.height}
                      onChange={(e) => setCrop({ ...crop, height: Number(e.target.value) })}
                      className="w-full accent-primary"
                    />
                  </div>
               </div>
               <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="space-y-2">
                    <span className="text-[10px] text-text-muted font-bold ml-1">X Position (%)</span>
                    <input 
                      type="range" min="0" max={100 - crop.width} value={crop.x}
                      onChange={(e) => setCrop({ ...crop, x: Number(e.target.value) })}
                      className="w-full accent-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <span className="text-[10px] text-text-muted font-bold ml-1">Y Position (%)</span>
                    <input 
                      type="range" min="0" max={100 - crop.height} value={crop.y}
                      onChange={(e) => setCrop({ ...crop, y: Number(e.target.value) })}
                      className="w-full accent-primary"
                    />
                  </div>
               </div>
            </div>

            <div className="space-y-4">
               <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Presets</label>
               <div className="flex flex-wrap gap-2">
                  {presets.map(p => (
                    <button 
                      key={p.label}
                      onClick={() => {
                        if (p.value === 1) setCrop({ ...crop, width: 50, height: 50 });
                        else if (p.value === 16/9) setCrop({ ...crop, width: 80, height: 45 });
                        else if (p.value === 9/16) setCrop({ ...crop, width: 45, height: 80 });
                      }}
                      className="px-4 py-2 bg-background border border-card-border rounded-xl text-[10px] font-black uppercase tracking-widest hover:border-primary transition-all"
                    >
                      {p.label}
                    </button>
                  ))}
               </div>
            </div>

            <div className="pt-4 space-y-3">
               <Button 
                 onClick={handleExport} 
                 variant="primary" 
                 className="w-full py-6 text-sm uppercase tracking-[0.2em]"
                 disabled={isProcessing}
               >
                 {isProcessing ? 'Processing...' : 'Download Cropped Image'}
               </Button>
               <Button 
                 onClick={() => { setFile(null); setImageSrc(null); }} 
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
