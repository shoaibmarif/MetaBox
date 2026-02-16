import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';
import { initFFmpeg } from './videoCompressUtils';

export interface VideoAudioOptions {
    action: 'remove' | 'replace';
    audioFile?: File; // Required if action is 'replace'
}

export async function processVideoAudio(
    videoFile: File,
    options: VideoAudioOptions,
    onProgress?: (progress: number) => void
): Promise<Blob | null> {
    const ffmpeg = await initFFmpeg();

    const { action, audioFile } = options;
    const videoName = `input_video.${videoFile.name.split('.').pop()}`;
    const outputName = 'output.mp4'; // Standardize output container

    await ffmpeg.writeFile(videoName, await fetchFile(videoFile));

    ffmpeg.on('progress', ({ progress, time }) => {
        if (onProgress) onProgress(Math.round(progress * 100));
    });

    if (action === 'remove') {
        // Remove audio: -i video -c copy -an output
        await ffmpeg.exec([
            '-i', videoName,
            '-c', 'copy',
            '-an',
            outputName
        ]);
    } else if (action === 'replace' && audioFile) {
        const audioName = `input_audio.${audioFile.name.split('.').pop()}`;
        await ffmpeg.writeFile(audioName, await fetchFile(audioFile));

        // Replace audio: -i video -i audio -c:v copy -c:a aac -map 0:v:0 -map 1:a:0 output
        // We re-encode audio to aac to ensure compatibility, copy video stream.
        await ffmpeg.exec([
            '-i', videoName,
            '-i', audioName,
            '-c:v', 'copy',
            '-c:a', 'aac',
            '-map', '0:v:0',
            '-map', '1:a:0',
            '-shortest', // Stop when the shorter stream ends (usually video)
            outputName
        ]);
    }

    const data = await ffmpeg.readFile(outputName);
    return new Blob([data as any], { type: 'video/mp4' });
}
