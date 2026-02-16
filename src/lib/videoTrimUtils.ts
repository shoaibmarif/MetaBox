import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';
import { initFFmpeg } from './videoCompressUtils';

export interface TrimVideoOptions {
    startTime: number; // in seconds
    endTime: number; // in seconds
}

export const formatTime = (seconds: number): string => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    const ms = Math.floor((seconds % 1) * 100);
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
};

export async function trimVideo(
    file: File,
    options: TrimVideoOptions,
    onProgress?: (progress: number) => void
): Promise<Blob | null> {
    const ffmpeg = await initFFmpeg();

    const { startTime, endTime } = options;
    const inputName = `input.${file.name.split('.').pop()}`;
    const outputName = 'output.mp4';
    const duration = endTime - startTime;

    await ffmpeg.writeFile(inputName, await fetchFile(file));

    // Monitor progress
    ffmpeg.on('progress', ({ progress, time }) => {
        if (onProgress) onProgress(Math.round(progress * 100));
    });

    // Precision trimming: -ss before -i for fast seek, but re-encoding for accuracy
    // actually, -ss before -i is fast but might not be keyframe accurate for copy.
    // For re-encoding, it's fine.
    // Command: ffmpeg -ss start -i input -t duration -c:v libx264 -c:a aac output.mp4

    const args = [
        '-ss', formatTime(startTime),
        '-i', inputName,
        '-t', formatTime(duration),
        '-c:v', 'libx264',
        '-c:a', 'aac',
        outputName
    ];

    await ffmpeg.exec(args);

    const data = await ffmpeg.readFile(outputName);
    return new Blob([data as any], { type: 'video/mp4' });
}
