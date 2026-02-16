import { ImageCompressor } from './ImageCompressor';
import { CompressorSEOContent } from './CompressorSEOContent';

export default function Page() {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-6 py-12">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
          Image Compressor
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto">
          Reduce image file size securely in your browser. No uploads, no limits.
        </p>
      </div>

      <ImageCompressor />

      <CompressorSEOContent />
    </div>
  );
}
