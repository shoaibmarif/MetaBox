"use client";
import React, { useEffect } from 'react';
import { useImageResizer } from '@/hooks/useImageResizer';
import { DropZone } from '@/components/DropZone';
import { FileCard } from '@/components/FileCard';
import { Button } from '@/components/Button';
import { Slider } from '@/components/Slider';
import { useZipCreator } from '@/hooks/useZipCreator';

export function ImageResizer() {
   const {
      files,
      addFiles,
      removeFile,
      updateDimensions,
      dimensions,
      isProcessing,
      startResize,
      clearAll,
      totalProcessingTime
   } = useImageResizer();

   const {
      createZip,
      isProcessing: isZipping,
      resultBlob
   } = useZipCreator();

   const handleDownloadAll = () => {
      const completedFiles = files
         .filter(f => f.status === 'completed' && f.result)
         .map(f => f.result as File);

      if (completedFiles.length === 0) return;
      createZip(completedFiles);
   };

   useEffect(() => {
      if (resultBlob) {
         const url = URL.createObjectURL(resultBlob);
         const a = document.createElement('a');
         a.href = url;
         a.download = `megabox-resized-${new Date().toISOString().split('T')[0]}.zip`;
         document.body.appendChild(a);
         a.click();
         document.body.removeChild(a);
         URL.revokeObjectURL(url);
      }
   }, [resultBlob]);

   // Helper for stats
   const totalOriginal = files.reduce((acc, f) => acc + f.originalSize, 0);
   const totalResized = files.reduce((acc, f) => acc + (f.resultSize || 0), 0);

   const formatSize = (bytes: number) => {
      if (bytes === 0) return '0 B';
      const k = 1024;
      const sizes = ['B', 'KB', 'MB', 'GB'];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
   };

   return (
      <div className="space-y-8">
         <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
            <DropZone onFilesAdded={addFiles} disabled={isProcessing} />

            {/* Controls */}
            {files.length > 0 && (
               <div className="mt-6 p-4 bg-background rounded-xl border border-card-border animate-fade-in">
                  <div className="flex flex-col gap-5">
                     <div className="flex items-center justify-between">
                        <h3 className="text-xs font-black text-text-muted uppercase tracking-wider">Resize Settings</h3>
                        {isProcessing && <span className="text-xs text-primary animate-pulse font-bold">Processing...</span>}
                     </div>

                     {/* Mode Selection */}
                     <div className="flex gap-4 border-b border-card-border pb-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                           <input
                              type="radio"
                              name="mode"
                              checked={dimensions.mode === 'percentage'}
                              onChange={() => updateDimensions({ ...dimensions, mode: 'percentage' })}
                              className="w-4 h-4 text-primary bg-background border-card-border focus:ring-primary"
                           />
                           <span className="text-sm font-bold text-foreground">By Percentage</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                           <input
                              type="radio"
                              name="mode"
                              checked={dimensions.mode === 'dimensions'}
                              onChange={() => updateDimensions({ ...dimensions, mode: 'dimensions' })}
                              className="w-4 h-4 text-primary bg-background border-card-border focus:ring-primary"
                           />
                           <span className="text-sm font-bold text-foreground">By Dimensions (Px)</span>
                        </label>
                     </div>

                     {/* Inputs based on mode */}
                     {dimensions.mode === 'percentage' ? (
                        <div className="space-y-4">
                           <Slider
                              label={`Scale: ${dimensions.percentage}%`}
                              value={dimensions.percentage || 50}
                              min={1}
                              max={200}
                              step={1}
                              onChange={(val) => updateDimensions({ ...dimensions, percentage: val })}
                           />
                           <p className="text-xs text-text-muted">Scale images relative to their original size.</p>
                        </div>
                     ) : (
                        <div className="grid grid-cols-2 gap-4">
                           <div className="space-y-1">
                              <label className="text-xs font-bold text-text-muted">Width (px)</label>
                              <input
                                 type="number"
                                 placeholder="Auto"
                                 value={dimensions.width || ''}
                                 onChange={(e) => updateDimensions({ ...dimensions, width: e.target.value ? parseInt(e.target.value) : undefined })}
                                 className="w-full px-3 py-2 bg-card border border-card-border rounded-lg text-sm focus:border-primary outline-none transition-all"
                              />
                           </div>
                           <div className="space-y-1">
                              <label className="text-xs font-bold text-text-muted">Height (px)</label>
                              <input
                                 type="number"
                                 placeholder="Auto"
                                 value={dimensions.height || ''}
                                 onChange={(e) => updateDimensions({ ...dimensions, height: e.target.value ? parseInt(e.target.value) : undefined })}
                                 className="w-full px-3 py-2 bg-card border border-card-border rounded-lg text-sm focus:border-primary outline-none transition-all"
                              />
                           </div>
                           <div className="col-span-2">
                              <label className="flex items-center gap-2 cursor-pointer">
                                 <input
                                    type="checkbox"
                                    checked={dimensions.maintainAspectRatio}
                                    onChange={(e) => updateDimensions({ ...dimensions, maintainAspectRatio: e.target.checked })}
                                    className="w-4 h-4 rounded text-primary bg-background border-card-border focus:ring-primary"
                                 />
                                 <span className="text-sm text-text-muted">Maintain Aspect Ratio</span>
                              </label>
                           </div>
                        </div>
                     )}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-4 border-t border-card-border/50">
                     <Button
                        variant="secondary"
                        onClick={clearAll}
                        disabled={files.length === 0}
                        className="flex-1"
                     >
                        Clear Queue
                     </Button>
                     <Button
                        onClick={handleDownloadAll}
                        isLoading={isZipping}
                        disabled={!files.some(f => f.status === 'completed')}
                        className="flex-1"
                     >
                        {isZipping ? 'Zipping...' : 'Download (ZIP)'}
                     </Button>
                     <Button
                        onClick={startResize}
                        disabled={files.length === 0 || isProcessing}
                        variant="primary"
                        className="flex-1"
                     >
                        {isProcessing ? 'Resizing...' : 'Resize All'}
                     </Button>
                  </div>
               </div>
            )}
         </div>

         {/* Stats */}
         {files.length > 0 && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in">
               <div className="bg-card p-4 rounded-xl border border-card-border text-center">
                  <div className="text-sm text-text-muted mb-1">Images</div>
                  <div className="text-xl font-bold">{files.length}</div>
               </div>
               <div className="bg-card p-4 rounded-xl border border-card-border text-center">
                  <div className="text-sm text-text-muted mb-1">Original Size</div>
                  <div className="text-xl font-bold">{formatSize(totalOriginal)}</div>
               </div>
               <div className="bg-card p-4 rounded-xl border border-card-border text-center">
                  <div className="text-sm text-text-muted mb-1">Resized Size</div>
                  <div className="text-xl font-bold text-primary">{formatSize(totalResized)}</div>
               </div>
               <div className="bg-card p-4 rounded-xl border border-card-border text-center">
                  <div className="text-sm text-text-muted mb-1">Time</div>
                  <div className="text-xl font-bold text-amber-500">{totalProcessingTime ? `${(totalProcessingTime / 1000).toFixed(2)}s` : '...'}</div>
               </div>
            </div>
         )}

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
