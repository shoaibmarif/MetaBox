"use client";
import React, { useState, useRef, useEffect } from 'react';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import clsx from 'clsx';

export function WatermarkTool() {
  const [file, setFile] = useState<File | null>(null);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Watermark Settings
  const [type, setType] = useState<'text' | 'logo'>('text');
  const [text, setText] = useState('© MegaBox Tools');
  const [logoSrc, setLogoSrc] = useState<string | null>(null);
  
  const [opacity, setOpacity] = useState(50);
  const [size, setSize] = useState(30);
  const [angle, setAngle] = useState(0);
  const [color, setColor] = useState('#ffffff');
  const [position, setPosition] = useState<'center' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'>('bottom-right');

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

  const handleLogoAdded = (files: File[]) => {
    if (files.length > 0) {
      const reader = new FileReader();
      reader.onload = (e) => setLogoSrc(e.target?.result as string);
      reader.readAsDataURL(files[0]);
    }
  };

  const handleExport = async () => {
    if (!imageRef.current || !canvasRef.current) return;
    setIsProcessing(true);

    const img = imageRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;

    // Draw base image
    ctx.drawImage(img, 0, 0);

    // Prepare watermark
    ctx.globalAlpha = opacity / 100;

    if (type === 'text') {
        const fontSize = (canvas.width / 100) * size;
        ctx.font = `bold ${fontSize}px Poppins, sans-serif`;
        ctx.fillStyle = color;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        const { x, y } = getPositionCoords(canvas.width, canvas.height, fontSize);
        
        ctx.translate(x, y);
        ctx.rotate((angle * Math.PI) / 180);
        ctx.fillText(text, 0, 0);
    } else if (logoSrc) {
        const logoImg = new Image();
        logoImg.src = logoSrc;
        await new Promise(resolve => logoImg.onload = resolve);

        const logoW = (canvas.width / 100) * size;
        const logoH = (logoW / logoImg.naturalWidth) * logoImg.naturalHeight;

        const { x, y } = getPositionCoords(canvas.width, canvas.height, logoH);
        
        ctx.translate(x, y);
        ctx.rotate((angle * Math.PI) / 180);
        ctx.drawImage(logoImg, -logoW / 2, -logoH / 2, logoW, logoH);
    }

    canvas.toBlob((blob) => {
      if (blob) {
        saveAs(blob, `watermarked-${file?.name}`);
      }
      setIsProcessing(false);
    }, file?.type || 'image/jpeg', 0.95);
  };

  const getPositionCoords = (w: number, h: number, unit: number) => {
      const margin = w * 0.05;
      switch (position) {
          case 'top-left': return { x: margin + unit*2, y: margin + unit };
          case 'top-right': return { x: w - margin - unit*2, y: margin + unit };
          case 'bottom-left': return { x: margin + unit*2, y: h - margin - unit };
          case 'bottom-right': return { x: w - margin - unit*2, y: h - margin - unit };
          default: return { x: w / 2, y: h / 2 };
      }
  };

  if (!imageSrc) {
    return (
      <div className="bg-card rounded-[32px] border border-card-border p-12 shadow-2xl">
        <DropZone onFilesAdded={handleFilesAdded} />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
      {/* Preview side */}
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-card p-4 rounded-[40px] border border-card-border shadow-2xl relative overflow-hidden flex items-center justify-center min-h-[500px]">
           <img 
             ref={imageRef}
             src={imageSrc} 
             alt="Source" 
             className="max-h-[70vh] rounded-2xl shadow-2xl"
           />
           {/* Visual preview of watermark - very rough estimation */}
           <div 
             className="absolute pointer-events-none transition-all duration-300 flex items-center justify-center"
             style={{
                opacity: opacity / 100,
                color: color,
                fontSize: `${size}px`,
                fontWeight: 'bold',
                transform: `rotate(${angle}deg)`,
                ...(position === 'center' ? { top: '50%', left: '50%', transform: `translate(-50%, -50%) rotate(${angle}deg)` } : {}),
                ...(position === 'top-left' ? { top: '10%', left: '10%' } : {}),
                ...(position === 'top-right' ? { top: '10%', right: '10%' } : {}),
                ...(position === 'bottom-left' ? { bottom: '10%', left: '10%' } : {}),
                ...(position === 'bottom-right' ? { bottom: '10%', right: '10%' } : {}),
             }}
           >
              {type === 'text' ? (
                  <span className="whitespace-nowrap drop-shadow-lg">{text}</span>
              ) : logoSrc ? (
                  <img src={logoSrc} alt="Logo" style={{ width: `${size * 4}px` }} className="drop-shadow-lg" />
              ) : null}
           </div>
        </div>
      </div>

      {/* Settings side */}
      <div className="space-y-6">
         <div className="bg-card p-8 rounded-[40px] border border-card-border shadow-2xl space-y-6 h-full">
            <div className="flex bg-background p-1 rounded-2xl border border-card-border">
               <button 
                  onClick={() => setType('text')}
                  className={clsx("flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all", type === 'text' ? "bg-primary text-background shadow-lg shadow-primary/20" : "text-text-muted hover:text-foreground")}
               >
                  Text
               </button>
               <button 
                  onClick={() => setType('logo')}
                  className={clsx("flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all", type === 'logo' ? "bg-primary text-background shadow-lg shadow-primary/20" : "text-text-muted hover:text-foreground")}
               >
                  Logo
               </button>
            </div>

            {type === 'text' ? (
              <div className="space-y-2">
                 <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Watermark Text</label>
                 <input 
                    type="text" value={text} onChange={(e) => setText(e.target.value)}
                    className="w-full bg-background border border-card-border p-4 rounded-xl text-xs font-bold focus:border-primary outline-none transition-all"
                 />
              </div>
            ) : (
                <div className="space-y-2">
                    <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Logo Image</label>
                    {!logoSrc ? (
                        <DropZone onFilesAdded={handleLogoAdded} className="py-8 bg-background border-dashed" />
                    ) : (
                        <div className="flex items-center justify-between bg-background p-3 rounded-2xl border border-card-border">
                            <img src={logoSrc} alt="Logo" className="h-8 w-auto rounded" />
                            <button onClick={() => setLogoSrc(null)} className="text-[10px] font-black text-red-500 uppercase">Remove</button>
                        </div>
                    )}
                </div>
            )}

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Opacity (%)</label>
                   <input type="range" min="10" max="100" value={opacity} onChange={(e) => setOpacity(Number(e.target.value))} className="w-full accent-primary" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Size</label>
                   <input type="range" min="5" max="100" value={size} onChange={(e) => setSize(Number(e.target.value))} className="w-full accent-primary" />
                </div>
            </div>

            <div className="space-y-4">
               <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Position</label>
               <div className="grid grid-cols-3 gap-2">
                  {['top-left', 'top-right', 'center', 'bottom-left', 'bottom-right'].map(pos => (
                     <button 
                        key={pos}
                        onClick={() => setPosition(pos as any)}
                        className={clsx(
                           "py-2 px-1 text-[8px] font-black uppercase tracking-tighter border rounded-lg transition-all",
                           position === pos ? "bg-primary border-primary text-background" : "bg-background border-card-border text-text-muted hover:border-primary"
                        )}
                     >
                        {pos.replace('-', ' ')}
                     </button>
                  ))}
               </div>
            </div>

            {type === 'text' && (
              <div className="space-y-2">
                 <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1">Color</label>
                 <div className="flex gap-2">
                    {['#ffffff', '#000000', '#10b981', '#fcd34d', '#f472b6'].map(c => (
                        <button key={c} onClick={() => setColor(c)} className={clsx("w-8 h-8 rounded-full border-2", color === c ? "border-primary scale-110" : "border-transparent")} style={{ backgroundColor: c }} />
                    ))}
                    <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="w-8 h-8 rounded-full bg-transparent border-none cursor-pointer p-0" />
                 </div>
              </div>
            )}

            <div className="pt-4 space-y-3">
               <Button onClick={handleExport} variant="primary" className="w-full py-6 text-sm uppercase font-black" disabled={isProcessing}>
                  {isProcessing ? 'Applying Watermark...' : 'Export Watermarked'}
               </Button>
               <Button onClick={() => { setFile(null); setImageSrc(null); setLogoSrc(null); }} variant="secondary" className="w-full">
                  Start Over
               </Button>
            </div>
         </div>
      </div>
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
