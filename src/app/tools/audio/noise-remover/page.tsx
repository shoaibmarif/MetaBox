"use client";
import React from 'react';
import { AudioCleanup } from '@/components/AudioCleanup';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Noise Remover (Experimental)
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Reduce background noise and hum from your audio recordings.
                </p>
            </div>

            <AudioCleanup
                type="noise"
                title="Noise Reduction"
                description="Applies FFT-based noise reduction and high-pass filtering to remove rumble and hiss."
                icon="🔇"
            />

            <ToolFAQ
                items={[
                    {
                        question: "How well does it work?",
                        answer: "It works best for constant background noise like fans or air conditioning. Complex noise might not be fully removed."
                    },
                    {
                        question: "Will it affect my voice?",
                        answer: "Aggressive noise reduction can sometimes make voices sound robotic. We use safe defaults to minimize this."
                    }
                ]}
            />
        </div>
    );
}
