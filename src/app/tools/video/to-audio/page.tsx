"use client";
import React from 'react';
import { VideoToAudio } from './VideoToAudio';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Video to Audio
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Extract high-quality audio from video files. Save as MP3, AAC, or WAV.
                </p>
            </div>

            <VideoToAudio />

            <ToolFAQ
                items={[
                    {
                        question: "Does it work with music videos?",
                        answer: "Yes, it's perfect for converting music videos to MP3 songs."
                    },
                    {
                        question: "Is the quality preserved?",
                        answer: "Yes, we use high-quality encoding settings. Use WAV for lossless extraction."
                    }
                ]}
            />
        </div>
    );
}
