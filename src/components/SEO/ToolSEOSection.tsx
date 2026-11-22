import React from 'react';
import Link from 'next/link';
import { Breadcrumbs } from './Breadcrumbs';
import { FAQAccordion } from './FAQAccordion';
import { getToolSEO, SITE_URL } from '@/config/seo';
import { tools } from '@/config/tools';

interface ToolSEOSectionProps {
  toolId: string;
}

export function ToolSEOSection({ toolId }: ToolSEOSectionProps) {
  const tool = getToolSEO(toolId);
  if (!tool) return null;

  const toolMetadataFromConfig = tools.find((t) => t.id === toolId);
  const relatedToolsList = tool.relatedTools
    .map((relId) => tools.find((t) => t.id === relId))
    .filter(Boolean);

  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": `MegaBox ${tool.name}`,
    "applicationCategory": "MultimediaApplication",
    "operatingSystem": "All (Web Browser)",
    "description": tool.description,
    "url": `${SITE_URL}${tool.href}`,
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "featureList": tool.features.join(", ")
  };

  return (
    <div className="mt-16 space-y-16 max-w-5xl mx-auto px-4 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }}
      />

      {/* How to Use Section */}
      <section className="bg-card/50 border border-card-border rounded-3xl p-6 sm:p-10 space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground tracking-tight">
            How to Use {tool.name} Online
          </h2>
          <p className="text-text-muted text-sm sm:text-base">
            Follow these simple steps to process your files securely in seconds:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tool.howToUse.map((step, index) => (
            <div
              key={index}
              className="bg-card border border-card-border rounded-2xl p-5 flex flex-col justify-between gap-3 shadow-sm hover:border-primary/40 transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-primary/10 text-primary font-black text-sm flex items-center justify-center shrink-0">
                {index + 1}
              </div>
              <p className="text-sm font-medium text-text-muted leading-relaxed">
                {step}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Key Features Grid */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground tracking-tight">
            Key Features of MegaBox {tool.name}
          </h2>
          <p className="text-text-muted text-sm sm:text-base max-w-xl mx-auto">
            Engineered for maximum performance, privacy, and ease of use.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {tool.features.map((feature, index) => (
            <div
              key={index}
              className="bg-card/60 border border-card-border rounded-2xl p-5 flex items-start gap-4 hover:border-primary/30 transition-colors"
            >
              <div className="w-6 h-6 rounded-full bg-success/10 text-success flex items-center justify-center shrink-0 mt-0.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-foreground leading-snug">
                {feature}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* Supported Formats */}
      {tool.supportedFormats && tool.supportedFormats.length > 0 && (
        <section className="bg-card/30 border border-card-border rounded-3xl p-6 sm:p-8 space-y-4 text-center">
          <h2 className="text-xl sm:text-2xl font-black text-foreground tracking-tight">
            Supported File Formats
          </h2>
          <p className="text-text-muted text-sm max-w-md mx-auto">
            Seamlessly compatible with all major industry-standard formats:
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {tool.supportedFormats.map((fmt) => (
              <span
                key={fmt}
                className="px-3.5 py-1.5 rounded-xl bg-primary/10 text-primary font-bold text-xs sm:text-sm border border-primary/20"
              >
                {fmt}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* FAQs */}
      {tool.faqs && tool.faqs.length > 0 && (
        <FAQAccordion items={tool.faqs} />
      )}

      {/* Related Tools Internal Linking */}
      {relatedToolsList.length > 0 && (
        <section className="space-y-6 pt-6 border-t border-card-border">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-black text-foreground tracking-tight">
              Related Media Tools
            </h2>
            <p className="text-text-muted text-sm">
              Discover other high-performance client-side tools in the {tool.categoryName} suite:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedToolsList.map((relTool) => {
              if (!relTool) return null;
              return (
                <Link
                  key={relTool.id}
                  href={relTool.href}
                  className="group bg-card border border-card-border rounded-2xl p-5 hover:border-primary/50 transition-all hover:-translate-y-1 shadow-sm flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary p-2 flex items-center justify-center group-hover:scale-110 transition-transform">
                      {relTool.icon}
                    </div>
                    <h3 className="font-bold text-foreground text-sm group-hover:text-primary transition-colors">
                      {relTool.name}
                    </h3>
                    <p className="text-xs text-text-muted line-clamp-2 leading-relaxed">
                      {relTool.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-card-border/50 flex items-center gap-1 text-xs font-bold text-primary">
                    <span>Open Tool</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
