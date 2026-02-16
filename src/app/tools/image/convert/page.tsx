import { Metadata } from 'next';
import { ImageConverter } from './ImageConverter';
import { ConverterSEOContent } from './ConverterSEOContent';

export const metadata: Metadata = {
  title: 'Free Image Converter | Convert JPG, PNG, WebP, HEIC Online',
  description: 'Convert images between JPG, PNG, WebP, AVIF, TIFF, and HEIC formats instantly. Free, secure, and unlimited local processing with no file uploads.',
  keywords: 'image converter, jpg to png, webp converter, heic to jpg, free image converter, bulk image converter, online converter',
};

export default function ImageConverterPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      {/* Hero Section */}
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
          Image Converter
        </h1>
        <p className="text-lg text-text-muted max-w-2xl mx-auto leading-relaxed">
          Convert your images to JPG, PNG, WebP or other formats instantly. <br className="hidden sm:block" />
          Secure, client-side processing with no file limits.
        </p>
      </div>

      {/* Main Tool */}
      <ImageConverter />

      {/* SEO Content */}
      <ConverterSEOContent />
    </div>
  );
}
