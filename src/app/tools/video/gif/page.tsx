import { VideoToGif } from './VideoToGif';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Video → GIF Converter
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
            Turn video clips into smooth, high-quality animated GIFs. Optimized for web sharing and social media.
        </p>
      </div>
      
      <VideoToGif />
    </div>
  );
}
