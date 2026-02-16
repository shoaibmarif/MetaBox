"use client";
import React from 'react';
import { VideoToGif } from './VideoToGif';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Video to GIF
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Convert video clips into animated GIFs.
                </p>
            </div>

            <VideoToGif />

            <ToolFAQ
                items={[
                    {
                        question: "Is the GIF high quality?",
                        answer: "Yes, we use a two-pass encdong process to generate an optimized color palette for the best quality GIF."
                    },
                    {
                        question: "Why is it slow?",
                        answer: "GIFs are inefficient. Generating a high-quality GIF from video requires processing every frame. Keep clips short."
                    }
                ]}
            />
        </div>
    );
}
