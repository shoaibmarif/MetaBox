import { VideoMuteResize } from './VideoMuteResize';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Video Mute & Resize
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
            Take control of your videos. Strip audio tracks for silence or adjust resolution dimensions for social media optimization.
        </p>
      </div>
      
      <VideoMuteResize />
    </div>
  );
}
