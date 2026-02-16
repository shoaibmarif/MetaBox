"use client";
import React from 'react';
import { PdfMetadataEditor } from './PdfMetadataEditor';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    PDF Metadata Editor
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    View, edit, and update PDF properties like Title, Author, and Keywords.
                </p>
            </div>

            <PdfMetadataEditor />

            <ToolFAQ
                items={[
                    {
                        question: "What is PDF metadata?",
                        answer: "Metadata is hidden information about the file, such as who created it, when, and what software was used."
                    },
                    {
                        question: "Why edit metadata?",
                        answer: "Clean up sensitive info, improve searchability, or correct author names before sharing."
                    },
                    {
                        question: "Does this modify the visible content?",
                        answer: "No, it only changes the document properties. The visible text and images remain unchanged."
                    }
                ]}
            />
        </div>
    );
}
