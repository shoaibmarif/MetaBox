import { VideoTrimmer } from './VideoTrimmer';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Video Trimmer
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto">
            Trim video files using a simple visual slider. Preview available for supported formats.
        </p>
      </div>
      
      <VideoTrimmer />
    </div>
  );
}
