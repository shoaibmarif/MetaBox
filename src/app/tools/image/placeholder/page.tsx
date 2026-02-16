import React from 'react';
import { ImagePlaceholder } from './ImagePlaceholder';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Placeholder Image Generator
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Create dummy images for your prototypes and mockups. Customize size, colors, and text instantly.
                </p>
            </div>

            <ImagePlaceholder />

            <ToolFAQ
                items={[
                    {
                        question: "Is this free to use?",
                        answer: "Yes, completely free and client-side only."
                    },
                    {
                        question: "Can I use these images on my website?",
                        answer: "Yes, you can download them or use the Data URL directly."
                    }
                ]}
            />
        </div>
    );
}
