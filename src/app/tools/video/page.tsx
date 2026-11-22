import React from 'react';
import { Metadata } from 'next';
import { ToolGrid } from '@/components/ToolGrid';
import { Breadcrumbs } from '@/components/SEO/Breadcrumbs';
import { constructCategoryMetadata, getCategorySEO, SITE_URL } from '@/config/seo';

export const metadata: Metadata = constructCategoryMetadata('video');

export default function VideoToolsPage() {
  const cat = getCategorySEO('video')!;

  const collectionPageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": cat.name,
    "description": cat.description,
    "url": `${SITE_URL}${cat.href}`,
    "about": {
      "@type": "Thing",
      "name": "Video Processing and Compression Tools"
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-8 md:py-16 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionPageSchema) }}
      />

      <Breadcrumbs items={[{ name: cat.name, href: cat.href }]} />

      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-primary uppercase">
          {cat.name}
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-text-muted leading-relaxed">
          {cat.overview}
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
        {[
          { label: 'Technology', val: 'FFmpeg WebAssembly' },
          { label: 'Watermark', val: 'None (100% Clean)' },
          { label: 'Supported Formats', val: 'MP4, WebM, MOV, GIF' },
          { label: 'Privacy', val: 'Zero Uploads' },
        ].map((stat, i) => (
          <div key={i} className="bg-card border border-card-border rounded-2xl p-4 text-center">
            <p className="text-xs text-text-muted font-bold uppercase tracking-wider">{stat.label}</p>
            <p className="text-sm sm:text-base font-black text-foreground mt-1">{stat.val}</p>
          </div>
        ))}
      </div>

      <ToolGrid category="video" />
    </div>
  );
}
