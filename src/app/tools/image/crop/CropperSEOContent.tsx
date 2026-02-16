"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import clsx from 'clsx';

function FAQItem({ question, answer }: { question: string; answer: string }) {
    const [open, setOpen] = useState(false);
    return (
        <div className="border border-card-border rounded-xl overflow-hidden transition-all">
            <button
                onClick={() => setOpen(!open)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-card-border/10 transition-colors"
            >
                <span className="font-bold text-foreground text-sm pr-4">{question}</span>
                <svg
                    className={clsx("w-5 h-5 text-text-muted shrink-0 transition-transform duration-300", open && "rotate-180")}
                    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                >
                    <polyline points="6 9 12 15 18 9" />
                </svg>
            </button>
            {open && (
                <div className="px-5 pb-5 text-sm text-text-muted leading-relaxed border-t border-card-border/50 pt-4">
                    {answer}
                </div>
            )}
        </div>
    );
}

function Section({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) {
    return (
        <section id={id} className="space-y-4">
            <h2 className="text-xl font-black tracking-tight text-foreground">{title}</h2>
            {children}
        </section>
    );
}

export function CropperSEOContent() {
    return (
        <div className="mt-16 space-y-12">

            {/* ── Tool Overview ── */}
            <Section title="Free Online Image Cropper" id="overview">
                <p className="text-sm text-text-muted leading-relaxed">
                    MegaBox Image Cropper gives you the tools to frame your photos perfectly. Cut out unwanted areas, focus on the subject, or adjust aspect ratios for social media platforms like Instagram, Twitter, and Facebook. It works instantly in your browser without uploading your files.
                </p>
            </Section>

            {/* ── Key Features ── */}
            <Section title="Key Features" id="features">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                        { icon: "✂️", title: "Precise Cropping", desc: "Drag and resize the crop area with visual guides." },
                        { icon: "📱", title: "Social Presets", desc: "Ready-made aspect ratios for Instagram, YouTube, etc." },
                        { icon: "🔒", title: "Secure & Private", desc: "No uploads. Images are processed locally in your browser." },
                        { icon: "🔄", title: "Rotate & Flip", desc: "Correct orientation before cropping." },
                        { icon: "🖼️", title: "High Quality", desc: "Download high-resolution crops without compression artifacts." },
                        { icon: "🖱️", title: "Intuitive UI", desc: "Easy-to-use interface for quick edits." },
                    ].map((f) => (
                        <div key={f.title} className="flex gap-3 p-4 rounded-xl bg-card border border-card-border">
                            <span className="text-2xl shrink-0">{f.icon}</span>
                            <div>
                                <h3 className="text-sm font-bold text-foreground">{f.title}</h3>
                                <p className="text-xs text-text-muted mt-1 leading-relaxed">{f.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Section>

            {/* ── How It Works ── */}
            <Section title="How to Crop Images" id="how-it-works">
                <div className="space-y-4">
                    {[
                        { step: "1", title: "Upload Image", desc: "Upload the photo you want to crop." },
                        { step: "2", title: "Adjust Frame", desc: "Move the crop box to select the area you want to keep." },
                        { step: "3", title: "Apply Crop", desc: "Preview the result and confirm the selection." },
                        { step: "4", title: "Download", desc: "Save the perfectly cropped image to your device." },
                    ].map((s) => (
                        <div key={s.step} className="flex gap-4 items-start">
                            <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-black shrink-0">
                                {s.step}
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-foreground">{s.title}</h3>
                                <p className="text-xs text-text-muted mt-0.5 leading-relaxed">{s.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Section>

            {/* ── FAQ ── */}
            <Section title="Frequently Asked Questions" id="faq">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                        <FAQItem
                            question="Can I crop multiple images at once?"
                            answer="Currently, precise cropping requires individual attention for each photo. You can upload multiple files and crop them one by one in the queue."
                        />
                        <FAQItem
                            question="What is the best aspect ratio for Instagram?"
                            answer="For posts, 4:5 (portrait) or 1:1 (square) is recommended. For stories, use 9:16."
                        />
                        <FAQItem
                            question="Will cropping lower the resolution?"
                            answer="Cropping removes pixels, so the total resolution decreases, but the quality of the remaining pixels is preserved."
                        />
                    </div>
                    <div className="space-y-3">
                        <FAQItem
                            question="Is it free?"
                            answer="Yes, MegaBox Image Cropper is completely free to use without limits."
                        />
                        <FAQItem
                            question="Does it support circular cropping?"
                            answer="Our tool focuses on rectangular crops for standard file formats. Circular crops usually require saving as PNG with transparency."
                        />
                        <FAQItem
                            question="Do you store my photos?"
                            answer="No. Your photos stay on your device and are never sent to a server."
                        />
                    </div>
                </div>
            </Section>

        </div>
    );
}
