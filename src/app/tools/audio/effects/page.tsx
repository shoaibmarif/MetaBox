"use client";
import React from 'react';
import { AudioEffects } from './AudioEffects';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Audio Effects
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Add Fade In, Fade Out, and Echo effects to your audio files.
                </p>
            </div>

            <AudioEffects />

            <ToolFAQ
                items={[
                    {
                        question: "Why do I need to know the duration for Fade Out?",
                        answer: "Fade Out is calculated from the end of the file, so we need to know exactly how long the audio uses appropriate starting points."
                    },
                    {
                        question: "Can I combine multiple effects?",
                        answer: "Yes! You can apply Fade In, Fade Out, and Echo all at once."
                    }
                ]}
            />
        </div>
    );
}
