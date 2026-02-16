import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';
import { initFFmpeg } from './videoCompressUtils';

export type CleanupType = 'noise' | 'vocal';

export async function processAudioCleanup(
    file: File,
    type: CleanupType,
    onProgress?: (progress: number) => void
): Promise<Blob | null> {
    const ffmpeg = await initFFmpeg();
    const inputName = `input.${file.name.split('.').pop()}`;
    const outputName = 'output.mp3';

    await ffmpeg.writeFile(inputName, await fetchFile(file));

    ffmpeg.on('progress', ({ progress, time }) => {
        if (onProgress) onProgress(Math.round(progress * 100));
    });

    const filters: string[] = [];

    if (type === 'noise') {
        // FFT Denoise with default noise floor of -50dB
        // afftdn=nr=12:nf=-50:nt=w
        // nt=w (white noise) is a safe default.
        filters.push('afftdn=nr=12:nf=-50:nt=w');
        // Also add a highpass filter to remove rumble
        filters.push('highpass=f=100');
    } else if (type === 'vocal') {
        // Vocal Removal (Karaoke effect)
        // Subtracts left from right to cancel center channel (vocals usually).
        // Works best on stereo tracks.
        // stereotools=mlev=0.015625 (This is complex to tune).
        // Simpler: pan="stereo|c0=c0-c1|c1=c1-c0" (Out of phase method)
        // But this results in mono-ish output usually.
        // Let's use the pan method as it's reliable for basic center cancellation.
        filters.push('pan="stereo|c0=c0-c1|c1=c1-c0"');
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
