import { AudioMetadataTool } from './AudioMetadataTool';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Audio Metadata Viewer
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
            Inspect the hidden details of your audio files. View ID3 tags, sample rates, bitrates, and technical properties.
        </p>
      </div>
      
      <AudioMetadataTool />
    </div>
  );
}
