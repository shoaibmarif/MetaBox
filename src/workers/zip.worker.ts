/* eslint-disable @typescript-eslint/no-explicit-any */
import JSZip from 'jszip';

const ctx: Worker = self as any;

ctx.onmessage = async (event: MessageEvent) => {
  const { id, action, files, options } = event.data;

  try {
    const zip = new JSZip();

    if (action === 'create-zip') {
      // Add files to zip
      for (const file of files) {
        // Need to read file logic here?
        // Actually, we can pass File objects to worker, but structured clone?
        // Yes, File is transferable/clonable.
        zip.file(file.name, file);
      }

      const compressionLevel = options?.compressionLevel || 'DEFLATE';

      // Generate Async
      const generateOptions: any = {
        type: 'blob',
        compression: compressionLevel === 'STORE' ? 'STORE' : 'DEFLATE'
      };

      if (compressionLevel !== 'STORE') {
        generateOptions.compressionOptions = {
          level: 6
        };
      }

      // Generate Async
      const content = await zip.generateAsync(generateOptions, (metadata) => {
        ctx.postMessage({
          id,
          type: 'progress',
          percent: metadata.percent
        });
      });

      ctx.postMessage({
        id,
        success: true,
        result: content // Blob
      });
    }

  } catch (error: any) {
    ctx.postMessage({
      id,
      success: false,
      error: error.message
    });
  }
};
