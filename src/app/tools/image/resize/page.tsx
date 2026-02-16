import { Metadata } from 'next';
import { ImageResizer } from './ImageResizer';
import { ResizerSEOContent } from './ResizerSEOContent';

export const metadata: Metadata = {
  title: 'Free Image Resizer | Resize JPG, PNG, WebP Online',
  description: 'Resize images by pixel dimensions or percentage instantly. Free, secure, and high-quality bulk image resizing directly in your browser.',
  keywords: 'image resizer, resize image online, bulk image resizer, change photo size, reduce image dimensions',
};

export default function ImageResizerPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      {/* Hero Section */}
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
          Image Resizer
        </h1>
        <p className="text-lg text-text-muted max-w-2xl mx-auto leading-relaxed">
          Change the dimensions of your images instantly. <br className="hidden sm:block" />
          Resize by pixels or percentage with bulk support.
        </p>
      </div>

      {/* Main Tool */}
      <ImageResizer />

      {/* SEO Content */}
      <ResizerSEOContent />
    </div>
  );
}
