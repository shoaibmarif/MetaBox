import React from 'react';
import { ImageMerger } from './ImageMerger';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Image Merger & Collage
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Combine multiple images into one. Create strips, columns, or grids with custom spacing and colors.
                </p>
            </div>

            <ImageMerger />

            <ToolFAQ
                items={[
                    {
                        question: "Is there a limit to how many images I can merge?",
                        answer: "No hard limit, but performance depends on your device memory. merging 20+ large images might be slow."
                    },
                    {
                        question: "Does it reduce quality?",
                        answer: "We try to maintain high quality (95% JPEG quality), but very large combined images might be downscaled by browsers if they exceed canvas limits."
                    }
                ]}
            />
        </div>
    );
}
