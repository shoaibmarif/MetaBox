"use client";
import React, { useState, useRef } from 'react';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';
import exifr from 'exifr';
import clsx from 'clsx';

export function EXIFTool() {
  const [file, setFile] = useState<File | null>(null);
  const [metadata, setMetadata] = useState<any>(null);
  const [isStripping, setIsStripping] = useState(false);
  const [imageSrc, setImageSrc] = useState<string | null>(null);

  const handleFilesAdded = async (files: File[]) => {
    if (files.length > 0) {
      const f = files[0];
      setFile(f);
      
      // Load preview
      const reader = new FileReader();
      reader.onload = (e) => setImageSrc(e.target?.result as string);
      reader.readAsDataURL(f);

      // Parse metadata
      try {
        const data = await exifr.parse(f, {
            pick: ['Make', 'Model', 'DateTimeOriginal', 'ExposureTime', 'FNumber', 'ISO', 'FocalLength', 'Software', 'GPSLatitude', 'GPSLongitude'],
            reviveValues: true
        });
        setMetadata(data || {});
      } catch (err) {
        setMetadata({});
      }
    }
  };

  const stripMetadata = async () => {
    if (!file) return;
    setIsStripping(true);

    // Technique: Draw to canvas and output as blob. 
    // This effectively "strips" metadata because Canvas only keeps pixel data.
    const img = new Image();
    img.src = URL.createObjectURL(file);
    img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0);
        
        canvas.toBlob((blob) => {
            if (blob) {
                saveAs(blob, `privacy-${file.name}`);
            }
            setIsStripping(false);
        }, file.type);
    };
  };

  if (!file) {
    return (
      <div className="bg-card rounded-[40px] border border-card-border p-12 shadow-2xl max-w-4xl mx-auto">
         <DropZone onFilesAdded={handleFilesAdded} />
         <p className="text-center text-[10px] text-text-muted mt-8 font-black uppercase tracking-[0.2em]">
            Metadata is processed entirely in your browser. No data is uploaded.
         </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in max-w-6xl mx-auto">
      {/* Meta side */}
      <div className="space-y-6">
        <div className="bg-card p-10 rounded-[40px] border border-card-border shadow-2xl space-y-8">
           <div className="flex items-center justify-between">
              <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Metadata Inspector</span>
              <span className="text-[10px] font-bold text-text-muted bg-white/5 px-3 py-1 rounded-full">{file.name}</span>
           </div>

           {metadata && Object.keys(metadata).length > 0 ? (
             <div className="grid grid-cols-1 gap-3">
                {Object.entries(metadata).map(([key, val]) => (
                   <div key={key} className="flex justify-between items-center p-4 bg-background border border-card-border rounded-2xl group hover:border-primary/50 transition-all">
                      <span className="text-[10px] font-black text-text-muted uppercase tracking-widest">{key}</span>
                      <span className="text-xs font-bold text-foreground">
                        {typeof val === 'object' ? JSON.stringify(val) : String(val)}
                      </span>
                   </div>
                ))}
             </div>
           ) : (
             <div className="py-12 border-2 border-dashed border-card-border rounded-3xl flex flex-col items-center justify-center opacity-40">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                <p className="text-xs font-bold mt-4">No metadata found or format unsupported</p>
             </div>
           )}

           <div className="pt-6 space-y-3">
               <Button onClick={stripMetadata} variant="primary" className="w-full py-6 bg-red-500/10 border-red-500/20 text-red-500 hover:bg-red-500 hover:text-white transition-all">
                  {isStripping ? 'Stripping Privacy Tags...' : 'Remove All Metadata & Download'}
               </Button>
               <Button onClick={() => { setFile(null); setMetadata(null); }} variant="secondary" className="w-full">
                  Load Different Image
               </Button>
           </div>
        </div>
      </div>

      {/* Preview side */}
      <div className="bg-card p-4 rounded-[40px] border border-card-border shadow-2xl flex items-center justify-center overflow-hidden">
        {imageSrc ? (
            <img src={imageSrc} alt="Preview" className="max-w-full h-auto rounded-3xl shadow-2xl border border-card-border" />
        ) : (
            <div className="animate-pulse bg-white/5 w-64 h-64 rounded-3xl" />
        )}
      </div>
    </div>
  );
}
