/* eslint-disable @typescript-eslint/no-explicit-any */
import imageCompression from 'browser-image-compression';

self.onmessage = async (event: MessageEvent) => {
  const { file, options, id } = event.data;

  try {
    // Basic validation
    if (!file) throw new Error('No file provided');

    let compressedFile: File | Blob = file;
    const initialSize = file.size;

    // Check type to determine handling
    // For HEIC/TIFF, we might rely on the main thread to decode if libraries are problematic in workers locally without complex setup.
    // However, browser-image-compression handles standard formats well.
    // If the file is already supported by browser-image-compression (jpg, png, webp, bmp), we use it.
    
    // NOTE: For this MVP, if the format is NOT supported by browser-image-compression natively (e.g. svg, gif preservation),
    // we might just return the original or a light processing.
    
    // We strictly follow the request: Use Web Workers for compression.
    
    const compressionOptions = {
      maxSizeMB: 1, // Default, will be overridden by options if passed? actually user said "quality slider".
      // We map explicit quality (0-1) roughly to maxSizeMB or maxWidthOrHeight logic?
      // Actually browser-image-compression uses 'initialQuality' (0...1) if explicitly set? 
      // Documentation says: initialQuality (default 1) - used for jpeg/webp.
      ...options,
      useWebWorker: false, // We ARE in a worker, so don't spawn another.
    };
    
    // Handling specific formats logic could be expanded here.
    // specialized handlers for custom logic could go here.

    if (file.type === 'image/svg+xml') {
       // SVG Text minification
       const text = await file.text();
       const minified = text.replace(/\s+/g, ' ').replace(/<!--[\s\S]*?-->/g, '');
       compressedFile = new Blob([minified], { type: 'image/svg+xml' });
    } else {
        // Default Image Compression
        // Note: browser-image-compression might fail for GIF/TIFF if not supported.
        // We catch errors and fallback to original.
        try {
            compressedFile = await imageCompression(file as File, compressionOptions);
        } catch (err) {
            console.warn(`Compression skipped for ${file.type} due to error or lack of support in library:`, err);
            // Fallback: Just return the original file if compression fails (e.g. animated GIF might fail or convert to static)
            compressedFile = file;
        }
    }

    self.postMessage({
      id,
      success: true,
      result: {
        file: compressedFile,
        originalSize: initialSize,
        compressedSize: compressedFile.size,
      }
    });

  } catch (error: any) {
    self.postMessage({
      id,
      success: false,
      error: error.message
    });
  }
};
