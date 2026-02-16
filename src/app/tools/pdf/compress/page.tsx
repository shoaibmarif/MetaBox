"use client";
import React from 'react';
import { PdfCompressor } from './PdfCompressor';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    PDF Compressor
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Reduce PDF file size securely in your browser.
                </p>
            </div>

            <PdfCompressor />

            <ToolFAQ
                items={[
                    {
                        question: "How does it work?",
                        answer: "We convert your PDF pages into optimized images and create a new, smaller PDF. This is great for scanned documents."
                    },
                    {
                        question: "Will text be selectable?",
                        answer: "No, this method rasterizes the text into images to achieve high compression. If you need searchable text, this might not be suitable."
                    },
                    {
                        question: "Is my data safe?",
                        answer: "Yes! All compression happens locally in your browser. No files are ever uploaded to our servers."
                    }
                ]}
            />
        </div>
    );
}
