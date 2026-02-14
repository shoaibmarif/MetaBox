import { ImageConverter } from './ImageConverter';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Image Converter
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto">
            Convert images between formats (JPG, PNG, WebP, GIF, etc.) entirely in your browser.
        </p>
      </div>
      
      <ImageConverter />
      
      <ToolFAQ 
        items={[
          {
            question: "Which image formats are supported for conversion?",
            answer: "Our engine supports all major web and professional formats including JPEG, PNG, WebP, SVG, BMP, ICO, and TIFF. You can convert between any of these formats with high precision."
          },
          {
            question: "Is my data secure when converting images online?",
            answer: "Yes, 100%. Unlike other online converters, we process everything locally in your browser using WebAssembly. Your images are never uploaded to any server, ensuring total privacy."
          },
          {
            question: "Can I convert images to SVG or ICO?",
            answer: "Absolutely. Our tool can rasterize complex images into high-quality SVG paths or generate multi-size ICO files perfect for website favicons and app icons."
          },
          {
            question: "Does conversion affect the image quality?",
            answer: "We use high-fidelity algorithms to ensure minimal data loss. For formats like PNG and WebP (lossless), the quality remains 100% identical to the source."
          }
        ]} 
      />
    </div>
  );
}
