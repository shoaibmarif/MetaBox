import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';
import { initFFmpeg } from './videoCompressUtils';

export interface AudioSpeedOptions {
    speed: number; // 0.5 to 4.0
    reverse: boolean;
}

export async function processAudioSpeed(
    file: File,
    options: AudioSpeedOptions,
    onProgress?: (progress: number) => void
): Promise<Blob | null> {
    const ffmpeg = await initFFmpeg();
    const inputName = `input.${file.name.split('.').pop()}`;
    const outputName = 'output.mp3';

    await ffmpeg.writeFile(inputName, await fetchFile(file));

    ffmpeg.on('progress', ({ progress, time }) => {
        if (onProgress) onProgress(Math.round(progress * 100));
    });

    const { speed, reverse } = options;
    const filters: string[] = [];

    // Speed adjustment using atempo
    // atempo supports 0.5 to 2.0. For higher/lower speeds, we chain filters.
    if (speed !== 1.0) {
        if (speed >= 0.5 && speed <= 2.0) {
            filters.push(`atempo=${speed}`);
        } else if (speed > 2.0) {
            // E.g., 4.0 = 2.0 * 2.0
            const factor = Math.sqrt(speed);
            filters.push(`atempo=${factor},atempo=${factor}`);
        } else if (speed < 0.5) {
            // E.g., 0.25 = 0.5 * 0.5
            const factor = Math.sqrt(speed); // incorrect logic for <1? 
            // 0.25 -> sqrt is 0.5. 0.5*0.5=0.25. Correct.
            filters.push(`atempo=${factor},atempo=${factor}`);
        }
    }

    // Reverse
    if (reverse) {
        filters.push('areverse');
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
