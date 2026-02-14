"use client";
import React from 'react';
import { useCompression } from '@/hooks/useCompression';
import { DropZone } from '@/components/DropZone';
import { FileCard } from '@/components/FileCard';
import { Button } from '@/components/Button';
import { Slider } from '@/components/Slider';
import { useZipCreator } from '@/hooks/useZipCreator';
import { Tooltip } from '@/components/Tooltip';

export function ImageCompressor() {
   const {
      files,
      addFiles,
      removeFile,
      updateQuality,
      quality,
      removeExif,
      updateRemoveExif,
      isProcessing,
      startCompression,
      clearAll,
      totalProcessingTime
   } = useCompression();

   const {
      createZip,
      isProcessing: isZipping,
      progress: zipProgress,
      resultBlob
   } = useZipCreator();

   // Handle Download All
   const handleDownloadAll = () => {
      const completedFiles = files
         .filter(f => f.status === 'completed' && f.result)
         .map(f => f.result as File);

      if (completedFiles.length === 0) return;
      createZip(completedFiles);
   };

   // Effect to trigger download when resultBlob is ready
   React.useEffect(() => {
      if (resultBlob) {
         const url = URL.createObjectURL(resultBlob);
         const a = document.createElement('a');
         a.href = url;
         a.download = `megabox-compressed-${new Date().toISOString().split('T')[0]}.zip`;
         document.body.appendChild(a);
         a.click();
         document.body.removeChild(a);
         URL.revokeObjectURL(url);
      }
   }, [resultBlob]);

   // Stats
   const totalOriginal = files.reduce((acc, f) => acc + f.originalSize, 0);
   const totalCompressed = files.reduce((acc, f) => {
      // If outputs, sum them? Or just take primary result?
      // User sees savings. If converting to multiple, savings is ambiguous.
      // Let's stick to primary result for stats to avoid confusion, or sum of all outputs?
      // Usually "savings" implies vs original. If I produce 3 files, the total size might be > original.
      // Let's use primary result size for the summary stats.
      return acc + (f.resultSize || f.originalSize);
   }, 0);
   const totalSavings = totalOriginal - totalCompressed;
   const savingsPercent = totalOriginal > 0 ? Math.round((totalSavings / totalOriginal) * 100) : 0;

   const formatSize = (bytes: number) => {
      if (bytes === 0) return '0 B';
      const k = 1024;
      const sizes = ['B', 'KB', 'MB', 'GB'];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
   };

   const formatTime = (ms: number) => {
      if (isProcessing) return 'N/A';
      if (!ms || ms === 0) return '0ms';
      if (ms < 1000) return `${ms}ms`;
      return `${(ms / 1000).toFixed(2)}s`;
   };

   return (
      <div className="space-y-8">
         {/* Upload Area */}
         <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
            <DropZone onFilesAdded={addFiles} disabled={isProcessing} />

            <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-6 p-4 bg-background rounded-xl border border-card-border">
               <div className="w-full md:w-1/2 flex flex-col gap-5">
                  <h3 className="text-xs font-black text-text-muted uppercase tracking-[0.2em]">Compression Settings</h3>

                  <div className="flex flex-col gap-4">
                     {/* EXIF Toggle */}
                     <label className="flex items-center gap-3 cursor-pointer group w-fit">
                        <div className="relative">
                           <input
                              type="checkbox"
                              checked={removeExif}
                              onChange={(e) => updateRemoveExif(e.target.checked)}
                              className="sr-only"
                           />
                           <div className={`w-10 h-5 rounded-full border-2 transition-all ${removeExif ? 'bg-primary border-primary' : 'bg-background border-card-border group-hover:border-primary/50'}`}>
                              <div className={`absolute top-1 w-3 h-3 rounded-full bg-white shadow-sm transition-all ${removeExif ? 'left-6' : 'left-1'}`} />
                           </div>
                        </div>
                        <div className="text-sm font-bold text-foreground flex items-center gap-1.5 whitespace-nowrap">
                           Remove Metadata (EXIF)
                           <Tooltip content="Exchangeable Image File Format (EXIF) contains camera settings, location, and date metadata. Removing it protects your privacy and reduces file size.">
                              <span className="w-4 h-4 rounded-full bg-card-border/50 text-[10px] flex items-center justify-center text-text-muted cursor-help">?</span>
                           </Tooltip>
                        </div>
                     </label>

                     {/* Quality Slider */}
                     <div className="space-y-3">
                        <Slider
                           label="Image Quality"
                           value={Math.round(quality * 100)}
                           min={10}
                           max={100}
                           step={5}
                           onChange={(val) => updateQuality(val / 100)}
                           formatValue={(val) => `${val}%`}
                        />
                        <p className="text-[11px] text-text-muted opacity-70 italic">
                           * Recommended quality: 75-85% for best size/quality balance.
                        </p>
                     </div>

                  </div>
               </div>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
               <Button
                  variant="secondary"
                  onClick={clearAll}
                  disabled={files.length === 0}
                  className="flex-1 md:flex-none"
               >
                  Clear All
               </Button>
               <Button
                  onClick={handleDownloadAll}
                  isLoading={isZipping}
                  disabled={files.length === 0 || !files.some(f => f.status === 'completed')}
                  className="flex-1 md:flex-none min-w-[170px]"
               >
                  {isZipping ? `Zipping ${Math.round(zipProgress)}%` : 'Download All (ZIP)'}
               </Button>
            </div>
         </div>

         {/* Stats Summary */}
         {files.length > 0 && (
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 animate-fade-in">
               <div className="bg-card p-4 rounded-xl border border-card-border text-center">
                  <div className="text-sm text-text-muted mb-1">Images</div>
                  <div className="text-xl font-bold">{files.length}</div>
               </div>
               <div className="bg-card p-4 rounded-xl border border-card-border text-center">
                  <div className="text-sm text-text-muted mb-1">Total Size</div>
                  <div className="text-xl font-bold">{formatSize(totalOriginal)}</div>
               </div>
               <div className="bg-card p-4 rounded-xl border border-card-border text-center">
                  <div className="text-sm text-text-muted mb-1">Expected Size</div>
                  <div className="text-xl font-bold text-primary">{formatSize(totalCompressed)}</div>
               </div>
               <div className="bg-card p-4 rounded-xl border border-card-border text-center">
                  <div className="text-sm text-text-muted mb-1">Savings</div>
                  <div className="text-xl font-bold text-success">-{savingsPercent}%</div>
               </div>
               <div className="bg-card p-4 rounded-xl border border-card-border text-center">
                  <div className="text-sm text-text-muted mb-1">Processing Time</div>
                  <div className="text-xl font-bold text-amber-500">{formatTime(totalProcessingTime || 0)}</div>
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
