import { AudioMerger } from './AudioMerger';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Audio Merger
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
            Combine multiple audio tracks into one continuous file. Perfect for making playlists, podcasts, or music mixes.
        </p>
      </div>
      
      <AudioMerger />
    </div>
  );
}
