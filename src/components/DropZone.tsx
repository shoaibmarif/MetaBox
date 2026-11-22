import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import clsx from 'clsx';
import styles from './DropZone.module.css';

interface DropZoneProps {
  onFilesAdded: (files: File[]) => void;
  disabled?: boolean;
  className?: string;
  accept?: Record<string, string[]>;
  compact?: boolean;
}

export function DropZone({
  onFilesAdded,
  disabled,
  className,
  compact = false,
  accept = {
    'image/jpeg': [],
    'image/png': [],
    'image/webp': [],
    'image/avif': [],
    'image/tiff': [],
    'image/bmp': [],
    'image/gif': [],
    'image/svg+xml': []
  }
}: DropZoneProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles?.length > 0) {
      onFilesAdded(acceptedFiles);
    }
  }, [onFilesAdded]);

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    disabled,
    accept,
  });

  return (
    <div
      {...getRootProps()}
      className={clsx(
        styles.dropzone,
        compact && "!p-4 min-h-[120px]",
        isDragActive && styles.active,
        isDragReject && styles.reject,
        disabled && styles.disabled,
        className
      )}
    >
      <input {...getInputProps()} />
      <div className={styles.content}>
        <div className={styles.icon}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
          </svg>
        </div>
        <h3 className={styles.title}>
          {isDragActive ? "Drop files here" : "Upload Files"}
        </h3>
        <p className={styles.subtitle}>
          Drag & drop or click to select
        </p>
        <p className={styles.info}>
          JPG, PNG, WebP, AVIF, HEIC, TIFF, BMP, GIF • No Limit
        </p>
      </div>
    </div>
  );
}
