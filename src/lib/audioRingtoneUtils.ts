import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';
import { initFFmpeg } from './videoCompressUtils';

export interface RingtoneOptions {
    startTime: number;
    endTime: number;
    fadeIn: number;
    fadeOut: number;
    format: 'm4r' | 'mp3';
}

export async function processRingtone(
    file: File,
    options: RingtoneOptions,
    onProgress?: (progress: number) => void
): Promise<Blob | null> {
    const ffmpeg = await initFFmpeg();
    const inputName = `input.${file.name.split('.').pop()}`;
    const outputName = `output.${options.format}`;

    await ffmpeg.writeFile(inputName, await fetchFile(file));

    ffmpeg.on('progress', ({ progress, time }) => {
        if (onProgress) onProgress(Math.round(progress * 100));
    });

    const { startTime, endTime, fadeIn, fadeOut, format } = options;
    const duration = endTime - startTime;
    const filters: string[] = [];

    // Fade In
    if (fadeIn > 0) {
        filters.push(`afade=t=in:ss=0:d=${fadeIn}`);
    }

    // Fade Out
    if (fadeOut > 0) {
        // Fade out relative to the trim duration
        const fadeStart = Math.max(0, duration - fadeOut);
        filters.push(`afade=t=out:st=${fadeStart}:d=${fadeOut}`);
    }

    const args = ['-i', inputName];

    // Trimming via -ss and -t BEFORE encoding, but usually after input
    // To apply filters, we map the stream.
    // Order matters: -ss before input is faster search, but less accurate for filters if not re-encoded carefully.
    // For audio filters, we can just use input -> filter -> output.
    // Trimming can be done via `atrim` filter or input seek.
    // Input seek `-ss` is best.

    // Input seeking
    args.push('-ss', startTime.toString());
    args.push('-t', duration.toString());

    if (filters.length > 0) {
        args.push('-filter:a', filters.join(','));
    }

    // Output format specific flags
    if (format === 'm4r') {
        args.push('-c:a', 'aac', '-b:a', '192k', '-f', 'ipod'); // ipod format usually works for m4r/m4a
    } else {
        args.push('-c:a', 'libmp3lame', '-q:a', '2');
    }

    args.push(outputName);

    await ffmpeg.exec(args);

    const data = await ffmpeg.readFile(outputName);
    // Mime type
    const type = format === 'm4r' ? 'audio/x-m4r' : 'audio/mpeg'; // x-m4r or m4a
    return new Blob([data as any], { type: type });
}
