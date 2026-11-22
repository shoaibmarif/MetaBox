import React, { useState } from 'react';
import { MediaFileState } from '../types';
import { Button } from './Button';
import { saveAs } from 'file-saver';
import { ComparisonModal } from './ComparisonModal';
import clsx from 'clsx';

interface FileCardProps {
  file: MediaFileState;
  onRemove: (id: string) => void;
  compact?: boolean;
  className?: string;
}

export const FileCard = React.memo(function FileCard({ file, onRemove, compact = false, className }: FileCardProps) {
  const [showCompare, setShowCompare] = useState(false);
  const [compressedUrl, setCompressedUrl] = useState<string | null>(null);

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const reduction = file.resultSize
    ? Math.round(((file.originalSize - file.resultSize) / file.originalSize) * 100)
    : 0;

  const handleDownload = () => {
    if (file.result) {
      saveAs(file.result, `min-${file.file.name}`);
    }
  };

  const handleCompare = () => {
    if (file.result) {
      const url = URL.createObjectURL(file.result);
      setCompressedUrl(url);
      setShowCompare(true);
    }
  };

  const closeCompare = () => {
    setShowCompare(false);
    if (compressedUrl) {
      URL.revokeObjectURL(compressedUrl);
      setCompressedUrl(null);
    }
  };

  return (
    <>
      <div className={clsx(
        "group relative bg-card border border-card-border rounded-xl flex items-center justify-between gap-4 transition-all hover:border-primary/50 shadow-sm hover:shadow-md will-change-transform",
        compact ? "p-2 text-sm" : "p-3",
        className
      )}>
        {/* Icon & Name */}
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 border border-primary/10">
            {file.thumbnail ? (
              <img src={file.thumbnail} alt={file.file.name} className="w-full h-full object-cover" />
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14.5 2 14.5 7.5 20 7.5" /></svg>
            )}
          </div>

          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-semibold truncate text-foreground text-sm md:text-base" title={file.file.name}>{file.file.name}</span>
              {file.status === 'completed' && reduction > 0 && (
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-success text-background uppercase tracking-tighter">
                  -{reduction}%
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs text-text-muted mt-1 font-medium">
              <span className="opacity-80">{formatSize(file.originalSize)}</span>
              {file.resultSize && (
                <>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-primary"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                  <span className="text-success font-bold">{formatSize(file.resultSize || 0)}</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Progress & Status */}
        <div className="flex items-center gap-4">
          {file.status === 'processing' && (
            <div className="w-20 md:w-32 flex flex-col gap-1.5">
              <div className="flex justify-between text-[10px] font-bold text-primary uppercase tracking-widest">
                <span>Optimizing...</span>
                <span>{file.progress}%</span>
              </div>
              <div className="h-1.5 w-full bg-background rounded-full overflow-hidden border border-card-border/50">
                <div className="h-full bg-primary transition-all duration-300 shadow-[0_0_8px_rgba(71,19,150,0.5)]" style={{ width: `${file.progress}%` }} />
              </div>
            </div>
          )}

          {file.status === 'error' && (
            <div className="text-danger text-sm flex items-center gap-1.5 font-bold bg-danger/10 px-3 py-1.5 rounded-full border border-danger/20" title={file.error}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
              Error
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-2">
            {file.status === 'completed' && (
              <>
                <Button
                  variant="ghost"
                  onClick={handleCompare}
                  className="h-10 px-3 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all text-xs font-bold flex items-center gap-2"
                  title="Compare Original vs Compressed"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
                  <span className="hidden md:inline">Compare</span>
                </Button>
                <Button
                  onClick={handleDownload}
                  className="h-10 px-5 rounded-full bg-[#10b981] text-white hover:bg-[#059669] hover:scale-105 active:scale-95 transition-all shadow-md shadow-emerald-500/20 flex items-center gap-2 text-xs font-bold uppercase tracking-wide"
                  title="Download Compressed Image"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                  <span>Download</span>
                </Button>
              </>
            )}
            <Button
              variant="ghost"
              onClick={() => onRemove(file.id)}
              className="p-2.5 h-10 w-10 rounded-full bg-card-border/30 hover:bg-danger hover:text-white transition-all text-text-muted border border-card-border/50"
              title="Remove"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
            </Button>
          </div>
        </div>
      </div>

      {showCompare && file.thumbnail && compressedUrl && (
        <ComparisonModal
          isOpen={showCompare}
          onClose={closeCompare}
          originalUrl={file.thumbnail}
          compressedUrl={compressedUrl}
          originalSize={file.originalSize}
          compressedSize={file.resultSize || 0}
          fileName={file.file.name}
          formatSize={formatSize}
        />
      )}
    </>
  );
});
