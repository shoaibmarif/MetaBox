"use client";
import React, { useState } from 'react';
import clsx from 'clsx';

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
  title?: string;
  subtitle?: string;
}

export function FAQAccordion({
  items,
  title = "Frequently Asked Questions",
  subtitle = "Everything you need to know about using this tool securely and efficiently in your browser."
}: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": items.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  return (
    <section className="mt-16 space-y-8 max-w-4xl mx-auto px-2 sm:px-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="text-center space-y-3">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-foreground">
          {title}
        </h2>
        {subtitle && (
          <p className="text-text-muted text-sm sm:text-base max-w-2xl mx-auto font-medium">
            {subtitle}
          </p>
        )}
      </div>

      <div className="space-y-4">
        {items.map((item, index) => {
          const isOpen = openIndex === index;
          const questionId = `faq-q-${index}`;
          const answerId = `faq-a-${index}`;

          return (
            <div
              key={index}
              className={clsx(
                "border border-card-border rounded-2xl overflow-hidden transition-all duration-300",
                isOpen
                  ? "bg-card shadow-lg border-primary/30"
                  : "bg-card/40 hover:bg-card/70"
              )}
            >
              <button
                type="button"
                id={questionId}
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => toggle(index)}
                className="w-full p-5 sm:p-6 flex items-center justify-between text-left gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary min-h-[44px]"
              >
                <span className={clsx(
                  "text-base sm:text-lg font-bold transition-colors pr-2",
                  isOpen ? "text-primary" : "text-foreground"
                )}>
                  {item.question}
                </span>
                <div
                  className={clsx(
                    "w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300",
                    isOpen
                      ? "bg-primary text-white rotate-180"
                      : "bg-background text-text-muted rotate-0"
                  )}
                  aria-hidden="true"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </button>

              <div
                id={answerId}
                role="region"
                aria-labelledby={questionId}
                className={clsx(
                  "overflow-hidden transition-all duration-300 ease-in-out",
                  isOpen ? "max-h-[800px] pb-6 px-5 sm:px-6 opacity-100" : "max-h-0 pb-0 px-5 sm:px-6 opacity-0"
                )}
              >
                <p className="text-text-muted text-sm sm:text-base leading-relaxed border-t border-card-border/50 pt-4">
                  {item.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
