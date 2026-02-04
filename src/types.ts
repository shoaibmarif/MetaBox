export type MediaType = 'image' | 'audio' | 'video';

export type CompressionStatus = 'idle' | 'processing' | 'completed' | 'error';

export interface MediaFileState {
  id: string;
  file: File;
  type: MediaType;
  status: CompressionStatus;
  progress: number;
  result?: Blob | File;
  originalSize: number;
  resultSize?: number;
  error?: string;
  
  // Settings per file
  format: string; // Target format (e.g., 'image/jpeg', 'audio/mp3')
  quality?: number; // 0-1 or 0-100
  options?: any; // Extra options like trim, resize
}
