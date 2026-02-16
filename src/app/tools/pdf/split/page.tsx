import React from 'react';
import { PdfSplitter } from './PdfSplitter';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Split PDF
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Extract pages from your PDF documents or save each page as a separate file.
                </p>
            </div>

            <PdfSplitter />

            <ToolFAQ
                items={[
                    {
                        question: "Can I extract customized ranges?",
                        answer: "Yes, you can specify exactly which pages to extract (e.g. '1-3, 7, 9-12')."
                    },
                    {
                        question: "Does it work with large files?",
                        answer: "Yes, provided your device has enough memory to load the PDF in the browser."
                    }
                ]}
            />
        </div>
    );
}
