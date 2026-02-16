import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';
import { initFFmpeg } from './videoCompressUtils';

export interface AudioEffectsOptions {
    fadeIn: number; // Duration in seconds
    fadeOut: number; // Duration in seconds
    echo: boolean;
    totalDuration: number; // Required for fade out
}

export async function processAudioEffects(
    file: File,
    options: AudioEffectsOptions,
    onProgress?: (progress: number) => void
): Promise<Blob | null> {
    const ffmpeg = await initFFmpeg();
    const inputName = `input.${file.name.split('.').pop()}`;
    const outputName = 'output.mp3';

    await ffmpeg.writeFile(inputName, await fetchFile(file));

    ffmpeg.on('progress', ({ progress, time }) => {
        if (onProgress) onProgress(Math.round(progress * 100));
    });

    const { fadeIn, fadeOut, echo, totalDuration } = options;
    const filters: string[] = [];

    // Fade In: afade=t=in:ss=0:d=FAT
    if (fadeIn > 0) {
        filters.push(`afade=t=in:ss=0:d=${fadeIn}`);
    }

    // Fade Out: afade=t=out:st=START:d=FADE
    if (fadeOut > 0 && totalDuration > 0) {
        const startTime = Math.max(0, totalDuration - fadeOut);
        filters.push(`afade=t=out:st=${startTime}:d=${fadeOut}`);
    }

    // Echo: aecho=0.8:0.9:1000:0.3
    // in_gain (0.8), out_gain (0.9), delays (1000ms), decays (0.3)
    if (echo) {
        filters.push('aecho=0.8:0.88:60:0.4'); // Generic echo effect
    }

    const args = ['-i', inputName];
    if (filters.length > 0) {
        args.push('-filter:a', filters.join(','));
    }

    args.push(outputName);

    await ffmpeg.exec(args);

    const data = await ffmpeg.readFile(outputName);
    return new Blob([data as any], { type: 'audio/mpeg' });
}
