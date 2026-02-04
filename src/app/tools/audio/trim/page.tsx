import { AudioTrimmer } from './AudioTrimmer';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Audio Trimmer
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto">
            Trim and cut audio files with precision using the visual waveform editor.
        </p>
      </div>
      
      <AudioTrimmer />
    </div>
  );
}
