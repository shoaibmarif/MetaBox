import React from 'react';
import { ImageFavicon } from './ImageFavicon';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
          Favicon Generator
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto">
          Convert any image to a standardized favicon.ico and app icons for your website.
        </p>
      </div>

      <ImageFavicon />

      <ToolFAQ
        items={[
          {
            question: "What formats are included?",
            answer: "We generate a standard favicon.ico (16/32/48px) and PNGs for Apple Touch Icon and Android Chrome."
          },
          {
            question: "Is the conversion done on server?",
            answer: "No, everything is processed in your browser for privacy."
          }
        ]}
      />
    </div>
  );
}
