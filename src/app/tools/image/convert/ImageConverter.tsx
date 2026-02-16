"use client";
import React, { useEffect } from 'react';
import { useCompression } from '@/hooks/useCompression';
import { DropZone } from '@/components/DropZone';
import { FileCard } from '@/components/FileCard';
import { Button } from '@/components/Button';
import { useZipCreator } from '@/hooks/useZipCreator';

export function ImageConverter() {
   const {
      files,
      addFiles,
      removeFile,
      isProcessing,
      startCompression,
      clearAll,
      totalProcessingTime,
      setAutoConvert,
      targetFormats,
      setTargetFormats
   } = useCompression();

   const {
      createZip,
      isProcessing: isZipping,
      progress: zipProgress,
      resultBlob
   } = useZipCreator();

   // Initialize defaults
   useEffect(() => {
      setAutoConvert(true);
      if (targetFormats.length === 0) {
         setTargetFormats(['image/jpeg']);
      }
   }, []);

   const handleDownloadAll = () => {
      // Collect all available results (hydrated blobs)
      const completedFiles = files
         .flatMap(f => f.outputs && f.outputs.length > 0 ? f.outputs.map(o => o.blob) : [f.result])
         .filter((b): b is File => b instanceof File || b instanceof Blob);

      if (completedFiles.length === 0) return;
      createZip(completedFiles as File[]);
   };

   useEffect(() => {
      if (resultBlob) {
         const url = URL.createObjectURL(resultBlob);
         const a = document.createElement('a');
         a.href = url;
         a.download = `megabox-converted-${new Date().toISOString().split('T')[0]}.zip`;
         document.body.appendChild(a);
         a.click();
         document.body.removeChild(a);
         URL.revokeObjectURL(url);
      }
   }, [resultBlob]);

   // Stats
   const totalOriginal = files.reduce((acc, f) => acc + f.originalSize, 0);
   const totalConverted = files.reduce((acc, f) => {
      // If outputs exist, sum their sizes, else if result exists use that
      const outSize = f.outputs?.reduce((s, o) => s + (o.size || 0), 0);
      return acc + (outSize || f.resultSize || 0);
   }, 0);

   const formatSize = (bytes: number) => {
      if (bytes === 0) return '0 B';
      const k = 1024;
      const sizes = ['B', 'KB', 'MB', 'GB'];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
   };

   const formatTime = (ms: number | null) => {
      if (isProcessing) return '...';
      if (!ms) return '0ms';
      if (ms < 1000) return `${ms}ms`;
      return `${(ms / 1000).toFixed(2)}s`;
   };

   const availableFormats = [
      { label: 'JPG', mime: 'image/jpeg' },
      { label: 'PNG', mime: 'image/png' },
      { label: 'WebP', mime: 'image/webp' },
      { label: 'BMP', mime: 'image/bmp' },
   ];

   const handleFormatChange = (mime: string) => {
      setTargetFormats([mime]);
   };

   return (
      <div className="space-y-8">
         <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
            <DropZone onFilesAdded={addFiles} disabled={isProcessing} />

            {/* Controls */}
            {files.length > 0 && (
               <div className="mt-6 p-4 bg-background rounded-xl border border-card-border animate-fade-in">
                  <div className="flex flex-col gap-4">
                     <div className="flex items-center justify-between">
                        <h3 className="text-xs font-black text-text-muted uppercase tracking-wider">Conversion Settings</h3>
                        {isProcessing && <span className="text-xs text-primary animate-pulse font-bold">Processing...</span>}
                     </div>

                     <div className="flex flex-wrap gap-2">
                        {availableFormats.map(fmt => (
                           <button
                              key={fmt.mime}
                              onClick={() => handleFormatChange(fmt.mime)}
                              disabled={isProcessing}
                              className={`px-4 py-2 rounded-lg text-sm font-bold border transition-all ${targetFormats.includes(fmt.mime)
                                    ? 'bg-primary text-white border-primary shadow-md shadow-primary/20'
                                    : 'bg-card text-text-muted border-card-border hover:border-primary/50'
                                 }`}
                           >
                              {fmt.label}
                           </button>
                        ))}
                     </div>
                     <p className="text-[11px] text-text-muted/70 italic">
                        * All files will be converted to {targetFormats[0]?.split('/')[1].toUpperCase() || 'JPG'}
                     </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-4 border-t border-card-border/50">
                     <Button
                        variant="secondary"
                        onClick={clearAll}
                        disabled={isProcessing}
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
                        onClick={startCompression}
                        disabled={isProcessing || !files.some(f => f.status !== 'completed')}
                        variant="primary"
                        className="flex-1"
                     >
                        {isProcessing ? 'Converting...' : 'Convert All'}
                     </Button>
                  </div>
               </div>
            )}
         </div>

         {/* Stats */}
         {files.length > 0 && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in">
               <div className="bg-card p-4 rounded-xl border border-card-border text-center">
                  <div className="text-sm text-text-muted mb-1">Total Files</div>
                  <div className="text-xl font-bold">{files.length}</div>
               </div>
               <div className="bg-card p-4 rounded-xl border border-card-border text-center">
                  <div className="text-sm text-text-muted mb-1">Source Size</div>
                  <div className="text-xl font-bold">{formatSize(totalOriginal)}</div>
               </div>
               <div className="bg-card p-4 rounded-xl border border-card-border text-center">
                  <div className="text-sm text-text-muted mb-1">Result Size</div>
                  <div className="text-xl font-bold text-primary">{formatSize(totalConverted)}</div>
               </div>
               <div className="bg-card p-4 rounded-xl border border-card-border text-center">
                  <div className="text-sm text-text-muted mb-1">Duration</div>
                  <div className="text-xl font-bold text-amber-500">{formatTime(totalProcessingTime)}</div>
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
