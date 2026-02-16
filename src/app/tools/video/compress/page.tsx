"use client";
import React from 'react';
import { VideoCompressor } from './VideoCompressor';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Video Compressor
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Compress MP4, AVI, MOV videos right in your browser.
                </p>
            </div>

            <VideoCompressor />

            <ToolFAQ
                items={[
                    {
                        question: "Is it secure?",
                        answer: "Yes, fully client-side. Your video never leaves your device."
                    },
                    {
                        question: "Why is it slow?",
                        answer: "Video compression is CPU intensive. Running it in the browser (via WebAssembly) is slower than native apps but more convenient."
                    },
                    {
                        question: "What formats are supported?",
                        answer: "We support MP4, MOV, AVI, and WebM input. Output is always MP4."
                    }
                ]}
            />
        </div>
    );
}
