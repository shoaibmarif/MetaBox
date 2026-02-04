"use client";
import React, { useState } from 'react';
import clsx from 'clsx';

interface FAQItem {
  question: string;
  answer: string;
}

interface ToolFAQProps {
  items: FAQItem[];
}

export function ToolFAQ({ items }: ToolFAQProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="mt-20 space-y-8 max-w-4xl mx-auto px-4 pb-20">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-black tracking-tight text-foreground">Frequently Asked Questions</h2>
        <p className="text-text-muted font-bold">Everything you need to know about using this tool securely and efficiently.</p>
      </div>

      <div className="space-y-4">
        {items.map((item, index) => (
          <div 
            key={index}
            className={clsx(
              "group border border-card-border rounded-3xl overflow-hidden transition-all duration-300",
              activeIndex === index ? "bg-card shadow-2xl shadow-primary/5 border-primary/20" : "bg-card/40 hover:bg-card/60"
            )}
          >
            <button
              onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              className="w-full p-6 sm:p-8 flex items-center justify-between text-left"
            >
              <span className={clsx(
                "text-lg font-black tracking-tight transition-colors",
                activeIndex === index ? "text-primary" : "text-foreground/80 group-hover:text-foreground"
              )}>
                {item.question}
              </span>
              <div className={clsx(
                "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300",
                activeIndex === index ? "bg-primary text-white rotate-180" : "bg-background text-text-muted rotate-0"
              )}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M6 9l6 6 6-6"/></svg>
              </div>
            </button>
            <div 
              className={clsx(
                "px-8 overflow-hidden transition-all duration-500 ease-in-out",
                activeIndex === index ? "max-h-[500px] pb-8 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <div className="text-text-muted font-medium leading-relaxed prose prose-invert opacity-80">
                {item.answer}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* SEO Schema for FAQ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": items.map(item => ({
              "@type": "Question",
              "name": item.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": item.answer
              }
            }))
          })
        }}
      />
    </section>
  );
}
