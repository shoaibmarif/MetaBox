import React from 'react';
import { ImageToPdf } from './ImageToPdf';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Image to PDF Converter
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Convert JPG, PNG, and other images into a single professional PDF document.
                </p>
            </div>

            <ImageToPdf />

            <ToolFAQ
                items={[
                    {
                        question: "Can I reorder pages?",
                        answer: "Yes, use the arrow buttons in the file list to arrange your images before converting."
                    },
                    {
                        question: "Is it secure?",
                        answer: "Fully client-side. Your images never leave your browser."
                    },
                    {
                        question: "What page sizes are supported?",
                        answer: "We support standard A4, US Letter, and a 'Fit to Image' mode that adjusts the PDF page size to match your image dimensions."
                    }
                ]}
            />
        </div>
    );
}
