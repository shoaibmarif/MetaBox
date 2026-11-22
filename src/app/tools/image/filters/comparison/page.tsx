import React from 'react';
import { Metadata } from 'next';
import { ComparisonSliderTool } from './ComparisonSliderTool';
import { Breadcrumbs } from '@/components/SEO/Breadcrumbs';
import { ToolSEOSection } from '@/components/SEO/ToolSEOSection';
import { SITE_URL } from '@/config/seo';

export const metadata: Metadata = {
  title: 'Free Image Comparison Slider Online - Before & After | MegaBox',
  description: 'Compare two images side-by-side with an interactive comparison slider online. Visualize photo edits, retouching, and compression differences for free.',
  keywords: ['image comparison slider', 'before after photo comparison', 'compare images online', 'diff photo viewer', 'image comparison tool'],
  alternates: {
    canonical: `${SITE_URL}/tools/image/filters/comparison`,
  },
  openGraph: {
    title: 'Free Image Comparison Slider Online | MegaBox',
    description: 'Compare two images side-by-side with an interactive comparison slider online.',
    url: `${SITE_URL}/tools/image/filters/comparison`,
    siteName: 'MegaBox',
    type: 'website',
  },
};

export default function ComparisonSliderPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-8 md:py-12 space-y-8">
      <Breadcrumbs
        items={[
          { name: 'Image Tools', href: '/tools/image' },
          { name: 'Image Filters', href: '/tools/image/filters' },
          { name: 'Comparison Slider', href: '/tools/image/filters/comparison' }
        ]}
      />

      <div className="text-center space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-primary">
          Before / After Comparison Slider
        </h1>
        <p className="text-text-muted text-sm sm:text-base max-w-2xl mx-auto font-medium">
          Visualize the impact of your edits. Upload two images and compare them side-by-side with an interactive slider.
        </p>
      </div>

      <ComparisonSliderTool />

      <ToolSEOSection toolId="image-filters" />
    </div>
  );
}
