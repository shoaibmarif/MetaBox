import React from 'react';
import { ImageBorder } from './ImageBorder';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Image Border & Frame
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Add polished borders, colored frames, or polaroid effects to your images.
                </p>
            </div>

            <ImageBorder />

            <ToolFAQ
                items={[
                    {
                        question: "Does this crop my image?",
                        answer: "No, the border is added around your image, increasing the total size."
                    },
                    {
                        question: "Can I batch process?",
                        answer: "Yes, upload multiple images and click 'Apply A' to process them all at once."
                    }
                ]}
            />
        </div>
    );
}
