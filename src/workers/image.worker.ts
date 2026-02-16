/* eslint-disable @typescript-eslint/no-explicit-any */
import imageCompression from 'browser-image-compression';

const ctx: Worker = self as any;

ctx.onmessage = async (event: MessageEvent) => {
  const { id, action, file: originalFile, fileBuffer, fileName, fileType, options } = event.data;

  try {
    // Reconstruct File if it was transferred as buffer
    const file = fileBuffer ? new File([fileBuffer], fileName || 'upload', { type: fileType || 'image/jpeg' }) : originalFile;

    let resultBlob: Blob | File = file;
    let resultSize = file.size;

    let outputs: any[] = [];

    switch (action) {
      case 'compress':
        if (options?.targetFormats?.length > 0) {
          // Multi-format processing
          for (const fmt of options.targetFormats) {
            const opts = { ...options, fileType: fmt };
            // Force processing if format differs to ensure conversion happens
            if (file.type !== fmt) opts.force = true;

            const blob = await handleCompression(file, opts, id);
            outputs.push({
              format: fmt,
              blob: blob,
              size: blob.size
            });
          }
          // Set primary result to the first format or the one matching original if exists
          const sameFormat = outputs.find(o => o.format === file.type);
          resultBlob = sameFormat ? sameFormat.blob : outputs[0].blob;
        } else {
          resultBlob = await handleCompression(file, options, id);
        }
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
          resultBlob = await handleCompression(file, options, id);
        }
    }

    // Prepare result and transfer list
    const resultData: any = {
      id,
      success: true,
      result: {
        originalSize: file.size,
        resultSize: resultBlob.size,
        outputs: outputs.length > 0 ? outputs : undefined
      }
    };

    let transfer: Transferable[] = [];

    // Transfer primary buffer
    if (resultBlob instanceof Blob) {
      const buffer = await resultBlob.arrayBuffer();
      resultData.result.buffer = buffer;
      resultData.result.type = resultBlob.type;
      resultData.result.name = (resultBlob as File).name || 'result';
      transfer.push(buffer);
    }

    // Transfer output buffers
    if (outputs.length > 0) {
      for (const out of outputs) {
        if (out.blob instanceof Blob && out.blob !== resultBlob) { // Avoid double transfer if same object
          const buf = await out.blob.arrayBuffer();
          out.buffer = buf; // Assign buffer to output object so main thread can reconstruct
          out.type = out.blob.type;
          out.name = (out.blob as File).name || 'output';
          transfer.push(buf);
        } else if (out.blob === resultBlob) {
          // If it's the same object as resultBlob, we already credited it.
          // Just mark it so main thread knows.
          out.buffer = resultData.result.buffer; // Share the ref (it's copied in postMessage? No, transferred.)
          // If transferred, we cannot read it again?
          // Actually, if we transfer 'buffer', we can't use it twice in the same message structure if simple.
          // But we can assign the PROMISE/Value. 
          // WAIT. If we transfer the buffer, it's gone.
          // If we send the SAME buffer in two places in the object graph, structured clone handles it (ref).
          // But 'transfer' list must contain it once.
        }
      }
    }

    ctx.postMessage(resultData, transfer);

  } catch (error: any) {
    ctx.postMessage({
      id,
      success: false,
      error: error.message
    });
  }
};

async function handleCompression(file: File, options: any, id?: string): Promise<File | Blob> {
  // 1. Skip if already very small (< 5KB) - not worth the CPU cycles
  if (file.size < 5000 && !options.force) {
    return file;
  }

  // 1.5 SKIP SVG and GIF (animations) to avoid breaking them
  if (file.type === 'image/svg+xml' || file.type === 'image/gif') {
    return file;
  }

  const defaultOptions = {
    maxSizeMB: options.maxSizeMB || (file.size / (1024 * 1024)) * 0.8, // Aim for 20% reduction if not specified
    maxWidthOrHeight: options.maxWidthOrHeight || 4096, // Use high limit for quality preservation
    useWebWorker: false,
    initialQuality: options.quality || 0.85,
    onProgress: (p: number) => {
      if (id) {
        ctx.postMessage({
          id,
          action: 'progress',
          progress: p
        });
      }
    }
  };

  const compressionOpts = { ...defaultOptions, ...options };

  try {
    const compressedFile = await imageCompression(file, compressionOpts);

    // 2. Early Exit: If compressed file is larger or barely smaller, return original
    if (compressedFile.size >= file.size * 0.98) {
      return file;
    }

    return compressedFile;
  } catch (err) {
    console.warn("Compression failed, returning original", err);
    return file;
  }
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
  } else if (options.maintainAspectRatio) {
    if (options.width && !options.height) {
      width = options.width;
      height = Math.round(bitmap.height * (options.width / bitmap.width));
    } else if (options.height && !options.width) {
      height = options.height;
      width = Math.round(bitmap.width * (options.height / bitmap.height));
    } else {
      width = options.width || bitmap.width;
      height = options.height || bitmap.height;
    }
  } else {
    // Exact dimensions or fallback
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
