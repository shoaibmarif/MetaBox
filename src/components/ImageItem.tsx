import React from 'react';
import { saveAs } from 'file-saver';
import clsx from 'clsx';
import { ImageFileState } from '../types';
import { Button } from './Button';
import styles from './ImageItem.module.css';

interface ImageItemProps {
  item: ImageFileState;
  onRemove: (id: string) => void;
}

export function ImageItem({ item, onRemove }: ImageItemProps) {
  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleDownload = () => {
    if (item.compressedFile) {
      saveAs(item.compressedFile, `min-${item.originalFile.name}`);
    }
  };

  const reduction = item.compressedSize 
    ? Math.round(((item.originalSize - item.compressedSize) / item.originalSize) * 100) 
    : 0;

  return (
    <div className={styles.card}>
      <div className={styles.info}>
        <div className={styles.nameHeader}>
           <span className={styles.filename} title={item.originalFile.name}>
             {item.originalFile.name}
           </span>
           {item.status === 'completed' && (
             <span className={styles.badgeSuccess}>-{reduction}%</span>
           )}
           {item.status === 'error' && (
             <span className={styles.badgeError}>Error</span>
           )}
        </div>
        
        <div className={styles.meta}>
           <span className={styles.size}>{formatSize(item.originalSize)}</span>
           {item.compressedSize && (
             <>
               <span className={styles.arrow}>→</span>
               <span className={styles.newSize}>{formatSize(item.compressedSize)}</span>
             </>
           )}
        </div>
      </div>

      <div className={styles.statusArea}>
        {item.status === 'compressing' && (
          <div className={styles.progressContainer}>
             <div 
               className={styles.progressBar} 
               style={{ width: `${item.progress}%` }} 
             />
          </div>
        )}
        {item.status === 'error' && (
           <span className={styles.errorText}>
             {item.error || 'Compression failed'}
           </span>
        )}
      </div>

      <div className={styles.actions}>
        {item.status === 'completed' && (
          <Button 
            variant="ghost" 
            onClick={handleDownload}
            aria-label="Download"
            title="Download"
            className={styles.iconBtn}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          </Button>
        )}
        
        <Button 
          variant="ghost" 
          onClick={() => onRemove(item.id)}
          aria-label="Remove"
          title="Remove"
          className={clsx(styles.iconBtn, styles.removeBtn)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </Button>
      </div>
    </div>
  );
}
