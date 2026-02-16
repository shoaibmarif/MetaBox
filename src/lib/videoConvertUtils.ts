import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';
import { initFFmpeg } from './videoCompressUtils';

export interface ConvertVideoOptions {
    format: 'mp4' | 'webm' | 'avi' | 'mov';
}

export async function convertVideo(
    file: File,
    options: ConvertVideoOptions,
    onProgress?: (progress: number) => void
): Promise<Blob | null> {
    const ffmpeg = await initFFmpeg();

    const { format } = options;
    const inputName = `input.${file.name.split('.').pop()}`;
    const outputName = `output.${format}`;

    await ffmpeg.writeFile(inputName, await fetchFile(file));

    // Monitor progress
    ffmpeg.on('progress', ({ progress, time }) => {
        if (onProgress) onProgress(Math.round(progress * 100));
    });

    const args = ['-i', inputName];

    // Format specific args
    if (format === 'mp4') {
        args.push('-c:v', 'libx264', '-c:a', 'aac');
    } else if (format === 'webm') {
        args.push('-c:v', 'libvpx', '-c:a', 'libvorbis');
    } else if (format === 'avi') {
        // Default AVI codec
    } else if (format === 'mov') {
        args.push('-c:v', 'libx264', '-c:a', 'aac');
    }

    args.push(outputName);

    await ffmpeg.exec(args);

    const data = await ffmpeg.readFile(outputName);

    // Determine MIME type
    let mimeType = 'video/mp4';
    if (format === 'webm') mimeType = 'video/webm';
    if (format === 'avi') mimeType = 'video/x-msvideo';
    if (format === 'mov') mimeType = 'video/quicktime';

    return new Blob([data as any], { type: mimeType });
}
