"use client";
import React from 'react';
import { AudioVisualizer } from './AudioVisualizer';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Audio Visualizer
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Convert your audio into a video waveform animation. Perfect for social media sharing.
                </p>
            </div>

            <AudioVisualizer />

            <ToolFAQ
                items={[
                    {
                        question: "How long does it take?",
                        answer: "Generating video from audio is computationally intensive. A 3-minute song map take a few minutes to render."
                    },
                    {
                        question: "Can I use a custom background image?",
                        answer: "Currently we only support solid black backgrounds to keep rendering fast, but image support is planned for future updates."
                    }
                ]}
            />
        </div>
    );
}
