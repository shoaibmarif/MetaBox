"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import clsx from 'clsx';

/* ────────────────────── FAQ Item ────────────────────── */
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

/* ────────────────── Section Wrapper ────────────────── */
function Section({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) {
    return (
        <section id={id} className="space-y-4">
            <h2 className="text-xl font-black tracking-tight text-foreground">{title}</h2>
            {children}
        </section>
    );
}

/* ────────────────── Pill / Tag ────────────────── */
function FormatTag({ label }: { label: string }) {
    return (
        <span className="inline-block px-3 py-1.5 bg-primary/10 text-primary text-xs font-bold rounded-lg">
            {label}
        </span>
    );
}

/* ══════════════════ MAIN COMPONENT ══════════════════ */
export function ConverterSEOContent() {
    return (
        <div className="mt-16 space-y-12">

            {/* ── Tool Overview ── */}
            <Section title="Free Online Image Converter" id="overview">
                <p className="text-sm text-text-muted leading-relaxed">
                    MegaBox Image Converter is a powerful, browser-based tool that lets you convert images between formats instantly. Whether you need to change a PNG to JPG, WebP to PNG, or HEIC to JPG, our tool handles it all locally on your device. Enjoy fast, secure, and high-quality image conversion without uploading your files to any server.
                </p>
            </Section>

            {/* ── Key Features ── */}
            <Section title="Key Features" id="features">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                        { icon: "🔒", title: "100% Private", desc: "All conversions happen locally. Your images never leave your browser." },
                        { icon: "⚡", title: "Lightning Fast", desc: "Powered by WebAssembly for instant format conversion." },
                        { icon: "📦", title: "Bulk Conversion", desc: "Convert multiple images at once to the same or different formats." },
                        { icon: "🔄", title: "All Major Formats", desc: "Support for JPG, PNG, WebP, AVIF, TIFF, HEIC, and more." },
                        { icon: "💎", title: "High Quality", desc: "Preserve image quality during conversion with smart encoding." },
                        { icon: "💾", title: "Zip Download", desc: "Download all converted files in a single ZIP archive." },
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
            <Section title="How to Convert Images" id="how-it-works">
                <div className="space-y-4">
                    {[
                        { step: "1", title: "Upload Images", desc: "Drag and drop your files or click to select. We support bulk uploading." },
                        { step: "2", title: "Select Format", desc: "Choose your desired output format (e.g., convert all to JPG, PNG, or WebP)." },
                        { step: "3", title: "Convert", desc: "Click the 'Convert' button. Processing happens instantly in your browser." },
                        { step: "4", title: "Download", desc: "Save your new images individually or download everything as a ZIP file." },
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

            {/* ── Benefits ── */}
            <Section title="Why Use Our Converter?" id="benefits">
                <ul className="space-y-3">
                    {[
                        "Universal Compatibility — make your images work on any device or platform.",
                        "Web Optimization — convert heavy PNGs to modern WebP or AVIF for faster websites.",
                        "Space Saving — changing formats can often reduce file size significantly.",
                        "No Software Needed — convert images directly in Chrome, Firefox, or Edge.",
                        "Secure & Private — no cloud processing means your data stays with you.",
                        "Free Forever — convert as many images as you want without limits.",
                    ].map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-text-muted">
                            <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0 mt-1.5" />
                            {b}
                        </li>
                    ))}
                </ul>
            </Section>

            {/* ── Supported Formats ── */}
            <Section title="Supported Formats" id="formats">
                <p className="text-sm text-text-muted mb-3">MegaBox supports conversion between all popular image formats:</p>
                <div className="flex flex-wrap gap-2">
                    {["JPEG / JPG", "PNG", "WebP", "AVIF", "TIFF", "HEIC", "BMP", "GIF", "ICO"].map((f) => (
                        <FormatTag key={f} label={f} />
                    ))}
                </div>
                <p className="text-xs text-text-muted mt-3">
                    Note: Animation support (GIF/WebP) handles the first frame for static conversions.
                </p>
            </Section>

            {/* ── FAQ ── */}
            <Section title="Common Questions" id="faq">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                        <FAQItem
                            question="Is this image converter free?"
                            answer="Yes, MegaBox Image Converter is 100% free to use. There are no daily limits, watermarks, or hidden costs."
                        />
                        <FAQItem
                            question="How do I convert HEIC to JPG?"
                            answer="Simply upload your HEIC files (common on iPhones), select 'JPG' as the target format, and click Convert. It's that easy!"
                        />
                        <FAQItem
                            question="Can I convert multiple images at once?"
                            answer="Absolutely. You can select hundreds of images and convert them all in one go. We'll even zip them up for easy downloading."
                        />
                    </div>
                    <div className="space-y-3">
                        <FAQItem
                            question="Does it support transparent backgrounds?"
                            answer="Yes! If you convert to PNG, WebP, or AVIF, transparency is preserved. Converting to JPG will replace transparency with a white background."
                        />
                        <FAQItem
                            question="Is it safe? Where do my files go?"
                            answer="It is completely safe. Your files never leave your computer. All conversion happens locally in your browser using secure WebAssembly technology."
                        />
                        <FAQItem
                            question="What is the best format for the web?"
                            answer="WebP and AVIF are the best modern formats for the web, offering superior compression and quality compared to traditional JPG and PNG."
                        />
                    </div>
                </div>
            </Section>

            {/* ── Related Tools ── */}
            <Section title="Explore More Tools" id="related">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {[
                        { title: "Image Compressor", href: "/tools/image/compress", desc: "Reduce file size" },
                        { title: "Resize Image", href: "/tools/image/resize", desc: "Change dimensions" },
                        { title: "Crop Image", href: "/tools/image/crop", desc: "Trim edges" },
                        { title: "Watermark", href: "/tools/image/watermark", desc: "Protect your work" },
                        { title: "Color Picker", href: "/tools/image/color-picker", desc: "Get color codes" },
                        { title: "ICO Generator", href: "/tools/image/ico-generator", desc: "Make favicons" },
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

            {/* ── Call to Action ── */}
            <section className="text-center py-12 px-6 bg-gradient-to-br from-primary/10 via-transparent to-primary/5 rounded-2xl border border-primary/20">
                <h2 className="text-2xl font-black tracking-tight text-foreground">
                    Convert Your Images Now
                </h2>
                <p className="text-sm text-text-muted mt-3 max-w-lg mx-auto">
                    Fast, free, and secure image conversion. No sign-up required.
                </p>
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="mt-6 inline-flex items-center gap-2 px-8 py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 hover:-translate-y-0.5"
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="18 15 12 9 6 15" /></svg>
                    Start Converting
                </button>
            </section>

        </div>
    );
}
