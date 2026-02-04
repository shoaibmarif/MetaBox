/* eslint-disable @typescript-eslint/no-explicit-any */
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { toBlobURL } from '@ffmpeg/util';

let ffmpeg: FFmpeg | null = null;

const ctx: Worker = self as any;

ctx.onmessage = async (event: MessageEvent) => {
  const { id, action, file, options } = event.data;

  try {
    if (!ffmpeg) {
      ffmpeg = new FFmpeg();
      // Load FFmpeg
      const baseURL = 'http://localhost:3000'; // Or generic origin
      // In Worker, location.origin works?
      const origin = self.location.origin;
      await ffmpeg.load({
        coreURL: await toBlobURL(`${origin}/ffmpeg-core.js`, 'text/javascript'),
        wasmURL: await toBlobURL(`${origin}/ffmpeg-core.wasm`, 'application/wasm'),
      });
    }

    // Helper: Write file
    const inputName = `input_${id}_${file.name.replace(/\s/g, '_')}`;
    await ffmpeg.writeFile(inputName, await fetchFile(file));

    let resultBlob: Blob | null = null;
    let outputName = '';

    switch (action) {
      case 'convert': {
        // format expected in options.format e.g. "mp3", "wav"
        const targetExt = options.format || 'mp3';
        outputName = `output_${id}.${targetExt}`;
        
        const args = ['-i', inputName];
        if (options.bitrate) {
             args.push('-b:a', options.bitrate);
        }
        
        // Enforce specific codecs for compatibility
        if (targetExt === 'mp3') args.push('-c:a', 'libmp3lame');
        else if (targetExt === 'aac' || targetExt === 'm4a') args.push('-c:a', 'aac');
        else if (targetExt === 'flac') args.push('-c:a', 'flac');
        
        args.push(outputName);

        await ffmpeg.exec(args);
        break;
      }
      case 'trim': {
         const { startTime, endTime } = options;
         const targetExt = options.format || 'mp3';
         outputName = `output_trim_${id}.${targetExt}`;
         
         // FFmpeg trim command
         // -ss start -to end -i input ... or -ss start -i input -t duration
         // -ss before -i is faster.
         
         const args = [
             '-ss', startTime.toString(),
             '-to', endTime.toString(),
             '-i', inputName,
             '-c:a', 'libmp3lame', // Re-encode max compatibility
             '-q:a', '2', // High quality
             outputName
         ];
         
         await ffmpeg.exec(args);
         break;
      }
      case 'compress': {
         const targetExt = options.format || 'mp3';
         outputName = `output_hz_${id}.${targetExt}`;
         
         // Compression usually implies lowering bitrate
         const bitrate = options.bitrate || '128k';
         
         const args = [
             '-i', inputName,
             '-b:a', bitrate,
             outputName
         ];
         
        await ffmpeg.exec(args);
        break;
      }
      case 'reverse': {
        const targetExt = options.format || 'mp3';
        outputName = `output_rev_${id}.${targetExt}`;
        const args = [
            '-i', inputName,
            '-af', 'areverse',
            outputName
        ];
        await ffmpeg.exec(args);
        break;
      }
    }

    // Read result
    const data = await ffmpeg.readFile(outputName);
    resultBlob = new Blob([new Uint8Array(data as any)], { type: `audio/${options.format || 'mp3'}` });

    // Cleanup
    await ffmpeg.deleteFile(inputName);
    await ffmpeg.deleteFile(outputName);

    ctx.postMessage({
      id,
      success: true,
      result: {
        file: resultBlob,
        originalSize: file.size,
        resultSize: resultBlob.size,
      }
    });

  } catch (error: any) {
    ctx.postMessage({
      id,
      success: false,
      error: error.message
    });
  }
};

// Helper to fetch file data
async function fetchFile(file: File): Promise<Uint8Array> {
    return new Uint8Array(await file.arrayBuffer());
}
