import { AudioCompressor } from './AudioCompressor';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Audio Compressor
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto">
            Reduce audio file size by adjusting bitrate (320kbps to 32kbps).
        </p>
      </div>
      
      <AudioCompressor />
    </div>
  );
}
