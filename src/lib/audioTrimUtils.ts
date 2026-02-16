import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';
import { initFFmpeg } from './videoCompressUtils';
import { formatTime } from './videoTrimUtils'; // Reuse formatTime

export interface TrimAudioOptions {
    startTime: number; // in seconds
    endTime: number; // in seconds
}

export async function trimAudio(
    file: File,
    options: TrimAudioOptions,
    onProgress?: (progress: number) => void
): Promise<Blob | null> {
    const ffmpeg = await initFFmpeg();

    const { startTime, endTime } = options;
    const inputName = `input.${file.name.split('.').pop()}`;
    // Force output to mp3 for now, or match input extension if possible.
    // Let's safe bet on MP3 for browser compatibility and size.
    const outputName = 'output.mp3';
    const duration = endTime - startTime;

    await ffmpeg.writeFile(inputName, await fetchFile(file));

    // Monitor progress
    ffmpeg.on('progress', ({ progress, time }) => {
        if (onProgress) onProgress(Math.round(progress * 100));
    });

    const args = [
        '-ss', formatTime(startTime),
        '-i', inputName,
        '-t', formatTime(duration),
        '-c:a', 'libmp3lame', // Re-encode to MP3
        outputName
    ];

    await ffmpeg.exec(args);

    const data = await ffmpeg.readFile(outputName);
    return new Blob([data as any], { type: 'audio/mpeg' });
}
