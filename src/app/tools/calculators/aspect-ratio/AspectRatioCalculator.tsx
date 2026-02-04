"use client";
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/Button';

export function AspectRatioCalculator() {
  const [width, setWidth] = useState<number>(1920);
  const [height, setHeight] = useState<number>(1080);
  const [ratio, setRatio] = useState<string>("16:9");
  const [lockRatio, setLockRatio] = useState(true);

  const calculateRatio = (w: number, h: number) => {
    const commonFactor = gcd(w, h);
    return `${w / commonFactor}:${h / commonFactor}`;
  };

  const gcd = (a: number, b: number): number => {
    return b === 0 ? a : gcd(b, a % b);
  };

  useEffect(() => {
    setRatio(calculateRatio(width, height));
  }, [width, height]);

  const handleWidthChange = (val: number) => {
    const oldW = width;
    setWidth(val);
    if (lockRatio && oldW !== 0) {
      setHeight(Math.round((val * height) / oldW));
    }
  };

  const handleHeightChange = (val: number) => {
    const oldH = height;
    setHeight(val);
    if (lockRatio && oldH !== 0) {
      setWidth(Math.round((val * width) / oldH));
    }
  };

  const setPreset = (w: number, h: number) => {
    setLockRatio(false);
    setWidth(w);
    setHeight(h);
    setTimeout(() => setLockRatio(true), 10);
  };

  const presets = [
    { label: "16:9", w: 1920, h: 1080 },
    { label: "4:3", w: 1024, h: 768 },
    { label: "1:1", w: 1080, h: 1080 },
    { label: "21:9", w: 2560, h: 1080 },
    { label: "9:16", w: 1080, h: 1920 },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Controls */}
          <div className="bg-card p-8 rounded-[32px] border border-card-border space-y-6 shadow-xl">
             <div className="space-y-4">
                <div className="space-y-2">
                   <label className="text-xs font-black text-primary uppercase tracking-widest ml-1">Width (px)</label>
                   <input 
                      type="number" 
                      value={width} 
                      onChange={(e) => handleWidthChange(Number(e.target.value))}
                      className="w-full bg-background border border-card-border p-4 rounded-2xl focus:border-primary outline-none font-bold text-xl transition-all"
                   />
                </div>
                <div className="flex justify-center -my-2 relative z-10">
                    <button 
                       onClick={() => setLockRatio(!lockRatio)}
                       className={`p-2 rounded-full border transition-all ${lockRatio ? 'bg-primary text-background border-primary shadow-lg shadow-primary/20' : 'bg-card border-card-border text-text-muted hover:text-foreground'}`}
                       title={lockRatio ? "Ratio Locked" : "Ratio Unlocked"}
                    >
                       <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 11V7a5 5 0 0 1 10 0v4"/><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d={lockRatio ? "" : "M12 11V7"}/></svg>
                    </button>
                </div>
                <div className="space-y-2">
                   <label className="text-xs font-black text-primary uppercase tracking-widest ml-1">Height (px)</label>
                   <input 
                      type="number" 
                      value={height} 
                      onChange={(e) => handleHeightChange(Number(e.target.value))}
                      className="w-full bg-background border border-card-border p-4 rounded-2xl focus:border-primary outline-none font-bold text-xl transition-all"
                   />
                </div>
             </div>

             <div className="pt-4 border-t border-card-border/50">
                 <label className="text-xs font-black text-text-muted uppercase tracking-widest mb-3 block ml-1">Presets</label>
                 <div className="flex flex-wrap gap-2">
                    {presets.map(p => (
                       <button 
                          key={p.label}
                          onClick={() => setPreset(p.w, p.h)}
                          className="px-4 py-2 rounded-xl bg-background border border-card-border text-xs font-bold hover:border-primary hover:text-primary transition-all"
                       >
                          {p.label}
                       </button>
                    ))}
                 </div>
             </div>
          </div>

          {/* Results Visualizer */}
          <div className="flex flex-col gap-6">
              <div className="bg-primary/5 rounded-[32px] border border-primary/20 p-8 flex flex-col items-center justify-center text-center space-y-2 shadow-inner">
                  <span className="text-xs font-black text-primary uppercase tracking-[0.2em]">Current Ratio</span>
                  <span className="text-6xl font-black text-foreground drop-shadow-md">{ratio}</span>
                  <span className="text-sm font-bold text-text-muted">{(width / height).toFixed(3)} decimal</span>
              </div>

              <div className="bg-card rounded-[32px] border border-card-border p-6 flex-1 flex flex-col">
                  <span className="text-xs font-black text-text-muted uppercase tracking-widest mb-4 ml-1">Preview</span>
                  <div className="flex-1 min-h-[200px] bg-background rounded-2xl border border-card-border/50 flex items-center justify-center p-8 relative overflow-hidden">
                      {/* Grid Background */}
                      <div className="absolute inset-0 opacity-[0.03]" style={{backgroundImage: 'radial-gradient(var(--primary) 1px, transparent 0)', backgroundSize: '20px 20px'}}></div>
                      
                      <div 
                         className="bg-primary shadow-2xl transition-all duration-500 rounded-lg relative"
                         style={{ 
                            aspectRatio: `${width} / ${height}`,
                            width: width >= height ? '100%' : 'auto',
                            height: height > width ? '100%' : 'auto',
                            maxHeight: '100%',
                            maxWidth: '100%'
                         }}
                      >
                         <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-background/50 uppercase tracking-tighter">
                            {width}x{height}
                         </div>
                      </div>
                  </div>
              </div>
          </div>
       </div>
    </div>
  );
}
