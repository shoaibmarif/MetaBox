import React from 'react';
import { ImageExif } from './ImageExif';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
          EXIF Metadata Viewer & Remover
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto">
          View hidden metadata like GPS, camera settings, and dates. Remove it instantly for privacy.
        </p>
      </div>

      <ImageExif />

      <ToolFAQ
        items={[
          {
            question: "What is EXIF data?",
            answer: "Exchangeable Image File Format (EXIF) stores information like camera model, date, time, and GPS location inside your images."
          },
          {
            question: "Does removing metadata lower quality?",
            answer: "Only slightly, as re-saving the image (necessary to strip tags) involves re-compression. We use high quality settings."
          }
        ]}
      />
    </div>
  );
}
