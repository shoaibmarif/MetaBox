import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';
import { initFFmpeg } from './videoCompressUtils';

export interface VideoSpeedOptions {
    speed: number; // 0.25 to 4.0
}

export async function changeVideoSpeed(
    file: File,
    options: VideoSpeedOptions,
    onProgress?: (progress: number) => void
): Promise<Blob | null> {
    const ffmpeg = await initFFmpeg();

    const { speed } = options;
    const inputName = `input.${file.name.split('.').pop()}`;
    const outputName = 'output.mp4';

    await ffmpeg.writeFile(inputName, await fetchFile(file));

    // Monitor progress
    ffmpeg.on('progress', ({ progress, time }) => {
        if (onProgress) onProgress(Math.round(progress * 100));
    });

    // Video filter: setpts = PTS / speed
    const videoFilter = `setpts=PTS/${speed}`;

    // Audio filter: atempo. 
    // atempo is limited to [0.5, 2.0]. Chain filters for values outside this range.
    let audioFilters: string[] = [];
    let currentSpeed = speed;

    while (currentSpeed > 2.0) {
        audioFilters.push('atempo=2.0');
        currentSpeed /= 2.0;
    }
    while (currentSpeed < 0.5) {
        audioFilters.push('atempo=0.5');
        currentSpeed /= 0.5;
    }
    audioFilters.push(`atempo=${currentSpeed}`);

    const audioFilter = audioFilters.join(',');

    const args = [
        '-i', inputName,
        '-filter_complex', `[0:v]${videoFilter}[v];[0:a]${audioFilter}[a]`,
        '-map', '[v]',
        '-map', '[a]',
        '-c:v', 'libx264',
        '-c:a', 'aac',
        outputName
    ];

    await ffmpeg.exec(args);

    const data = await ffmpeg.readFile(outputName);
    return new Blob([data as any], { type: 'video/mp4' });
}
