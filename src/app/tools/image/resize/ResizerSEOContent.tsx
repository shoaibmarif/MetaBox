"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import clsx from 'clsx';

/* ────────────────────── FAQ Item (Reusable) ────────────────────── */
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

export function ResizerSEOContent() {
    return (
        <div className="mt-16 space-y-12">

            {/* ── Tool Overview ── */}
            <Section title="Free Online Image Resizer" id="overview">
                <p className="text-sm text-text-muted leading-relaxed">
                    MegaBox Image Resizer is the easiest way to change the dimensions of your images without losing quality. Whether you need to resize a photo for Instagram, create a thumbnail for YouTube, or optimize product images for your e-commerce store, our tool helps you do it instantly in your browser.
                </p>
            </Section>

            {/* ── Key Features ── */}
            <Section title="Key Features" id="features">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                        { icon: "📏", title: "Pixel Perfect", desc: "Resize by exact pixels or percentage scaling." },
                        { icon: "🔒", title: "100% Private", desc: "All resizing happens locally on your device." },
                        { icon: "📦", title: "Bulk Resizing", desc: "Resize multiple images at once to the same dimensions." },
                        { icon: "📐", title: "Aspect Ratio", desc: "Lock aspect ratio to prevent image distortion." },
                        { icon: "⚡", title: "Instant Result", desc: "Powered by WebAssembly for blazing fast processing." },
                        { icon: "💾", title: "Easy Download", desc: "Download resized images individually or as a ZIP." },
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
            <Section title="How to Resize Images" id="how-it-works">
                <div className="space-y-4">
                    {[
                        { step: "1", title: "Upload Images", desc: "Drag and drop your images onto the upload area." },
                        { step: "2", title: "Choose Dimensions", desc: "Enter new width/height in pixels or select a percentage (e.g. 50%)." },
                        { step: "3", title: "Resize", desc: "Click 'Resize All' to process your images instantly." },
                        { step: "4", title: "Download", desc: "Save your resized images to your computer." },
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
                            question="Does resizing reduce image quality?"
                            answer="Reducing image size (downscaling) generally preserves quality. Enlarging (upscaling) may cause some blurriness, but our high-quality algorithms minimize this effect."
                        />
                        <FAQItem
                            question="How do I convert inches/cm to pixels?"
                            answer="Pixels depend on DPI (Dots Per Inch). For standard web screens (96 DPI), 1 inch ≈ 96 pixels."
                        />
                        <FAQItem
                            question="Can I resize standard sizes like 1080p?"
                            answer="Yes! Simply enter 1920 for width and 1080 for height (or let aspect ratio calculate the height automatically)."
                        />
                    </div>
                    <div className="space-y-3">
                        <FAQItem
                            question="Is my data safe?"
                            answer="Absolutely. We process everything in your browser. No images are uploaded to our servers."
                        />
                        <FAQItem
                            question="Can I resize a batch of photos?"
                            answer="Yes, you can upload as many photos as you want and resize them all to the same target dimensions."
                        />
                        <FAQItem
                            question="What formats are supported?"
                            answer="We support resizing for JPG, PNG, WebP, and converting other formats to these during the process."
                        />
                    </div>
                </div>
            </Section>

            {/* ── Related Tools ── */}
            <Section title="More Image Tools" id="related">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {[
                        { title: "Image Compressor", href: "/tools/image/compress", desc: "Reduce file size" },
                        { title: "Image Converter", href: "/tools/image/convert", desc: "Change format" },
                        { title: "Crop Image", href: "/tools/image/crop", desc: "Trim edges" },
                        { title: "Watermark", href: "/tools/image/watermark", desc: "Add logo/text" },
                    ].map((t) => (
                        <Link
                            key={t.href}
                            href={t.href}
                            className="p-4 rounded-xl bg-card border border-card-border hover:border-primary/30 hover:shadow-md transition-all group"
                        >
                            <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">{t.title}</h3>
                            <p className="text-xs text-text-muted mt-1">{t.desc}</p>
                        </Link>
                    ))}
                </div>
            </Section>

        </div>
    );
}
