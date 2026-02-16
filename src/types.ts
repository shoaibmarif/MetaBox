export type MediaType = 'image' | 'audio' | 'video' | 'pdf';

export type CompressionStatus = 'idle' | 'processing' | 'completed' | 'error';

export interface ConversionOutput {
  format: string; // e.g. 'image/webp'
  blob: Blob | File;
  size: number;
  processingTime?: number;
}

export interface MediaFileState {
  id: string;
  file: File;
  type: MediaType;
  status: CompressionStatus;
  progress: number;
  result?: Blob | File; // Primary result (maybe the smallest or first selected)
  originalSize: number;
  resultSize?: number;
  thumbnail?: string;
  error?: string;

  // Settings per file
  format: string; // Source format
  quality?: number; // 0-1 or 0-100
  options?: any; // Extra options like trim, resize
  processingTime?: number; // Time taken to process in ms

  // Multi-format outputs
  outputs?: ConversionOutput[];
}
