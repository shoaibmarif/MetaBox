"use client";
import React, { useState, useEffect } from 'react';
import { useImageFilters, FilterOptions } from '@/hooks/useImageFilters';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { Slider } from '@/components/Slider';
import clsx from 'clsx';
import { FileCard } from '@/components/FileCard';

const DEFAULT_FILTERS: FilterOptions = {
   brightness: 100,
   contrast: 100,
   saturate: 100,
   grayscale: 0,
   sepia: 0,
   blur: 0,
   invert: 0
};

const PRESETS = [
   { name: 'Normal', filters: { ...DEFAULT_FILTERS } },
   { name: 'Grayscale', filters: { ...DEFAULT_FILTERS, grayscale: 100 } },
   { name: 'Sepia', filters: { ...DEFAULT_FILTERS, sepia: 100 } },
   { name: 'Vintage', filters: { ...DEFAULT_FILTERS, sepia: 50, contrast: 120, brightness: 90 } },
   { name: 'Cool', filters: { ...DEFAULT_FILTERS, saturate: 150, brightness: 110 } }, // Hue rotate not supported in worker yet
   { name: 'Warm', filters: { ...DEFAULT_FILTERS, sepia: 30, saturate: 140 } },
   { name: 'Dramatic', filters: { ...DEFAULT_FILTERS, contrast: 150, saturate: 120 } },
   { name: 'Invert', filters: { ...DEFAULT_FILTERS, invert: 100 } },
];

export function ImageFilters() {
   const {
      files,
      addFiles,
      removeFile,
      selectedFileId,
      selectFile,
      applyFilter,
      isProcessing,
      clearAll
   } = useImageFilters();

   const [filters, setFilters] = useState<FilterOptions>(DEFAULT_FILTERS);
   const selectedFile = files.find(f => f.id === selectedFileId);

   // When file changes, reset filters? Or keep them?
   // Let's keep them so user can apply same filter to next image easily.
   // But usually we want to see original first?
   // User preference. Let's keep them for "Batch-like" feel.

   const handleApply = () => {
      if (!selectedFile) return;
      applyFilter(selectedFile.id, filters);
   };

   // Effect to trigger download when result is ready
   useEffect(() => {
      if (selectedFile?.status === 'completed' && selectedFile.result) {
         const url = URL.createObjectURL(selectedFile.result);
         const a = document.createElement('a');
         a.href = url;
         a.download = `filtered-${selectedFile.file.name}`;
         document.body.appendChild(a);
         a.click();
         document.body.removeChild(a);
         URL.revokeObjectURL(url);
      }
   }, [selectedFile?.status, selectedFile?.result]);

   const getFilterString = () => {
      return `
          brightness(${filters.brightness}%) 
          contrast(${filters.contrast}%) 
          saturate(${filters.saturate}%) 
          grayscale(${filters.grayscale}%) 
          sepia(${filters.sepia}%) 
          blur(${filters.blur}px) 
          invert(${filters.invert}%)
      `;
   };

   return (
      <div className="space-y-8">
         {/* Upload Area */}
         {files.length === 0 ? (
            <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
               <DropZone onFilesAdded={addFiles} disabled={isProcessing} accept={{ 'image/*': [] }} />
            </div>
         ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[700px]">

               {/* File List */}
               <div className="lg:col-span-1 flex flex-col gap-4 bg-card border border-card-border rounded-2xl p-4 overflow-y-auto">
                  <div className="flex justify-between items-center mb-2">
                     <h3 className="font-bold text-lg">Files</h3>
                     <Button variant="secondary" onClick={clearAll}>Clear All</Button>
                  </div>
                  {files.map(file => (
                     <div
                        key={file.id}
                        onClick={() => selectFile(file.id)}
                        className={clsx(
                           "p-3 rounded-xl border cursor-pointer transition-all flex items-center gap-3",
                           selectedFileId === file.id
                              ? "border-primary bg-primary/5"
                              : "border-card-border hover:border-primary/50"
                        )}
                     >
                        <img src={file.thumbnail} alt="" className="w-12 h-12 object-cover rounded-lg bg-card-bg" />
                        <div className="min-w-0 flex-1">
                           <p className="text-sm font-medium truncate">{file.file.name}</p>
                           <p className="text-xs text-text-muted">{(file.file.size / 1024).toFixed(1)} KB</p>
                        </div>
                     </div>
                  ))}
                  <div className="mt-4">
                     <DropZone onFilesAdded={addFiles} className="h-32" />
                  </div>
               </div>

               {/* Editor Area */}
               <div className="lg:col-span-2 flex flex-col bg-card border border-card-border rounded-2xl overflow-hidden">
                  {selectedFile ? (
                     <>
                        <div className="relative flex-1 bg-[#1a1a1a] min-h-[300px] flex items-center justify-center overflow-hidden p-8">
                           {/* Image Preview with CSS Filter */}
                           <img
                              src={selectedFile.thumbnail}
                              alt="Preview"
                              className="max-w-full max-h-full object-contain shadow-2xl transition-all duration-200"
                              style={{
                                 filter: getFilterString()
                              }}
                           />
                        </div>

                        {/* Controls */}
                        <div className="p-4 bg-background border-t border-card-border flex flex-col gap-6 h-[320px] overflow-y-auto">

                           {/* Presets */}
                           <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
                              {PRESETS.map(preset => (
                                 <button
                                    key={preset.name}
                                    onClick={() => setFilters(preset.filters)}
                                    className="flex flex-col items-center gap-2 min-w-[70px] group"
                                 >
                                    <div className="w-16 h-16 rounded-lg overflow-hidden border border-card-border group-hover:border-primary transition-colors">
                                       <img
                                          src={selectedFile.thumbnail}
                                          alt={preset.name}
                                          className="w-full h-full object-cover"
                                          style={{
                                             filter: `
                                                        brightness(${preset.filters.brightness}%) 
                                                        contrast(${preset.filters.contrast}%) 
                                                        saturate(${preset.filters.saturate}%) 
                                                        grayscale(${preset.filters.grayscale}%) 
                                                        sepia(${preset.filters.sepia}%) 
                                                        blur(${preset.filters.blur}px) 
                                                        invert(${preset.filters.invert}%)
                                                    `
                                          }}
                                       />
                                    </div>
                                    <span className="text-xs font-medium text-text-muted group-hover:text-foreground">{preset.name}</span>
                                 </button>
                              ))}
                           </div>

                           {/* Sliders */}
                           <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                              <Slider label="Brightness" value={filters.brightness} min={0} max={200} onChange={(v) => setFilters(f => ({ ...f, brightness: v }))} formatValue={(v) => `${v}%`} />
                              <Slider label="Contrast" value={filters.contrast} min={0} max={200} onChange={(v) => setFilters(f => ({ ...f, contrast: v }))} formatValue={(v) => `${v}%`} />
                              <Slider label="Saturation" value={filters.saturate} min={0} max={200} onChange={(v) => setFilters(f => ({ ...f, saturate: v }))} formatValue={(v) => `${v}%`} />
                              <Slider label="Blur" value={filters.blur} min={0} max={20} step={1} onChange={(v) => setFilters(f => ({ ...f, blur: v }))} formatValue={(v) => `${v}px`} />
                              <Slider label="Warmth (Sepia)" value={filters.sepia} min={0} max={100} onChange={(v) => setFilters(f => ({ ...f, sepia: v }))} formatValue={(v) => `${v}%`} />
                              <Slider label="Grayscale" value={filters.grayscale} min={0} max={100} onChange={(v) => setFilters(f => ({ ...f, grayscale: v }))} formatValue={(v) => `${v}%`} />
                           </div>

                           <div className="flex justify-end pt-2">
                              <Button onClick={handleApply} isLoading={isProcessing || selectedFile.status === 'processing'} className="w-full md:w-auto">
                                 Apply & Download
                              </Button>
                           </div>
                        </div>
                     </>
                  ) : (
                     <div className="flex items-center justify-center h-full text-text-muted">
                        Select an image to start editing
                     </div>
                  )}
               </div>
            </div>
         )}
      </div>
   );
}
