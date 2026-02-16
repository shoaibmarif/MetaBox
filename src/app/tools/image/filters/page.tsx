import React from 'react';
import { ImageFilters } from './ImageFilters';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
          Image Filters & Effects
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto">
          Apply professional filters, adjust brightness, contrast, and more. Instant preview, secure processing.
        </p>
      </div>

      <ImageFilters />

      <ToolFAQ
        items={[
          {
            question: "Are the filters applied locally?",
            answer: "Yes, all processing happens in your browser using advanced Canvas and WebAssembly technologies."
          },
          {
            question: "Can I save my own presets?",
            answer: "Currently we offer a set of high-quality built-in presets. Custom preset saving is coming in a future update."
          }
        ]}
      />
    </div>
  );
}
