/* eslint-disable @typescript-eslint/no-explicit-any */
import imageCompression from 'browser-image-compression';

const ctx: Worker = self as any;

ctx.onmessage = async (event: MessageEvent) => {
  const { id, action, file, options } = event.data;

  try {
    let resultBlob: Blob | File = file;
    let resultSize = file.size;

    switch (action) {
      case 'compress':
        resultBlob = await handleCompression(file, options);
        break;
      case 'filter':
        resultBlob = await handleFilter(file, options);
        break;
      case 'resize':
        resultBlob = await handleResize(file, options);
        break;
      case 'convert':
        resultBlob = await handleConversion(file, options);
        break;
      default:
        // Default only compression for now or passthrough
        if (options?.compress) {
             resultBlob = await handleCompression(file, options);
        }
    }

    ctx.postMessage({
      id,
      success: true,
      result: {
        file: resultBlob,
        originalSize: file.size,
        resultSize: resultBlob.size,
      } // Send back as 'result'
    });

  } catch (error: any) {
    ctx.postMessage({
      id,
      success: false,
      error: error.message
    });
  }
};

async function handleCompression(file: File, options: any): Promise<File | Blob> {
    const defaultOptions = {
        maxSizeMB: 1,
        maxWidthOrHeight: 1920,
        useWebWorker: false, 
        initialQuality: options.quality || 0.8,
    };
    
    // If format output is requested, browser-image-compression supports 'fileType' (e.g. image/webp)
    const compressionOpts = { ...defaultOptions, ...options };
    
    return await imageCompression(file, compressionOpts);
}

async function handleResize(file: File, options: any): Promise<File | Blob> {
    if (typeof OffscreenCanvas === 'undefined') {
        throw new Error("OffscreenCanvas not supported in this browser");
    }

    const bitmap = await createImageBitmap(file);
    let width = options.width;
    let height = options.height;

    if (options.percentage) {
        width = Math.round(bitmap.width * (options.percentage / 100));
        height = Math.round(bitmap.height * (options.percentage / 100));
    } else {
        // Fallback or explicit dimensions
        width = width || bitmap.width;
        height = height || bitmap.height;
    }
    
    // Maintain aspect ratio if one dim is missing? usually UI handles this, but let's be safe.
    // Logic: if both provided, force. If only one, scale.
    // For now assuming options.width/height are the target.
    
    const canvas = new OffscreenCanvas(width, height);
    const context = canvas.getContext('2d');
    if (!context) throw new Error("Could not get canvas context");
    
    // Quality scaling (optional: step-down for better quality)
    context.drawImage(bitmap, 0, 0, width, height);
    
    const blob = await canvas.convertToBlob({
        type: file.type === 'image/png' ? 'image/png' : 'image/jpeg',
        quality: options.quality || 0.9
    });
    
    // Convert blob to File if needed (though Blob is fine)
    // We try to return File to keep name?
    // But Blob doesn't have name. We wrapper it in hook usually.
    return blob; 
}

async function handleFilter(file: File, options: any): Promise<File | Blob> {
    if (typeof OffscreenCanvas === 'undefined') {
        throw new Error("OffscreenCanvas not supported");
    }

    const bitmap = await createImageBitmap(file);
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
    const context = canvas.getContext('2d');
    if (!context) throw new Error("Could not get canvas context");

    // Construct filter string
    const filters = [];
    if (options.brightness && options.brightness !== 100) filters.push(`brightness(${options.brightness}%)`);
    if (options.contrast && options.contrast !== 100) filters.push(`contrast(${options.contrast}%)`);
    if (options.saturate && options.saturate !== 100) filters.push(`saturate(${options.saturate}%)`);
    if (options.grayscale && options.grayscale !== 0) filters.push(`grayscale(${options.grayscale}%)`);
    if (options.sepia && options.sepia !== 0) filters.push(`sepia(${options.sepia}%)`);
    if (options.blur && options.blur !== 0) filters.push(`blur(${options.blur}px)`);
    if (options.invert && options.invert !== 0) filters.push(`invert(${options.invert}%)`);

    if (filters.length > 0) {
        context.filter = filters.join(' ');
    }

    context.drawImage(bitmap, 0, 0);

    return await canvas.convertToBlob({
        type: file.type,
        quality: 0.9
    });
}

async function handleConversion(file: File, options: any): Promise<File | Blob> {
    const targetType = options.fileType || 'image/png';
    
    // For standard web formats, browser-image-compression handles it well
    if (['image/jpeg', 'image/png', 'image/webp'].includes(targetType) && !options.forceCanvas) {
        return await handleCompression(file, options);
    }

    if (typeof OffscreenCanvas === 'undefined') {
        throw new Error("OffscreenCanvas not supported in this environment");
    }

    // Load image
    const bitmap = await createImageBitmap(file);
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
    const context = canvas.getContext('2d');
    if (!context) throw new Error("Canvas context failed");

    context.drawImage(bitmap, 0, 0);

    // Handle BMP and others
    try {
        return await canvas.convertToBlob({
            type: targetType,
            quality: options.quality || 0.9
        });
    } catch (err) {
        // If target is ICO, we might need a custom generator (Phase 3 planned tool)
        // For now, if convertToBlob fails, we notify.
        throw new Error(`Conversion to ${targetType} is not natively supported by your browser engine.`);
    }
}
