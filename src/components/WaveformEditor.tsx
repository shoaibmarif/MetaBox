"use client";
import React, { useEffect, useRef, useState } from 'react';
import WaveSurfer from 'wavesurfer.js';
import RegionsPlugin from 'wavesurfer.js/dist/plugins/regions.esm.js';

interface WaveformEditorProps {
  file: File;
  onRangeChange: (start: number, end: number) => void;
}

export function WaveformEditor({ file, onRangeChange }: WaveformEditorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const wavesurferRef = useRef<WaveSurfer | null>(null);
  const regionsRef = useRef<any>(null); // Type safety loose for plugin
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;

    // Create WaveSurfer
    const ws = WaveSurfer.create({
      container: containerRef.current,
      waveColor: '#4b5563',
      progressColor: '#3b82f6',
      cursorColor: '#ef4444',
      barWidth: 2,
      barGap: 3,
      barRadius: 3,
      height: 128,
      normalize: true,
      minPxPerSec: 50,
    });

    // Initialize Regions Plugin
    const wsRegions = ws.registerPlugin(RegionsPlugin.create());
    regionsRef.current = wsRegions;

    // Load file
    const url = URL.createObjectURL(file);
    ws.load(url);

    ws.on('ready', () => {
      setDuration(ws.getDuration());
      const total = ws.getDuration();
      
      // Default region: Middle 50%
      const start = total * 0.25;
      const end = total * 0.75;
      
      wsRegions.addRegion({
        start,
        end,
        color: 'rgba(59, 130, 246, 0.2)', // Primary with opacity
        drag: true,
        resize: true,
      });
      
      onRangeChange(start, end);
    });

    ws.on('play', () => setIsPlaying(true));
    ws.on('pause', () => setIsPlaying(false));
    ws.on('finish', () => setIsPlaying(false));

    // Region events
    wsRegions.on('region-updated', (region: any) => {
       onRangeChange(region.start, region.end);
    });
    
    // Play region on click
    wsRegions.on('region-clicked', (region: any, e: MouseEvent) => {
        e.stopPropagation(); // Prevent seeking
        region.play();
    });

    wavesurferRef.current = ws;

    return () => {
      ws.destroy();
      URL.revokeObjectURL(url);
    };
  }, [file]);

  const togglePlay = () => {
    wavesurferRef.current?.playPause();
  };

  return (
    <div className="space-y-4">
       <div ref={containerRef} className="rounded-xl border border-card-border bg-card-bg/50 p-4" />
       
       <div className="flex items-center justify-between">
          <button 
             onClick={togglePlay}
             className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors"
          >
             {isPlaying ? (
                 <>
                   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
                   Pause
                 </>
             ) : (
                 <>
                   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                   Play
                 </>
             )}
          </button>
          
          <div className="text-sm font-mono text-text-muted">
             {duration > 0 ? `${duration.toFixed(2)}s` : 'Loading...'}
          </div>
       </div>
    </div>
  );
}
