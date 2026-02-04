import { VideoAudioExtractor } from './VideoAudioExtractor';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Extract Audio from Video
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
            Tear the sound out of any video file. Supports MP4, WebM, MOV, and more. Convert directly to MP3 or WAV.
        </p>
      </div>
      
      <VideoAudioExtractor />
    </div>
  );
}
