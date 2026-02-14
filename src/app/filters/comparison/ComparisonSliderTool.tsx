"use client";
import React, { useState, useRef, useEffect } from 'react';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import clsx from 'clsx';

export function ComparisonSliderTool() {
  const [beforeSrc, setBeforeSrc] = useState<string | null>(null);
  const [afterSrc, setAfterSrc] = useState<string | null>(null);
  const [sliderPos, setSliderPos] = useState(50);
  const [isResizing, setIsResizing] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);

  const handleBeforeAdded = (files: File[]) => {
    if (files.length > 0) {
      const reader = new FileReader();
      reader.onload = (e) => setBeforeSrc(e.target?.result as string);
      reader.readAsDataURL(files[0]);
    }
  };

  const handleAfterAdded = (files: File[]) => {
    if (files.length > 0) {
      const reader = new FileReader();
      reader.onload = (e) => setAfterSrc(e.target?.result as string);
      reader.readAsDataURL(files[0]);
    }
  };

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isResizing || !containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const pos = ((x - rect.left) / rect.width) * 100;
    
    setSliderPos(Math.min(Math.max(pos, 0), 100));
  };

  useEffect(() => {
    const handleUp = () => setIsResizing(false);
    window.addEventListener('mouseup', handleUp);
    window.addEventListener('touchend', handleUp);
    return () => {
      window.removeEventListener('mouseup', handleUp);
      window.removeEventListener('touchend', handleUp);
    };
  }, []);

  if (!beforeSrc || !afterSrc) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto animate-fade-in">
         <div className="bg-card p-10 rounded-[40px] border border-card-border shadow-2xl space-y-6">
            <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Original (Before)</span>
            {!beforeSrc ? (
                <DropZone onFilesAdded={handleBeforeAdded} className="h-48" />
            ) : (
                <div className="relative h-48 rounded-2xl overflow-hidden group">
                    <img src={beforeSrc} alt="Before" className="w-full h-full object-cover" />
                    <button onClick={() => setBeforeSrc(null)} className="absolute inset-0 bg-red-500/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all font-bold">Change Image</button>
                </div>
            )}
         </div>
         <div className="bg-card p-10 rounded-[40px] border border-card-border shadow-2xl space-y-6">
            <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Modified (After)</span>
            {!afterSrc ? (
                 <DropZone onFilesAdded={handleAfterAdded} className="h-48" />
            ) : (
                <div className="relative h-48 rounded-2xl overflow-hidden group">
                    <img src={afterSrc} alt="After" className="w-full h-full object-cover" />
                    <button onClick={() => setAfterSrc(null)} className="absolute inset-0 bg-red-500/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all font-bold">Change Image</button>
                </div>
            )}
         </div>
         <div className="md:col-span-2 text-center py-8 opacity-50">
            <p className="text-xs font-bold animate-pulse">Upload both images to enable the comparison slider</p>
         </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
       <div 
          ref={containerRef}
          className="relative max-w-5xl mx-auto aspect-video md:aspect-[21/9] bg-card rounded-[48px] border border-card-border shadow-2xl overflow-hidden cursor-ew-resize select-none"
          onMouseMove={handleMouseMove}
          onTouchMove={handleMouseMove}
       >
          {/* After (Bottom Layer) */}
          <img src={afterSrc} alt="After" className="absolute inset-0 w-full h-full object-cover" />
          
          {/* Before (Top Layer with Clip) */}
          <div 
            className="absolute inset-0 w-full h-full overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
             <img src={beforeSrc} alt="Before" className="absolute inset-0 w-full h-full object-cover" />
          </div>

          {/* Slider Line & Handle */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_15px_rgba(0,0,0,0.5)] z-20 pointer-events-none"
            style={{ left: `${sliderPos}%` }}
          >
             <div 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-2xl flex items-center justify-center pointer-events-auto"
                onMouseDown={() => setIsResizing(true)}
                onTouchStart={() => setIsResizing(true)}
             >
                <div className="flex gap-1">
                   <div className="w-0.5 h-3 bg-zinc-400 rounded-full" />
                   <div className="w-0.5 h-3 bg-zinc-400 rounded-full" />
                </div>
             </div>
          </div>

          {/* Labels */}
          <div className="absolute top-6 left-6 z-10 px-4 py-1.5 bg-background/80 backdrop-blur-md border border-card-border rounded-full text-[10px] font-black uppercase tracking-widest text-foreground pointer-events-none">Before</div>
          <div className="absolute top-6 right-6 z-10 px-4 py-1.5 bg-primary/80 backdrop-blur-md border border-primary/20 rounded-full text-[10px] font-black uppercase tracking-widest text-background pointer-events-none">After</div>
       </div>

       <div className="flex justify-center flex-col items-center gap-4">
          <Button 
             variant="secondary" 
             onClick={() => { setBeforeSrc(null); setAfterSrc(null); }}
             className="px-12"
          >
             Reset Images
          </Button>
          <p className="text-[10px] font-black text-text-muted uppercase tracking-[0.3em]">Drag the handle to compare</p>
       </div>
    </div>
  );
}
