"use client";
import React from 'react';
import { VideoConverter } from './VideoConverter';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Video Converter
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Convert video files to MP4, WebM, AVI, or MOV format.
                </p>
            </div>

            <VideoConverter />

            <ToolFAQ
                items={[
                    {
                        question: "Is it secure?",
                        answer: "Yes, fully client-side using WebAssembly technology."
                    },
                    {
                        question: "How long does it take?",
                        answer: "It depends on your computer's speed and the video size. Short videos convert quickly."
                    },
                    {
                        question: "Can I convert large files?",
                        answer: "We recommend files under 500MB for browser stability."
                    }
                ]}
            />
        </div>
    );
}
