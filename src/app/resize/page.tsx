import { ImageResizer } from './ImageResizer';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Image Resizer
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto">
            Resize images by percentage while maintaining high quality. Processing happens entirely on your device.
        </p>
      </div>
      
      <ImageResizer />
    </div>
  );
}
