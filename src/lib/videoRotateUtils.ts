import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';
import { initFFmpeg } from './videoCompressUtils';

export interface RotateVideoOptions {
    rotation: 0 | 90 | 180 | 270;
    flipH: boolean;
    flipV: boolean;
}

export async function rotateVideo(
    file: File,
    options: RotateVideoOptions,
    onProgress?: (progress: number) => void
): Promise<Blob | null> {
    const ffmpeg = await initFFmpeg();

    const { rotation, flipH, flipV } = options;
    const inputName = `input.${file.name.split('.').pop()}`;
    const outputName = 'output.mp4';

    await ffmpeg.writeFile(inputName, await fetchFile(file));

    // Monitor progress
    ffmpeg.on('progress', ({ progress, time }) => {
        if (onProgress) onProgress(Math.round(progress * 100));
    });

    // Build filter chain
    const filters: string[] = [];

    // Transpose for rotation
    // 0 = 90CounterCLockwise and Vertical Flip (default) - wait, let's check docs or use transpose=1 (90 CW)
    // transpose=1: 90 CW
    // transpose=2: 90 CCW
    // transpose=3: 90 CW and Vertical Flip
    // passthrough is default

    // We can chain transpose.
    if (rotation === 90) filters.push('transpose=1');
    if (rotation === 180) filters.push('transpose=2,transpose=2'); // 180 is 2x 90
    if (rotation === 270) filters.push('transpose=2'); // 270 is 90 CCW

    if (flipH) filters.push('hflip');
    if (flipV) filters.push('vflip');

    const args = ['-i', inputName];

    if (filters.length > 0) {
        args.push('-vf', filters.join(','));
    }

    // Codec args
    args.push('-c:v', 'libx264', '-c:a', 'copy', outputName);

    await ffmpeg.exec(args);

    const data = await ffmpeg.readFile(outputName);
    return new Blob([data as any], { type: 'video/mp4' });
}
