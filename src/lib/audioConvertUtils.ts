import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';
import { initFFmpeg } from './videoCompressUtils';

export type AudioFormat = 'mp3' | 'wav' | 'aac' | 'ogg' | 'm4a';

export interface AudioConvertOptions {
    format: AudioFormat;
    bitrate?: string; // e.g., '192k', '128k' - optional, defaults to sensible values or copy
}

export async function convertAudio(
    file: File,
    options: AudioConvertOptions,
    onProgress?: (progress: number) => void
): Promise<Blob | null> {
    const ffmpeg = await initFFmpeg();

    const { format, bitrate } = options;
    const inputName = `input.${file.name.split('.').pop()}`;
    const outputName = `output.${format}`;

    await ffmpeg.writeFile(inputName, await fetchFile(file));

    // Monitor progress
    ffmpeg.on('progress', ({ progress, time }) => {
        if (onProgress) onProgress(Math.round(progress * 100));
    });

    const args = ['-i', inputName];

    // Codec selection based on format
    switch (format) {
        case 'mp3':
            args.push('-c:a', 'libmp3lame');
            if (bitrate) args.push('-b:a', bitrate);
            break;
        case 'aac':
        case 'm4a':
            args.push('-c:a', 'aac');
            if (bitrate) args.push('-b:a', bitrate);
            break;
        case 'ogg':
            args.push('-c:a', 'libvorbis');
            if (bitrate) args.push('-b:a', bitrate);
            break;
        case 'wav':
            args.push('-c:a', 'pcm_s16le');
            break;
    }

    args.push(outputName);

    await ffmpeg.exec(args);

    const data = await ffmpeg.readFile(outputName);

    // Determine mime type
    let mimeType = 'audio/mpeg';
    if (format === 'wav') mimeType = 'audio/wav';
    if (format === 'ogg') mimeType = 'audio/ogg';
    if (format === 'aac') mimeType = 'audio/aac';
    if (format === 'm4a') mimeType = 'audio/mp4';

    return new Blob([data as any], { type: mimeType });
}
