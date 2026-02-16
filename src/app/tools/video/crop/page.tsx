"use client";
import React from 'react';
import { VideoCropper } from './VideoCropper';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Video Cropper
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Crop video to remove unwanted areas or change aspect ratio.
                </p>
            </div>

            <VideoCropper />

            <ToolFAQ
                items={[
                    {
                        question: "How does it work?",
                        answer: "It uses FFmpeg to re-encode the video with the specified crop dimensions."
                    },
                    {
                        question: "Will I lose quality?",
                        answer: "Slightly, as re-encoding is necessary for cropping. We use high-quality settings to minimize this."
                    }
                ]}
            />
        </div>
    );
}
