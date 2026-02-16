import React from 'react';
import { ImageWatermark } from './ImageWatermark';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
          Image Watermarker
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto">
          Protect your images with text or logo watermarks. Customizable position, transparency, and style.
        </p>
      </div>

      <ImageWatermark />

      <ToolFAQ
        items={[
          {
            question: "Can I use my own logo?",
            answer: "Yes, switch to the 'Image Watermark' tab and upload your logo (PNG with transparency recommended)."
          },
          {
            question: "Does it support batch processing?",
            answer: "Currently you apply watermark one by one to ensure perfect positioning, but we plan to add batch mode soon."
          }
        ]}
      />
    </div>
  );
}
