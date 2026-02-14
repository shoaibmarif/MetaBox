import { ImageCropper } from './ImageCropper';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Image Cropper
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
            Crop your images with precision. Custom ratios, freeform selection, and high-quality export.
        </p>
      </div>
      
      <ImageCropper />
    </div>
  );
}
