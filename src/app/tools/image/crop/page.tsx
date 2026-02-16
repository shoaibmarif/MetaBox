import { Metadata } from 'next';
import { ImageCropper } from './ImageCropper';
import { CropperSEOContent } from './CropperSEOContent';

export const metadata: Metadata = {
  title: 'Free Image Cropper | Crop Photos Online',
  description: 'Crop images online for free. Adjust frames, set aspect ratios for social media, and download high-quality crops securely in your browser.',
  keywords: 'image cropper, crop photo online, free image clipper, instagram cropper, trim image',
};

export default function ImageCropperPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      {/* Hero Section */}
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
          Image Cropper
        </h1>
        <p className="text-lg text-text-muted max-w-2xl mx-auto leading-relaxed">
          Crop and frame your photos perfectly. <br className="hidden sm:block" />
          Use presets for social media or freeform cropping.
        </p>
      </div>

      {/* Main Tool */}
      <ImageCropper />

      {/* SEO Content */}
      <CropperSEOContent />
    </div>
  );
}
