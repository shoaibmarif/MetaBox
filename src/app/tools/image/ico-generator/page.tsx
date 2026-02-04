import { IcoGenerator } from './IcoGenerator';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
            ICO Generator
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto font-medium">
            Generate high-quality multi-size ICO favicons from any image. Perfect for websites and app icons.
        </p>
      </div>
      
      <IcoGenerator />

      <ToolFAQ 
        items={[
          {
            question: "What makes a good ICO favicon?",
            answer: "A good favicon should be simple and recognizable at small sizes. Our generator allows you to include multiple resolutions (16x16 to 256x256) within a single .ico file to ensure it looks crisp on everything from browser tabs to desktop shortcuts."
          },
          {
            question: "Why should I use a multi-resolution ICO file?",
            answer: "Standard PNGs only provide one size. A multi-resolution ICO file contains multiple images inside, allowing the operating system or browser to pick the best fit for the current display context, preventing blurriness."
          },
          {
            question: "Does this tool support transparency?",
            answer: "Yes. If your source image (like a PNG or SVG) has transparency, our ICO generator will preserve the alpha channel, ensuring your favicon looks perfect on any background."
          },
          {
            question: "Is it safe to generate favicons using my company logo?",
            answer: "Absolutely. Processing is done entirely in your browser. Your logo is never uploaded to our servers, keeping your brand assets private and secure."
          }
        ]} 
      />
    </div>
  );
}
