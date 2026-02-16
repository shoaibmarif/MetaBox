"use client";
import React from 'react';
import { AudioCleanup } from '@/components/AudioCleanup';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Vocal Remover (Experimental)
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Attempt to remove vocals from songs to create karaoke tracks.
                </p>
            </div>

            <AudioCleanup
                type="vocal"
                title="Center Channel Cancellation"
                description="Removes audio that is identical in both left and right channels (usually vocals)."
                icon="🎤"
            />

            <ToolFAQ
                items={[
                    {
                        question: "Why can I still hear vocals?",
                        answer: "This tool uses center-cancellation. If vocals have stereo effects (reverb, chorus) or aren't perfectly centered, they won't be fully removed."
                    },
                    {
                        question: "Does it work on mono files?",
                        answer: "No, vocal removal requires a stereo file where vocals are centered and instruments are panned."
                    }
                ]}
            />
        </div>
    );
}
