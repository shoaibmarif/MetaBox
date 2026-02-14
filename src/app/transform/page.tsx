import { ImageTransformer } from './ImageTransformer';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Rotate & Flip
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
            Quickly adjust your image orientation. Rotate by any angle or flip vertically and horizontally.
        </p>
      </div>
      
      <ImageTransformer />
    </div>
  );
}
