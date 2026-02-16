import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';
import { initFFmpeg } from './videoCompressUtils';

export interface AudioCompressOptions {
    bitrate: string; // '64k', '96k', '128k', '192k', '256k', '320k'
}

export async function compressAudio(
    file: File,
    options: AudioCompressOptions,
    onProgress?: (progress: number) => void
): Promise<Blob | null> {
    const ffmpeg = await initFFmpeg();

    const { bitrate } = options;
    const inputName = `input.${file.name.split('.').pop()}`;
    const outputName = `output.mp3`; // Force MP3 for compression for now, or keep original? MP3 is safe.

    await ffmpeg.writeFile(inputName, await fetchFile(file));

    // Monitor progress
    ffmpeg.on('progress', ({ progress, time }) => {
        if (onProgress) onProgress(Math.round(progress * 100));
    });

    const args = [
        '-i', inputName,
        '-c:a', 'libmp3lame',
        '-b:a', bitrate,
        outputName
    ];

    await ffmpeg.exec(args);

    const data = await ffmpeg.readFile(outputName);
    return new Blob([data as any], { type: 'audio/mpeg' });
}
