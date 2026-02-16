import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';
import { initFFmpeg } from './videoCompressUtils';

export interface VisualizerOptions {
    width: number;
    height: number;
    color: string;
    mode: 'line' | 'point' | 'p2p' | 'cline';
    backgroundColor: string;
}

export async function processAudioVisualizer(
    file: File,
    options: VisualizerOptions,
    onProgress?: (progress: number) => void
): Promise<Blob | null> {
    const ffmpeg = await initFFmpeg();
    const inputName = `input.${file.name.split('.').pop()}`;
    const outputName = 'output.mp4';

    await ffmpeg.writeFile(inputName, await fetchFile(file));

    ffmpeg.on('progress', ({ progress, time }) => {
        if (onProgress) onProgress(Math.round(progress * 100));
    });

    const { width, height, color, mode, backgroundColor } = options;

    // showwaves filter
    // s=WxH:mode=MODE:colors=COLOR
    // To handle background color, we might need a color source overlaid? 
    // Or just let showwaves handle transparency and put on black (default).
    // Actually, showwaves generates video stream.

    // Simple command:
    // ffmpeg -i audio.mp3 -filter_complex "[0:a]showwaves=s=1280x720:mode=line:colors=white[v]" -map "[v]" -map 0:a -c:v libx264 -c:a copy output.mp4

    // Handling Hex colors for FFmpeg might need 0xRRGGBB format or name.
    // We'll stick to simple names or strict hex if supported. 
    // FFmpeg supports hex like #RRGGBB or 0xRRGGBB.

    const filter = `showwaves=s=${width}x${height}:mode=${mode}:colors=${color}`;

    await ffmpeg.exec([
        '-i', inputName,
        '-filter_complex', `[0:a]${filter},format=yuv420p[v]`,
        '-map', '[v]',
        '-map', '0:a',
        '-c:v', 'libx264',
        '-c:a', 'aac',
        '-b:a', '192k',
        outputName
    ]);

    const data = await ffmpeg.readFile(outputName);
    return new Blob([data as any], { type: 'video/mp4' });
}
