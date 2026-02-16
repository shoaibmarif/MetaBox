import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';

let ffmpeg: FFmpeg | null = null;

export interface CompressVideoOptions {
    quality: 'low' | 'medium' | 'high';
    resolution?: 'original' | '720p' | '480p';
}

export const initFFmpeg = async () => {
    if (ffmpeg) return ffmpeg;

    ffmpeg = new FFmpeg();

    if (!ffmpeg.loaded) {
        const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd';
        try {
            await ffmpeg.load({
                coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
                wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
            });
        } catch (error) {
            console.error("Failed to load FFmpeg:", error);
            throw error;
        }
    }
    return ffmpeg;
};

export async function compressVideo(
    file: File,
    options: CompressVideoOptions,
    onProgress?: (progress: number) => void
): Promise<Blob | null> {
    const ffmpeg = await initFFmpeg();

    const { quality, resolution } = options;
    const inputName = 'input.mp4';
    const outputName = 'output.mp4';

    await ffmpeg.writeFile(inputName, await fetchFile(file));

    // Monitor progress
    ffmpeg.on('progress', ({ progress, time }) => {
        if (onProgress) onProgress(Math.round(progress * 100));
    });

    // Construct FFmpeg command
    // CRF: 23 (default), 28 (medium), 35 (low)
    let crf = '23';
    if (quality === 'medium') crf = '28';
    if (quality === 'low') crf = '35';

    const args = ['-i', inputName, '-vcodec', 'libx264', '-crf', crf];

    if (resolution && resolution !== 'original') {
        const scale = resolution === '720p' ? '1280:-2' : '854:-2';
        args.push('-vf', `scale=${scale}`);
    }

    args.push(outputName);

    await ffmpeg.exec(args);

    const data = await ffmpeg.readFile(outputName);
    return new Blob([data as any], { type: 'video/mp4' });
}
