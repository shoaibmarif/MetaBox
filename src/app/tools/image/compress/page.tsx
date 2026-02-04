import { ImageCompressor } from './ImageCompressor';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            Image Compressor
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto">
            Reduce image file size securely in your browser. No uploads, no limits.
        </p>
      </div>
      
      <ImageCompressor />
      
      <ToolFAQ 
        items={[
          {
            question: "How does the client-side image compression work?",
            answer: "We use browser-based APIs and WebAssembly to process your images locally on your device. This means your files never leave your computer, making it faster and more secure than traditional upload-based tools."
          },
          {
            question: "Will I lose quality when compressing my images?",
            answer: "Our 'Smart Compression' algorithm balances file size and visual fidelity. You can achieve up to 80% size reduction with almost zero perceptible loss in quality for web use."
          },
          {
            question: "Is there a limit on file size or quantity?",
            answer: "Since processing happens on your hardware, there are no artificial limits from our side. You can compress large high-resolution images and bulk process multiple files at once."
          },
          {
            question: "Are my private images stored on your servers?",
            answer: "No. MegaBox is a 'Serverless' utility. We don't have a backend that stores images. Your privacy is guaranteed by the architecture of the app itself."
          }
        ]} 
      />
    </div>
  );
}
