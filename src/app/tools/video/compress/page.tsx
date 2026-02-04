import { VideoCompressor } from './VideoCompressor';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Video Compressor
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto">
            Reduce video file size by adjusting quality (CRF). Supports H.264 compression.
        </p>
      </div>
      
      <VideoCompressor />
    </div>
  );
}
