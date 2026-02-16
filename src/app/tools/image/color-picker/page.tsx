import React from 'react';
import { ImageColorTools } from './ImageColorTools';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
          Image Color Tools
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto">
          Extract dominant color palettes or pick specific colors from your images.
        </p>
      </div>

      <ImageColorTools />

      <ToolFAQ
        items={[
          {
            question: "How is the palette generated?",
            answer: "We analyze the pixels in your image and group them to find the most frequent colors."
          },
          {
            question: "Can I copy the color codes?",
            answer: "Yes, simply click on any color swatch or hex code to copy it to your clipboard."
          }
        ]}
      />
    </div>
  );
}
