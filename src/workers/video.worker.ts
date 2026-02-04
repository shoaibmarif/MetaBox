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
      const origin = self.location.origin;
      await ffmpeg.load({
        coreURL: await toBlobURL(`${origin}/ffmpeg-core.js`, 'text/javascript'),
        wasmURL: await toBlobURL(`${origin}/ffmpeg-core.wasm`, 'application/wasm'),
      });
    }

    const inputName = `input_${id}_${file.name.replace(/\s/g, '_')}`;
    await ffmpeg.writeFile(inputName, await fetchFile(file));

    let resultBlob: Blob | null = null;
    let outputName = '';

    switch (action) {
      case 'convert': {
        const targetExt = options.format || 'mp4';
        outputName = `output_${id}.${targetExt}`;
        
        // Basic conversion
        // Default to libx264 for mp4 if not specified
        const args = ['-i', inputName];
        
        if (targetExt === 'mp4') {
             args.push('-c:v', 'libx264', '-c:a', 'aac');
        } else if (targetExt === 'webm') {
             args.push('-c:v', 'libvpx', '-c:a', 'libvorbis');
        } else if (targetExt === 'mov') {
             args.push('-c:v', 'libx264', '-c:a', 'aac');
        } else if (targetExt === 'avi') {
             args.push('-c:v', 'libx264', '-c:a', 'aac');
        } else if (targetExt === 'flv') {
             args.push('-c:v', 'flv1', '-c:a', 'aac');
        } else {
             // Let ffmpeg decide
        }
        
        // Quality preset?
        args.push('-preset', 'ultrafast'); // Faster for browser
        args.push(outputName);

        await ffmpeg.exec(args);
        break;
      }
      case 'compress': {
         const targetExt = options.format || 'mp4';
         outputName = `output_comp_${id}.${targetExt}`;
         
         // Compression strategies:
         // 1. CRF (Constant Rate Factor) - 23 default, 28+ for compression
         // 2. Scale resolution
         const crf = options.crf || '28';
         
         const args = [
             '-i', inputName,
             '-c:v', 'libx264',
             '-crf', crf,
             '-preset', 'ultrafast',
             '-c:a', 'aac',
             '-b:a', '128k',
             outputName
         ];
         
         await ffmpeg.exec(args);
         break;
      }
      case 'trim': {
          const { startTime, endTime } = options;
          const targetExt = options.format || 'mp4';
          outputName = `output_trim_${id}.${targetExt}`;

          const args = [
              '-ss', startTime.toString(),
              '-to', endTime.toString(),
              '-i', inputName,
              '-c:v', 'libx264', '-preset', 'ultrafast',
              '-c:a', 'aac',
              outputName
          ];

          await ffmpeg.exec(args);
          break;
      }
      case 'reverse': {
          outputName = `output_reverse_${id}.mp4`;
          // Reverse video and audio
          const args = [
              '-i', inputName,
              '-vf', 'reverse',
              '-af', 'areverse',
              '-preset', 'ultrafast',
              outputName
          ];
          await ffmpeg.exec(args);
          break;
      }
    }

    const data = await ffmpeg.readFile(outputName);
    resultBlob = new Blob([new Uint8Array(data as any)], { type: `video/${options.format || 'mp4'}` });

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

async function fetchFile(file: File): Promise<Uint8Array> {
    return new Uint8Array(await file.arrayBuffer());
}
