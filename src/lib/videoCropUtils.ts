import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';
import { initFFmpeg } from './videoCompressUtils';

export interface CropVideoOptions {
    x: number;
    y: number;
    width: number;
    height: number;
}

export async function cropVideo(
    file: File,
    options: CropVideoOptions,
    onProgress?: (progress: number) => void
): Promise<Blob | null> {
    const ffmpeg = await initFFmpeg();

    const { x, y, width, height } = options;
    const inputName = `input.${file.name.split('.').pop()}`;
    const outputName = 'output.mp4';

    await ffmpeg.writeFile(inputName, await fetchFile(file));

    // Monitor progress
    ffmpeg.on('progress', ({ progress, time }) => {
        if (onProgress) onProgress(Math.round(progress * 100));
    });

    // Ensure even dimensions for some codecs (libx264 often likes even numbers)
    // rounding to nearest even number
    const w = Math.round(width / 2) * 2;
    const h = Math.round(height / 2) * 2;
    const cropX = Math.round(x / 2) * 2;
    const cropY = Math.round(y / 2) * 2;

    const args = [
        '-i', inputName,
        '-vf', `crop=${w}:${h}:${cropX}:${cropY}`,
        '-c:v', 'libx264',
        '-c:a', 'copy', // Copy audio without re-encoding if possible? No, crop usually requires re-encoding video, but audio can be copied.
        outputName
    ];

    await ffmpeg.exec(args);

    const data = await ffmpeg.readFile(outputName);
    return new Blob([data as any], { type: 'video/mp4' });
}
