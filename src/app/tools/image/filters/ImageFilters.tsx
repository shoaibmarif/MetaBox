"use client";
import React from 'react';
import { useImageFilters } from '@/hooks/useImageFilters';
import { DropZone } from '@/components/DropZone';
import { FileCard } from '@/components/FileCard';
import { Button } from '@/components/Button';
import { Slider } from '@/components/Slider';

export function ImageFilters() {
  const { 
    files, 
    addFiles, 
    removeFile, 
    updateFilters,
    filters, 
    isProcessing, 
    applyFilters, 
    clearAll,
    resetFilters
  } = useImageFilters();

  return (
    <div className="space-y-8">
      {/* Upload Area */}
      <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
         <DropZone onFilesAdded={addFiles} disabled={isProcessing} />
         
         <div className="mt-6 p-4 bg-background rounded-xl border border-card-border space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Slider 
                    label="Brightness" 
                    value={filters.brightness} 
                    min={0} max={200} step={5}
                    onChange={(v) => updateFilters({...filters, brightness: v})}
                    formatValue={(v) => `${v}%`}
                />
                <Slider 
                    label="Contrast" 
                    value={filters.contrast} 
                    min={0} max={200} step={5}
                    onChange={(v) => updateFilters({...filters, contrast: v})}
                    formatValue={(v) => `${v}%`}
                />
                <Slider 
                    label="Saturation" 
                    value={filters.saturate} 
                    min={0} max={200} step={5}
                    onChange={(v) => updateFilters({...filters, saturate: v})}
                    formatValue={(v) => `${v}%`}
                />
                <Slider 
                    label="Blur" 
                    value={filters.blur} 
                    min={0} max={20} step={0.5}
                    onChange={(v) => updateFilters({...filters, blur: v})}
                    formatValue={(v) => `${v}px`}
                />
                <Slider 
                    label="Grayscale" 
                    value={filters.grayscale} 
                    min={0} max={100} step={5}
                    onChange={(v) => updateFilters({...filters, grayscale: v})}
                    formatValue={(v) => `${v}%`}
                />
                <Slider 
                    label="Sepia" 
                    value={filters.sepia} 
                    min={0} max={100} step={5}
                    onChange={(v) => updateFilters({...filters, sepia: v})}
                    formatValue={(v) => `${v}%`}
                />
            </div>

            <div className="flex items-center gap-3 justify-end pt-2 border-t border-card-border">
                <Button 
                   variant="ghost" 
                   onClick={resetFilters} 
                   disabled={isProcessing}
                >
                   Reset Filters
                </Button>
                <div className="flex-1"></div>
                <Button 
                   variant="secondary" 
                   onClick={clearAll} 
                   disabled={files.length === 0 || isProcessing}
                >
                   Clear All
                </Button>
                <Button 
                   onClick={applyFilters} 
                   isLoading={isProcessing}
                   disabled={files.length === 0 || isProcessing || files.every(f => f.status === 'completed')}
                   className="min-w-[140px]"
                >
                   {isProcessing ? 'Processing...' : 'Apply Filters'}
                </Button>
            </div>
         </div>
      </div>

      {/* File List */}
      <div className="space-y-3">
         {files.map(file => (
            <FileCard 
              key={file.id} 
              file={file} 
              onRemove={removeFile} 
            />
         ))}
      </div>
    </div>
  );
}
