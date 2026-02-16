import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';
import { initFFmpeg } from './videoCompressUtils';

export async function mergeAudioFiles(
    files: File[],
    onProgress?: (progress: number) => void
): Promise<Blob | null> {
    const ffmpeg = await initFFmpeg();
    const outputName = 'merged_output.mp3';

    // Write all files to FFmpeg FS
    const fileNames: string[] = [];
    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        // Sanitize filename to simple indices to avoid character issues
        const name = `input_${i}.${file.name.split('.').pop()}`;
        await ffmpeg.writeFile(name, await fetchFile(file));
        fileNames.push(name);
    }

    // Monitor progress
    ffmpeg.on('progress', ({ progress, time }) => {
        if (onProgress) onProgress(Math.round(progress * 100));
    });

    // Build filter complex for concat
    // [0:0][1:0]...concat=n=N:v=0:a=1[out]
    const inputArgs: string[] = [];
    let filterComplex = '';

    fileNames.forEach((name, index) => {
        inputArgs.push('-i', name);
        filterComplex += `[${index}:a]`;
    });

    filterComplex += `concat=n=${files.length}:v=0:a=1[out]`;

    // Execute merge
    await ffmpeg.exec([
        ...inputArgs,
        '-filter_complex', filterComplex,
        '-map', '[out]',
        '-c:a', 'libmp3lame', // Encode output to MP3 for compatibility
        '-q:a', '2', // High quality
        outputName
    ]);

    const data = await ffmpeg.readFile(outputName);
    return new Blob([data as any], { type: 'audio/mpeg' });
}
