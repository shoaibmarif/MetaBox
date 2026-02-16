import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';
import { initFFmpeg } from './videoCompressUtils';

export type AudioFormat = 'mp3' | 'aac' | 'wav';

export interface VideoToAudioOptions {
    format: AudioFormat;
}

export async function extractAudioFromVideo(
    file: File,
    options: VideoToAudioOptions,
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

    const args = ['-i', inputName, '-vn']; // -vn removes video stream

    switch (format) {
        case 'mp3':
            args.push('-c:a', 'libmp3lame', '-q:a', '2'); // Standard high quality
            break;
        case 'aac':
            args.push('-c:a', 'aac', '-b:a', '192k');
            break;
        case 'wav':
            args.push('-c:a', 'pcm_s16le');
            break;
    }

    args.push(outputName);

    await ffmpeg.exec(args);

    const data = await ffmpeg.readFile(outputName);

    let mimeType = 'audio/mpeg';
    if (format === 'wav') mimeType = 'audio/wav';
    if (format === 'aac') mimeType = 'audio/aac';

    return new Blob([data as any], { type: mimeType });
}
