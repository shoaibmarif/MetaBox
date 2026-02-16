"use client";
import React from 'react';
import { PdfSecurity } from './PdfSecurity';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    PDF Security
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Encrypt your PDF with a password or remove password protection.
                </p>
            </div>

            <PdfSecurity />

            <ToolFAQ
                items={[
                    {
                        question: "What encryption is used?",
                        answer: "We use standard PDF encryption (likely AES-128 or better depending on browser support) provided by pdf-lib."
                    },
                    {
                        question: "Can I remove a password if I don't know it?",
                        answer: "No. You must know the current password to unlock the file and remove security."
                    },
                    {
                        question: "Is it secure?",
                        answer: "Yes, all processing happens locally in your browser."
                    }
                ]}
            />
        </div>
    );
}
