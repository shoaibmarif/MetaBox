"use client";
import React from 'react';
import dynamic from 'next/dynamic';
import { ToolFAQ } from '@/components/ToolFAQ';

const PdfToImage = dynamic(() => import('./PdfToImage').then(mod => mod.PdfToImage), {
    ssr: false,
    loading: () => <div className="p-8 text-center text-text-muted">Loading PDF Converter...</div>
});

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    PDF to Image Converter
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Convert each page of your PDF into high-quality JPG images.
                </p>
            </div>

            <PdfToImage />

            <ToolFAQ
                items={[
                    {
                        question: "What image format do I get?",
                        answer: "We convert pages to high-quality JPG images, which are compatible with almost everything."
                    },
                    {
                        question: "Is there a page limit?",
                        answer: "No hard limit, but large PDFs with hundreds of pages might take a while to process in your browser."
                    },
                    {
                        question: "Are my files secure?",
                        answer: "Yes! Conversion happens entirely in your browser using JavaScript. No file uploads."
                    }
                ]}
            />
        </div>
    );
}
