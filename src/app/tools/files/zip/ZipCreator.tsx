"use client";
import React from 'react';
import { useZipCreator } from '@/hooks/useZipCreator';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { saveAs } from 'file-saver';

export function ZipCreator() {
  const { 
    files, 
    addFiles, 
    removeFile, 
    createZip,
    isProcessing,
    progress,
    resultBlob,
    clearAll,
    error
  } = useZipCreator();

  const handleDownload = () => {
    if (resultBlob) {
       saveAs(resultBlob, `archive_${Date.now()}.zip`);
    }
  };

  return (
    <div className="space-y-8">
      {/* Upload Area */}
      <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
         <DropZone onFilesAdded={addFiles} disabled={isProcessing} />
         
         <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-6 p-4 bg-background rounded-xl border border-card-border">
            <div className="w-full text-center md:text-left">
                <span className="text-sm font-medium text-text-muted">{files.length} files selected</span>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
                <Button 
                   variant="secondary" 
                   onClick={clearAll} 
                   disabled={files.length === 0 || isProcessing}
                   className="flex-1 md:flex-none"
                >
                   Clear All
                </Button>
                {resultBlob ? (
                    <Button 
                       onClick={handleDownload} 
                       className="flex-1 md:flex-none min-w-[140px]"
                       variant="primary"
                    >
                       Download ZIP
                    </Button>
                ) : (
                    <Button 
                       onClick={() => createZip()} 
                       isLoading={isProcessing}
                       disabled={files.length === 0 || isProcessing}
                       className="flex-1 md:flex-none min-w-[140px]"
                    >
                       {isProcessing ? `Creating... ${progress.toFixed(0)}%` : 'Create ZIP'}
                    </Button>
                )}
            </div>
         </div>
      </div>

      {error && (
         <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl text-center">
             {error}
         </div>
      )}

      {/* File List */}
      <div className="space-y-2">
         {files.map(item => (
            <div key={item.id} className="flex items-center justify-between p-3 bg-card border border-card-border rounded-lg">
                <div className="flex items-center gap-3 truncate">
                    <span className="text-2xl">📄</span>
                    <span className="truncate max-w-[200px] md:max-w-md">{item.file.name}</span>
                    <span className="text-xs text-text-muted">({(item.file.size / 1024).toFixed(1)} KB)</span>
                </div>
                <button 
                  onClick={() => removeFile(item.id)}
                  className="text-text-muted hover:text-danger px-2"
                  disabled={isProcessing}
                >
                  ×
                </button>
            </div>
         ))}
      </div>
    </div>
  );
}
