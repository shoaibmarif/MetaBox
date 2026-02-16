import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';
import { initFFmpeg } from './videoCompressUtils';
import { formatTime } from './videoTrimUtils';

export interface VideoToGifOptions {
    startTime: number;
    endTime: number;
    fps: number;
    width: number; // -1 for auto (maintain aspect ratio)
}

export async function convertVideoToGif(
    file: File,
    options: VideoToGifOptions,
    onProgress?: (progress: number) => void
): Promise<Blob | null> {
    const ffmpeg = await initFFmpeg();

    const { startTime, endTime, fps, width } = options;
    const inputName = `input.${file.name.split('.').pop()}`;
    const outputName = 'output.gif';
    const paletteName = 'palette.png';
    const duration = endTime - startTime;

    await ffmpeg.writeFile(inputName, await fetchFile(file));

    // Monitor progress? GIF generation is multi-pass. 
    // We can just track time or generic progress.
    ffmpeg.on('progress', ({ progress, time }) => {
        if (onProgress) onProgress(Math.round(progress * 100));
    });

    // 1. Generate palette for high quality GIF
    // filters: trim, scale, palettegen
    const trimFilter = `trim=start=${startTime}:duration=${duration},setpts=PTS-STARTPTS`;
    const scaleFilter = width > 0 ? `,scale=${width}:-1:flags=lanczos` : '';
    const fpsFilter = `,fps=${fps}`;

    // Pass 1: Generate palette
    await ffmpeg.exec([
        '-i', inputName,
        '-vf', `${trimFilter}${scaleFilter}${fpsFilter},palettegen`,
        paletteName
    ]);

    // Pass 2: Generate GIF using palette
    await ffmpeg.exec([
        '-i', inputName,
        '-i', paletteName,
        '-filter_complex', `[0:v]${trimFilter}${scaleFilter}${fpsFilter}[x];[x][1:v]paletteuse`,
        outputName
    ]);

    const data = await ffmpeg.readFile(outputName);
    return new Blob([data as any], { type: 'image/gif' });
}
