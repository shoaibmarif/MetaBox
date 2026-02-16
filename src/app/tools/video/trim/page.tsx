"use client";
import React from 'react';
import { VideoTrimmer } from './VideoTrimmer';
import { ToolFAQ } from '@/components/ToolFAQ';

export default function Page() {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-primary">
                    Video Trimmer
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Cut out unwanted parts of your video by setting start and end times.
                </p>
            </div>

            <VideoTrimmer />

            <ToolFAQ
                items={[
                    {
                        question: "Is it precise?",
                        answer: "Yes, we re-encode the video to ensure frame-accurate cutting."
                    },
                    {
                        question: "Does it support large videos?",
                        answer: "Yes, but browser memory limits apply. 500MB is a safe limit."
                    },
                    {
                        question: "Can I extract multiple segments?",
                        answer: "Currently only one segment at a time. Save it, then start over for another."
                    }
                ]}
            />
        </div>
    );
}
