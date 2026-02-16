import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';
import { initFFmpeg } from './videoCompressUtils';

export interface AudioVolumeOptions {
    volume: number; // 0.0 to 2.0+ (1.0 is original)
    channelMode: 'original' | 'mono' | 'stereo' | 'left-only' | 'right-only';
}

export async function processAudioVolume(
    file: File,
    options: AudioVolumeOptions,
    onProgress?: (progress: number) => void
): Promise<Blob | null> {
    const ffmpeg = await initFFmpeg();
    const inputName = `input.${file.name.split('.').pop()}`;
    const outputName = 'output.mp3';

    await ffmpeg.writeFile(inputName, await fetchFile(file));

    ffmpeg.on('progress', ({ progress, time }) => {
        if (onProgress) onProgress(Math.round(progress * 100));
    });

    const { volume, channelMode } = options;
    const filters: string[] = [];

    // Volume filter
    if (volume !== 1.0) {
        filters.push(`volume=${volume}`);
    }

    // Channel mixing
    if (channelMode === 'mono') {
        filters.push('pan=mono|c0=c0+c1');
    } else if (channelMode === 'left-only') {
        // Keep only left channel, but play on both speakers
        filters.push('pan=stereo|c0=c0|c1=c0');
    } else if (channelMode === 'right-only') {
        // Keep only right channel, but play on both speakers
        filters.push('pan=stereo|c0=c1|c1=c1');
    } else if (channelMode === 'stereo') {
        // Force stereo if possibly mono (simple copy)
        // This is complex if input is mono, but 'ac 2' handles it usually
    }

    const args = ['-i', inputName];
    if (filters.length > 0) {
        args.push('-filter:a', filters.join(','));
    }

    // Force stereo output for consistency if not mono
    if (channelMode !== 'mono') {
        args.push('-ac', '2');
    } else {
        args.push('-ac', '1');
    }

    args.push(outputName);

    await ffmpeg.exec(args);

    const data = await ffmpeg.readFile(outputName);
    return new Blob([data as any], { type: 'audio/mpeg' });
}
