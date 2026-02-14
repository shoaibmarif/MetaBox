"use client";
import React, { useState, useRef } from 'react';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import clsx from 'clsx';

export function AspectRatioChanger() {
  const [file, setFile] = useState<File | null>(null);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [targetRatio, setTargetRatio] = useState<number>(16/9);
  const [fitMode, setFitMode] = useState<'contain' | 'cover'>('contain');
  const [bgColor, setBgColor] = useState('#000000');
  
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

    const imgW = img.naturalWidth;
    const imgH = img.naturalHeight;
    const imgRatio = imgW / imgH;

    let targetW, targetH;
    if (fitMode === 'contain') {
      // Logic for contain: The canvas becomes the target ratio, image is centered
      if (imgRatio > targetRatio) {
        targetW = imgW;
        targetH = imgW / targetRatio;
      } else {
        targetH = imgH;
        targetW = imgH * targetRatio;
      }
    } else {
      // Logic for cover: The canvas becomes the target ratio, image is cropped to fill
      if (imgRatio > targetRatio) {
        targetH = imgH;
        targetW = imgH * targetRatio;
      } else {
        targetW = imgW;
        targetH = imgW / targetRatio;
      }
    }

    canvas.width = targetW;
    canvas.height = targetH;

    // Fill background
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, targetW, targetH);

    if (fitMode === 'contain') {
      ctx.drawImage(img, (targetW - imgW) / 2, (targetH - imgH) / 2, imgW, imgH);
    } else {
      // Cover logic is effectively a centered crop
      const drawW = imgRatio > targetRatio ? (imgH * targetRatio) : imgW;
      const drawH = imgRatio > targetRatio ? imgH : (imgW / targetRatio);
      
      const offsetX = (imgW - drawW) / 2;
      const offsetY = (imgH - drawH) / 2;

      ctx.drawImage(img, offsetX, offsetY, drawW, drawH, 0, 0, targetW, targetH);
    }

    canvas.toBlob((blob) => {
      if (blob) {
        saveAs(blob, `ratio-${file?.name}`);
      }
      setIsProcessing(false);
    }, file?.type || 'image/jpeg', 0.95);
  };

  const ratios = [
    { label: '16:9', value: 16/9 },
    { label: '9:16', value: 9/16 },
    { label: '1:1', value: 1 },
    { label: '4:3', value: 4/3 },
    { label: '21:9', value: 21/9 },
  ];

  if (!imageSrc) {
    return (
      <div className="bg-card rounded-[32px] border border-card-border p-12 shadow-2xl">
        <DropZone onFilesAdded={handleFilesAdded} />
        <p className="text-center text-xs text-text-muted mt-6 font-bold uppercase tracking-widest">
            Fit images to any screen ratio instantly
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-card p-4 rounded-[40px] border border-card-border shadow-2xl overflow-hidden flex items-center justify-center min-h-[400px]">
          <div 
            className="relative shadow-2xl transition-all duration-300 overflow-hidden"
            style={{ 
              aspectRatio: targetRatio,
              width: '100%',
              maxWidth: targetRatio > 1 ? '600px' : '350px',
              backgroundColor: fitMode === 'contain' ? bgColor : 'transparent'
            }}
          >
            <img 
              ref={imageRef}
              src={imageSrc} 
              alt="Preview" 
              className={clsx(
                "absolute inset-0 w-full h-full transition-all duration-300",
                fitMode === 'contain' ? 'object-contain' : 'object-cover'
              )}
            />
          </div>
        </div>
      </div>

      <div className="space-y-6">
         <div className="bg-card p-8 rounded-[40px] border border-card-border shadow-2xl space-y-8">
            <div className="space-y-4">
               <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Target Ratio</label>
               <div className="grid grid-cols-3 gap-2">
                  {ratios.map(r => (
                    <button 
                      key={r.label}
                      onClick={() => setTargetRatio(r.value)}
                      className={clsx(
                        "py-3 rounded-xl border text-[10px] font-black uppercase tracking-widest transition-all",
                        targetRatio === r.value ? "bg-primary border-primary text-background shadow-lg shadow-primary/20" : "bg-background border-card-border text-text-muted hover:border-primary"
                      )}
                    >
                      {r.label}
                    </button>
                  ))}
               </div>
            </div>

            <div className="space-y-4">
               <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Fit Strategy</label>
               <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => setFitMode('contain')}
                    className={clsx(
                      "py-3 rounded-xl border text-[10px] font-black uppercase tracking-widest transition-all",
                      fitMode === 'contain' ? "bg-primary border-primary text-background shadow-lg shadow-primary/20" : "bg-background border-card-border text-text-muted hover:border-primary"
                    )}
                  >
                    Letterbox
                  </button>
                  <button 
                    onClick={() => setFitMode('cover')}
                    className={clsx(
                      "py-3 rounded-xl border text-[10px] font-black uppercase tracking-widest transition-all",
                      fitMode === 'cover' ? "bg-primary border-primary text-background shadow-lg shadow-primary/20" : "bg-background border-card-border text-text-muted hover:border-primary"
                    )}
                  >
                    Crop to Fill
                  </button>
               </div>
            </div>

            {fitMode === 'contain' && (
              <div className="space-y-4">
                <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Background Color</label>
                <div className="flex gap-2">
                   {['#000000', '#ffffff', '#222831', '#10b981'].map(c => (
                     <button 
                        key={c}
                        onClick={() => setBgColor(c)}
                        className={clsx(
                          "w-8 h-8 rounded-full border-2 transition-all",
                          bgColor === c ? "border-primary scale-110" : "border-transparent"
                        )}
                        style={{ backgroundColor: c }}
                     />
                   ))}
                   <input 
                     type="color" 
                     value={bgColor} 
                     onChange={(e) => setBgColor(e.target.value)}
                     className="w-8 h-8 rounded-full bg-transparent border-none cursor-pointer p-0"
                   />
                </div>
              </div>
            )}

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
