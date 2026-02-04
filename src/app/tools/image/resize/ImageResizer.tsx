"use client";
import React from 'react';
import { useImageResizer } from '@/hooks/useImageResizer';
import { DropZone } from '@/components/DropZone';
import { FileCard } from '@/components/FileCard';
import { Button } from '@/components/Button';
import { Slider } from '@/components/Slider';

export function ImageResizer() {
  const { 
    files, 
    addFiles, 
    removeFile, 
    updateDimensions,
    dimensions, 
    isProcessing, 
    startResize, 
    clearAll 
  } = useImageResizer();

  return (
    <div className="space-y-8">
      {/* Upload Area */}
      <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
         <DropZone onFilesAdded={addFiles} disabled={isProcessing} />
         
         <div className="mt-6 p-4 bg-background rounded-xl border border-card-border space-y-4">
            <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                    <Slider 
                        label="Scale Percentage" 
                        value={dimensions.percentage || 100} 
                        min={10} 
                        max={100} 
                        step={5}
                        onChange={(val) => updateDimensions({ ...dimensions, percentage: val })}
                        formatValue={(val) => `${val}%`}
                    />
                    <p className="text-xs text-text-muted mt-2">
                        Resize by percentage. (Custom width/height controls coming soon)
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-3 justify-end pt-2 border-t border-card-border">
                <Button 
                   variant="secondary" 
                   onClick={clearAll} 
                   disabled={files.length === 0 || isProcessing}
                >
                   Clear All
                </Button>
                <Button 
                   onClick={startResize} 
                   isLoading={isProcessing}
                   disabled={files.length === 0 || isProcessing || files.every(f => f.status === 'completed')}
                   className="min-w-[140px]"
                >
                   {isProcessing ? 'Resizing...' : 'Resize All'}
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
