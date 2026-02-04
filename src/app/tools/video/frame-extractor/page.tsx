import { FrameExtractor } from './FrameExtractor';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Frame Extractor
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
            Capture the perfect shot. Extract high-resolution static images and thumbnails from any video file with millisecond precision.
        </p>
      </div>
      
      <FrameExtractor />
    </div>
  );
}
