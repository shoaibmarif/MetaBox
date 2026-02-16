import React from 'react';
import { ImageTransformer } from './ImageTransformer';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
          Rotate & Flip Images
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto">
          Quickly rotate, resize, and flip your images online. Simple, fast, and secure.
        </p>
      </div>

      <ImageTransformer />

      <ToolFAQ
        items={[
          {
            question: "Can I flip an image horizontally?",
            answer: "Yes, use the 'Flip H' button to mirror your image horizontally, or 'Flip V' for vertical mirroring."
          },
          {
            question: "Does it support arbitrary rotation?",
            answer: "Yes, you can rotate 90 degrees at a time or use the slider for precise angle adjustments."
          }
        ]}
      />
    </div>
  );
}
