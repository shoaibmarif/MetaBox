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
export function CompressorSEOContent() {
    return (
        <div className="mt-16 space-y-12">

            {/* ── Tool Overview ── */}
            <Section title="Tool Overview" id="overview">
                <p className="text-sm text-text-muted leading-relaxed">
                    MegaBox Image Compressor is a powerful, browser-based tool that reduces the file size of your images without compromising visual quality. Built with cutting-edge WebAssembly and Canvas APIs, every pixel of your image is processed locally on your device — nothing is uploaded to any server. Whether you need to optimize images for a website, email attachments, or social media, MegaBox delivers blazing-fast compression with full privacy.
                </p>
            </Section>

            {/* ── Key Features ── */}
            <Section title="Key Features" id="features">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                        { icon: "🔒", title: "100% Private", desc: "All processing happens locally. Your images never leave your device." },
                        { icon: "⚡", title: "Lightning Fast", desc: "WebAssembly-powered engine compresses images in milliseconds." },
                        { icon: "📦", title: "Bulk Processing", desc: "Compress multiple images at once with progress tracking for each file." },
                        { icon: "🎯", title: "Smart Compression", desc: "Intelligent algorithms balance file size and visual quality automatically." },
                        { icon: "📊", title: "Live Comparison", desc: "Side-by-side comparison with magnifier to inspect quality differences." },
                        { icon: "💾", title: "Batch Download", desc: "Download all compressed images at once as a ZIP archive." },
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
            <Section title="How It Works" id="how-it-works">
                <div className="space-y-4">
                    {[
                        { step: "1", title: "Upload Your Images", desc: "Drag and drop your images or click to browse. Supports JPEG, PNG, WebP, AVIF, TIFF, and HEIC formats." },
                        { step: "2", title: "Choose Compression Settings", desc: "Select your preferred quality level using the slider. Lower quality means smaller file size, while higher quality preserves more detail." },
                        { step: "3", title: "Compress Instantly", desc: "Click 'Compress All' and watch as each image is processed in real-time with progress indicators." },
                        { step: "4", title: "Download Results", desc: "Download individual compressed images or grab them all at once as a ZIP file." },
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
            <Section title="Benefits" id="benefits">
                <ul className="space-y-3">
                    {[
                        "Faster page load times — compressed images load 2-5x faster on websites.",
                        "Lower bandwidth costs — reduce hosting costs with smaller image assets.",
                        "Better SEO rankings — Google rewards faster pages with higher search positions.",
                        "Improved user experience — visitors stay longer on fast-loading pages.",
                        "No software installation — works directly in your browser on any OS.",
                        "Complete data privacy — zero server communication during processing.",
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
                <p className="text-sm text-text-muted mb-3">MegaBox supports all major image formats used on the web and in photography:</p>
                <div className="flex flex-wrap gap-2">
                    {["JPEG / JPG", "PNG", "WebP", "AVIF", "TIFF", "HEIC / HEIF", "BMP", "GIF"].map((f) => (
                        <FormatTag key={f} label={f} />
                    ))}
                </div>
                <p className="text-xs text-text-muted mt-3">
                    HEIC/HEIF and TIFF images are automatically converted to a web-compatible format before compression.
                </p>
            </Section>

            {/* ── Use Cases ── */}
            <Section title="Use Cases" id="use-cases">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                        { title: "Web Development", desc: "Optimize images before deploying to reduce page weight and improve Core Web Vitals scores." },
                        { title: "E-commerce", desc: "Compress product photos for faster catalog browsing and improved conversion rates." },
                        { title: "Email Marketing", desc: "Reduce newsletter image sizes to stay under email size limits and load quickly on mobile." },
                        { title: "Social Media", desc: "Prepare images for platforms without losing quality from double-compression." },
                        { title: "Blogging", desc: "Keep your blog fast with optimized feature images and inline graphics." },
                        { title: "Photography", desc: "Create web-ready versions of your portfolio without degrading the originals." },
                    ].map((uc) => (
                        <div key={uc.title} className="p-4 rounded-xl bg-card border border-card-border">
                            <h3 className="text-sm font-bold text-foreground">{uc.title}</h3>
                            <p className="text-xs text-text-muted mt-1 leading-relaxed">{uc.desc}</p>
                        </div>
                    ))}
                </div>
            </Section>

            {/* ── Detailed Explanation ── */}
            <Section title="Detailed Explanation" id="detailed">
                <div className="space-y-4 text-sm text-text-muted leading-relaxed">
                    <p>
                        Image compression works by reducing the amount of data needed to represent an image. There are two main approaches: <strong className="text-foreground">lossy</strong> and <strong className="text-foreground">lossless</strong> compression.
                    </p>
                    <p>
                        <strong className="text-foreground">Lossy compression</strong> (used for JPEG and WebP) removes data that the human eye is less sensitive to, such as subtle color variations. This can achieve dramatic file size reductions (60-90%) with minimal visible quality loss. MegaBox uses advanced perceptual algorithms to make these decisions intelligently.
                    </p>
                    <p>
                        <strong className="text-foreground">Lossless compression</strong> (used for PNG) reorganizes the data more efficiently without removing anything. The resulting image is pixel-identical to the original, but typically achieves 10-40% size reduction.
                    </p>
                    <p>
                        MegaBox automatically selects the best compression strategy based on your image format and the quality level you choose. For JPEG files, it re-encodes using an optimized Huffman table and removes unnecessary metadata. For PNG files, it applies DEFLATE optimization and palette reduction where possible.
                    </p>
                </div>
            </Section>

            {/* ── FAQ ── */}
            <Section title="Frequently Asked Questions (FAQ)" id="faq">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                        <FAQItem
                            question="How does the client-side image compression work?"
                            answer="We use browser-based APIs and WebAssembly to process your images locally on your device. This means your files never leave your computer, making it faster and more secure than traditional upload-based tools."
                        />
                        <FAQItem
                            question="Will I lose quality when compressing my images?"
                            answer="Our 'Smart Compression' algorithm balances file size and visual fidelity. You can achieve up to 80% size reduction with almost zero perceptible loss in quality for web use. Use the built-in comparison tool to verify quality before downloading."
                        />
                        <FAQItem
                            question="Is there a limit on file size or quantity?"
                            answer="No. MegaBox runs entirely on your hardware, so there are no artificial limits. You can compress exceptionally large high-resolution images and bulk process hundreds of files at once. Performance depends on your device's capabilities."
                        />
                        <FAQItem
                            question="Are my images stored on your servers?"
                            answer="No. MegaBox is a 'Serverless' utility. We don't have a backend that stores images. Your privacy is guaranteed by the architecture of the app itself."
                        />
                    </div>
                    <div className="space-y-3">
                        <FAQItem
                            question="What's the difference between quality levels?"
                            answer="Quality 90-100 preserves virtually all detail (10-20% reduction). Quality 70-89 is ideal for web use (40-60% reduction). Quality 50-69 is aggressive but still looks good on screens (60-80% reduction). Below 50, visible artifacts may appear."
                        />
                        <FAQItem
                            question="Can I compress images offline?"
                            answer="Yes! Once the page is loaded, all compression happens locally without any network requests. You can even disconnect from the internet and continue compressing images."
                        />
                        <FAQItem
                            question="Which format should I use for the best compression?"
                            answer="WebP offers the best balance of quality and file size, followed by AVIF. JPEG is widely compatible and works great for photos. PNG is best for images with transparency or sharp edges (logos, screenshots)."
                        />
                        <FAQItem
                            question="Is it free to use for commercial projects?"
                            answer="Yes, MegaBox is completely free for both personal and commercial use. There are no subscriptions, hidden fees, or watermarks. We provide professional tools to the community for free."
                        />
                    </div>
                </div>
            </Section>

            {/* ── Related Tools ── */}
            <Section title="Related Tools" id="related">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {[
                        { title: "Image Converter", href: "/convert", desc: "Convert between formats" },
                        { title: "Image Resizer", href: "/edit", desc: "Resize and scale images" },
                        { title: "Bulk Processor", href: "/bulk", desc: "Process many at once" },
                        { title: "Watermark", href: "/watermark", desc: "Add text or image watermarks" },
                        { title: "Color Picker", href: "/color-picker", desc: "Extract colors from images" },
                        { title: "ICO Generator", href: "/ico-generator", desc: "Create favicon icons" },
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
                    Ready to Optimize Your Images?
                </h2>
                <p className="text-sm text-text-muted mt-3 max-w-lg mx-auto">
                    Start compressing your images right now — no sign-up, no uploads, no limits. Scroll up and drop your files to begin.
                </p>
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="mt-6 inline-flex items-center gap-2 px-8 py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 hover:-translate-y-0.5"
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="18 15 12 9 6 15" /></svg>
                    Start Compressing
                </button>
            </section>

        </div>
    );
}
