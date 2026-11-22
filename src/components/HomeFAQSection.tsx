"use client";
import React, { useState } from 'react';

const faqs = [
    { q: "Is my data really private?", a: "Yes. MegaBox runs entirely in your browser using WebAssembly. Your files are never uploaded to any server." },
    { q: "Is it free to use?", a: "Completely free. We believe in open, accessible tools for everyone." },
    { q: "Does it work offline?", a: "Absolutely. Once the page is loaded, you can disconnect and keep working." },
    { q: "What file formats are supported?", a: "We support all major formats including JPG, PNG, WebP, AVIF, SVG, TIFF, BMP, ICO, and more." },
    { q: "How does image compression work?", a: "Our engine uses advanced algorithms to reduce file size while preserving visual quality. You can control the compression level for the perfect balance." },
    { q: "Can I process multiple images at once?", a: "Yes. Most of our tools support batch processing, so you can drag and drop multiple files and process them simultaneously." },
    { q: "Do I need to create an account?", a: "No sign-up required. All tools are available instantly without any registration or login." },
    { q: "Is there a file size limit?", a: "Since everything runs in your browser, the only limit is your device's available memory. Most users can handle files up to 50MB+ easily." },
];

export function HomeFAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

    const left = faqs.slice(0, 4);
    const right = faqs.slice(4);

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map((f) => ({
            "@type": "Question",
            "name": f.q,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": f.a
            }
        }))
    };

    return (
        <section className="mx-auto pb-10" aria-label="Frequently Asked Questions">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-center text-primary uppercase mb-10">
                Frequently Asked Questions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-4">
                    {left.map((faq, i) => {
                        const isOpen = openIndex === i;
                        const qId = `home-faq-q-${i}`;
                        const aId = `home-faq-a-${i}`;
                        return (
                            <div key={i} className="border border-card-border rounded-2xl bg-card/20 overflow-hidden">
                                <button
                                    type="button"
                                    id={qId}
                                    aria-expanded={isOpen}
                                    aria-controls={aId}
                                    onClick={() => toggle(i)}
                                    className="w-full flex items-center justify-between p-6 text-left min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                >
                                    <h3 className="font-bold text-foreground text-lg pr-4">{faq.q}</h3>
                                    <svg
                                        className={`w-5 h-5 shrink-0 text-text-muted transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                                        viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                                        aria-hidden="true"
                                    >
                                        <polyline points="6 9 12 15 18 9" />
                                    </svg>
                                </button>
                                <div
                                    id={aId}
                                    role="region"
                                    aria-labelledby={qId}
                                    className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[1000px] pb-6' : 'max-h-0'}`}
                                >
                                    <p className="text-text-muted font-medium px-6 leading-relaxed">{faq.a}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
                <div className="space-y-4">
                    {right.map((faq, i) => {
                        const idx = i + 4;
                        const isOpen = openIndex === idx;
                        const qId = `home-faq-q-${idx}`;
                        const aId = `home-faq-a-${idx}`;
                        return (
                            <div key={idx} className="border border-card-border rounded-2xl bg-card/20 overflow-hidden">
                                <button
                                    type="button"
                                    id={qId}
                                    aria-expanded={isOpen}
                                    aria-controls={aId}
                                    onClick={() => toggle(idx)}
                                    className="w-full flex items-center justify-between p-6 text-left min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                >
                                    <h3 className="font-bold text-foreground text-lg pr-4">{faq.q}</h3>
                                    <svg
                                        className={`w-5 h-5 shrink-0 text-text-muted transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                                        viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                                        aria-hidden="true"
                                    >
                                        <polyline points="6 9 12 15 18 9" />
                                    </svg>
                                </button>
                                <div
                                    id={aId}
                                    role="region"
                                    aria-labelledby={qId}
                                    className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[1000px] pb-6' : 'max-h-0'}`}
                                >
                                    <p className="text-text-muted font-medium px-6 leading-relaxed">{faq.a}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
