"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AOS from 'aos';
import 'aos/dist/aos.css';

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

function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

    const left = faqs.slice(0, 4);
    const right = faqs.slice(4);

    return (
        <section className="mx-auto pb-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-center text-primary uppercase mb-10">FAQ</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-4">
                    {left.map((faq, i) => (
                        <div key={i} className="border border-card-border rounded-2xl bg-card/20 overflow-hidden">
                            <button
                                onClick={() => toggle(i)}
                                className="w-full flex items-center justify-between p-6 text-left"
                            >
                                <h3 className="font-bold text-foreground text-lg pr-4">{faq.q}</h3>
                                <svg
                                    className={`w-5 h-5 shrink-0 text-text-muted transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`}
                                    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                                >
                                    <polyline points="6 9 12 15 18 9" />
                                </svg>
                            </button>
                            <div className={`overflow-hidden transition-all duration-300 ${openIndex === i ? 'max-h-[2000px] pb-6' : 'max-h-0'}`}>
                                <p className="text-text-muted font-medium px-6">{faq.a}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="space-y-4">
                    {right.map((faq, i) => {
                        const idx = i + 4;
                        return (
                            <div key={idx} className="border border-card-border rounded-2xl bg-card/20 overflow-hidden">
                                <button
                                    onClick={() => toggle(idx)}
                                    className="w-full flex items-center justify-between p-6 text-left"
                                >
                                    <h3 className="font-bold text-foreground text-lg pr-4">{faq.q}</h3>
                                    <svg
                                        className={`w-5 h-5 shrink-0 text-text-muted transition-transform duration-300 ${openIndex === idx ? 'rotate-180' : ''}`}
                                        viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                                    >
                                        <polyline points="6 9 12 15 18 9" />
                                    </svg>
                                </button>
                                <div className={`overflow-hidden transition-all duration-300 ${openIndex === idx ? 'max-h-[2000px] pb-6' : 'max-h-0'}`}>
                                    <p className="text-text-muted font-medium px-6">{faq.a}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default function Home() {
    useEffect(() => {
        AOS.init({ duration: 700, once: true, easing: 'ease-out-cubic' });
    }, []);

    return (
        <div className="overflow-x-hidden">
            {/* SEO Structured Data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "WebApplication",
                        "name": "MegaBox",
                        "description": "Premium 30+ all-in-one media and developer tools. Fast, secure, and processing happens locally in your browser.",
                        "applicationCategory": "MultimediaApplication",
                        "operatingSystem": "Web",
                        "offers": {
                            "@type": "Offer",
                            "price": "0",
                            "priceCurrency": "USD"
                        }
                    })
                }}
            />

            {/* Hero Section */}
            <section className="relative text-center py-24 flex flex-col items-center justify-center overflow-hidden" style={{ minHeight: 'calc(100dvh - 4rem)' }}>
                {/* Dynamic Background */}
                <div className="absolute inset-0 -z-10">
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                    <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary/20 opacity-20 blur-[100px]"></div>
                    <div className="absolute right-0 top-0 -z-10 h-[500px] w-[500px] bg-purple-500/10 opacity-30 blur-[120px] rounded-full animate-pulse delay-700"></div>
                    <div className="absolute bottom-0 left-0 -z-10 h-[400px] w-[400px] bg-blue-500/10 opacity-30 blur-[120px] rounded-full animate-pulse delay-1000"></div>
                </div>


                <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12">

                    <h1 className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight text-foreground text-balance drop-shadow-sm">
                        <span className="block" data-aos="fade-up">Master your</span>
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-emerald-400 to-blue-500 animate-gradient-x drop-shadow-2xl pb-2" data-aos="fade-up" data-aos-delay="200">Digital Visuals</span>
                    </h1>

                    <p className="mt-8 text-lg md:text-xl text-text-muted max-w-3xl mx-auto opacity-90" data-aos="fade-up" data-aos-delay="400">
                        Fast, secure, and entirely client-side. The ultimate browser-based engineering suite for developers and creators.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center items-center gap-6 pt-12">
                        <div data-aos="fade-up" data-aos-delay="600">
                            <Link href="/tools/image/compress" className="group relative bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-full font-bold transition-all hover:scale-105 shadow-[0_0_40px_-10px_rgba(var(--primary-rgb),0.5)] text-sm uppercase tracking-widest overflow-hidden block">

                                <span className="relative z-10 flex items-center gap-3">
                                    Start Creating
                                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                                </span>
                                <div className="absolute inset-0 rounded-full ring-2 ring-white/20 group-hover:ring-white/40 transition-all duration-500" />
                                <div className="absolute -inset-full top-0 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
                            </Link>
                        </div>
                        <div data-aos="fade-up" data-aos-delay="800">
                            <Link href="#tools" className="group flex items-center gap-2 text-foreground font-medium transition-all px-6 py-3 rounded-full bg-card border border-card-border hover:border-primary/50 hover:shadow-lg hover:-translate-y-0.5 text-sm">
                                <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                                Explore Tools
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Floating Elements (Optional - can add more specific tool icons floaters) */}
                <div className="absolute top-1/4 left-10 md:left-20 animate-float delay-100 hidden lg:block opacity-60">
                    <div className="bg-card/30 backdrop-blur-md p-4 rounded-2xl border border-white/10 shadow-xl rotate-12">
                        <span className="text-4xl">⚡</span>
                    </div>
                </div>
                <div className="absolute bottom-1/4 right-10 md:right-20 animate-float-reverse delay-500 hidden lg:block opacity-60">
                    <div className="bg-card/30 backdrop-blur-md p-4 rounded-2xl border border-white/10 shadow-xl -rotate-12">
                        <span className="text-4xl">🔒</span>
                    </div>
                </div>

            </section>

            {/* Popular Tools Section */}
            <section id="tools" className="py-24" data-aos="fade-up">
                <div className="max-w-[1400px] mx-auto px-6 md:px-12 space-y-8">
                    <div className="text-center space-y-4">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-primary uppercase">Most Popular.</h2>
                        <p className="text-text-muted text-lg">The tools everyone is using right now.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-2 md:px-0">
                        {[
                            { name: "Image Compressor", href: "/tools/image/compress", icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>, desc: "Reduce file size without losing quality. Supports JPEG, PNG, WebP, and more." },
                            { name: "Image Converter", href: "/tools/image/convert", icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="16 3 21 3 21 8" /><line x1="4" y1="20" x2="21" y2="3" /><polyline points="21 16 21 21 16 21" /><line x1="15" y1="15" x2="21" y2="21" /><line x1="4" y1="4" x2="9" y2="9" /></svg>, desc: "Convert between formats instantly. PNG, JPG, WebP, AVIF, TIFF, and BMP." },
                            { name: "Image Editor", href: "/tools/image/edit", icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>, desc: "Resize, crop, rotate, flip, and apply filters to your images in one place." },
                            { name: "Watermark Tool", href: "/tools/image/watermark", icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>, desc: "Protect your work with custom text or image watermarks instantly." },
                            { name: "Base64 Encoder", href: "/tools/image/base64", icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>, desc: "Convert images to Base64 strings for direct embedding in HTML/CSS." },
                            { name: "EXIF Viewer", href: "/tools/image/exif", icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>, desc: "View and remove hidden metadata from your photos." },
                        ].map((tool, i) => (
                            <Link
                                key={i}
                                href={tool.href}
                                className="group relative bg-card border border-card-border p-8 rounded-3xl hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 shadow-lg overflow-hidden flex flex-col justify-between h-full"
                                data-aos="fade-up"
                                data-aos-delay={i * 100}
                            >

                                <div className="relative z-10">
                                    <div className="mb-6 w-12 h-12 text-primary bg-primary/10 p-2.5 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                                        {tool.icon}
                                    </div>
                                    <h3 className="text-xl font-black text-foreground mb-3">{tool.name}</h3>
                                    <p className="text-text-muted font-medium">{tool.desc}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Use Cases */}
            <section className="py-24 max-w-[1400px] mx-auto px-6 md:px-12" data-aos="fade-up">
                <div className="bg-gradient-to-br from-card to-background border border-card-border rounded-[3rem] p-10 md:p-16 overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32" />

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                        <div className="space-y-8">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-primary">Built for every workflow.</h2>
                            <div className="space-y-6">
                                {[
                                    { role: "Photographers", use: "Batch resize and watermark thousands of photos in seconds before delivery." },
                                    { role: "Web Developers", use: "Generate perfectly optimized assets and favicons for your next project." },
                                    { role: "Social Media", use: "Crop and compress images to meet exact platform specifications." },
                                ].map((uc, i) => (
                                    <div key={i} className="flex" data-aos="fade-up" data-aos-delay={i * 100}>
                                        <div className="w-1 h-full min-h-[3rem] bg-primary/20 rounded-full" />
                                        <div>
                                            <h4 className="font-black text-foreground text-lg">{uc.role}</h4>
                                            <p className="text-text-muted">{uc.use}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { value: "Unlimited", label: "Files Processed", color: "text-primary", bg: "bg-primary/10" },
                                { value: "100%", label: "Privacy Preserved", color: "text-emerald-500", bg: "bg-emerald-500/10" },
                                { value: "Local", label: "Client-Side Engine", color: "text-blue-500", bg: "bg-blue-500/10" },
                                { value: "20+", label: "Formats Supported", color: "text-violet-500", bg: "bg-violet-500/10" },
                            ].map((stat, i) => (
                                <div key={i} className={`${stat.bg} shadow-lg border border-border/50 rounded-2xl p-6 text-center hover:scale-105 transition-transform duration-300`}>
                                    <p className={`text-3xl font-black ${stat.color} mb-1`}>{stat.value}</p>
                                    <p className="text-xs text-text-muted font-medium">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-24" data-aos="fade-up">
                <div className="max-w-[1400px] mx-auto px-6 md:px-12">
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-primary uppercase">Why MegaBox?</h2>
                        <p className="text-text-muted text-lg max-w-2xl mx-auto">We&apos;re different. No servers, no uploads, no waiting. Just pure performance.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-2 md:px-0">
                        {[
                            { title: "100% Privacy", desc: "Files never leave your device. All processing happens locally in your browser.", icon: "🔒" },
                            { title: "Blazing Fast", desc: "Powered by WebAssembly for native-level performance without the lag.", icon: "⚡" },
                            { title: "Free Forever", desc: "Professional grade tools available to everyone, completely free of charge.", icon: "💎" },
                            { title: "Unlimited Files", desc: "Process entire folders with thousands of images. No artificial limits.", icon: "🚀" },
                            { title: "No Uploads", desc: "Save bandwidth and time. Your data stays on your machine.", icon: "💾" },
                            { title: "Open Source", desc: "Transparent code you can trust. Built for the community, by the community.", icon: "❤️" },
                        ].map((item, i) => (
                            <div key={i} className="bg-card border border-card-border p-8 rounded-3xl hover:border-primary/30 transition-all hover:-translate-y-1 shadow-lg" data-aos="fade-up" data-aos-delay={i * 100}>
                                <div className="text-4xl mb-6">{item.icon}</div>
                                <h3 className="text-xl font-black text-foreground mb-3">{item.title}</h3>
                                <p className="text-text-muted font-medium">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Feature Showcase / Tech Stack */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center px-6 md:px-12 py-24 max-w-[1400px] mx-auto" data-aos="fade-up">
                <div className="space-y-12">
                    <div className="space-y-6">
                        <h2 className="text-xs font-black text-primary uppercase tracking-[0.4em]">Technology Stack</h2>
                        <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-primary">Hardcore Privacy. <br /> Zero Compromise.</h3>
                        <p className="text-lg text-text-muted font-medium">
                            MegaBox isn&apos;t just another SaaS. It&apos;s a localized engineering suite that runs directly in your hardware via WebAssembly. No data ever leaves your computer.
                        </p>
                    </div>

                    <div className="space-y-8">
                        {[
                            { title: "Browser-Native Engine", desc: "Native-speed image processing using advanced Web APIs." },
                            { title: "Hardware Acceleration", desc: "SIMD and GPU-boosted image operations for near-instant results." },
                            { title: "Offline Capabilities", desc: "Once loaded, MegaBox works without an internet connection. Truly independent." }
                        ].map((feature, i) => (
                            <div key={feature.title} className="flex gap-6 items-start" data-aos="fade-up" data-aos-delay={i * 100}>
                                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 shrink-0" />
                                <div className="space-y-1">
                                    <h4 className="text-sm font-black text-foreground uppercase tracking-wider">{feature.title}</h4>
                                    <p className="text-sm text-text-muted">{feature.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="relative group">
                    <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-[4rem] blur-2xl group-hover:opacity-100 opacity-60 transition-opacity" />
                    <div className="relative bg-card border border-card-border p-8 rounded-[4rem] shadow-2xl overflow-hidden aspect-[4/3] flex items-center justify-center">
                        <div className="text-center space-y-4">
                            <div className="flex justify-center -space-x-4 mb-8">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="w-16 h-16 rounded-full border-4 border-card bg-primary animate-bounce" style={{ animationDelay: `${i * 100}ms` }} />
                                ))}
                            </div>
                            <p className="text-2xl font-black text-foreground">10+ Global Tools</p>
                            <p className="text-xs text-primary font-black uppercase tracking-widest italic">100% User Owned Data</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-24" data-aos="fade-up">
                <div className="max-w-[1400px] mx-auto px-6 md:px-12">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-center text-primary uppercase mb-16">Loved by Creators</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { name: "Alex Chen", role: "Creative Director", text: "The speed is just unreal. I processed an entire campaign's worth of assets in seconds." },
                            { name: "Sarah Miller", role: "Frontend Dev", text: "Finally, a tool that respects privacy. I can compress confidential client assets without worry." },
                            { name: "Jordan K.", role: "Photographer", text: "Calculates EXIF data and strips metadata perfectly. Essential for my workflow." },
                            { name: "Emily R.", role: "UI Designer", text: "MegaBox saved my deadline. Batch resizing 500+ icons took literally 3 seconds." },
                            { name: "David L.", role: "Full Stack Dev", text: "The Base64 encoder is a lifesaver. No more sketchy online tools, this is the real deal." },
                            { name: "Michael T.", role: "Content Creator", text: "I use the Watermark tool daily. Fast, simple, and no quality loss. Highly recommend." },
                        ].map((t, i) => (
                            <div key={i} className="bg-card border border-card-border p-8 rounded-3xl hover:border-primary/30 transition-all shadow-lg" data-aos="fade-up" data-aos-delay={i * 100}>
                                <div className="flex gap-1 text-yellow-400 text-2xl mb-4">★★★★★</div>
                                <p className="text-text-muted font-medium mb-6">&quot;{t.text}&quot;</p>
                                <div>
                                    <p className="font-bold text-foreground">{t.name}</p>
                                    <p className="text-xs text-text-muted uppercase tracking-wider">{t.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <div className="py-24 max-w-[1400px] mx-auto px-6 md:px-12">
                <FAQSection />
            </div>


        </div>
    );
}
