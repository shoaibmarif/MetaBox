"use client";
import React from 'react';
import { AudioVolume } from './AudioVolume';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Audio Volume & Channels
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Boost volume, mute channels, or convert between stereo and mono.
                </p>
            </div>

            <AudioVolume />

            <ToolFAQ
                items={[
                    {
                        question: "How much can I boost volume?",
                        answer: "You can boost up to 300%. Be careful, as high boosts might cause distortion."
                    },
                    {
                        question: "What does Mono (Mix) do?",
                        answer: "It combines the left and right channels into one, ensuring the same sound comes out of both speakers."
                    }
                ]}
            />
        </div>
    );
}
