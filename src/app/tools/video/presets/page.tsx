import { VideoPresets } from './VideoPresets';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Smart Video Presets
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
            Take the guesswork out of video optimization. One-click presets for Discord, Twitter, Instagram, and more, with built-in file size limits.
        </p>
      </div>
      
      <VideoPresets />
    </div>
  );
}
