import React from 'react';
import { ToolGrid } from '@/components/ToolGrid';

export default function PDFToolsPage() {
    return (
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-24">
            <div className="text-center space-y-6 mb-16">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-primary uppercase">
                    PDF Tools
                </h1>
                <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto">
                    Split, merge, compress, and convert PDF files securely in your browser.
                </p>
            </div>

            <div className="border border-dashed border-card-border rounded-3xl p-12 text-center bg-card/10">
                <p className="text-2xl font-bold text-text-muted mb-4">Coming Soon</p>
                <p className="text-text-muted">We are working hard to bring you the best PDF tools.</p>
            </div>
        </div>
    );
}
