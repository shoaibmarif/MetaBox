import React from 'react';
import { PdfMerger } from './PdfMerger';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Merge PDF Files
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Combine multiple PDFs into one unified document. Drag and drop to reorder pages.
                </p>
            </div>

            <PdfMerger />

            <ToolFAQ
                items={[
                    {
                        question: "How many files can I merge?",
                        answer: "There's no strict limit, but merging very large files (100MB+) might be slow as it happens in your browser."
                    },
                    {
                        question: "Is my data safe?",
                        answer: "Yes, 100% client-side. We don't upload your files to any server."
                    }
                ]}
            />
        </div>
    );
}
