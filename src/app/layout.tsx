import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { MainLayout } from "@/components/Layout/MainLayout";

const poppins = Poppins({
  weight: ['400', '500', '600', '700', '900'],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: 'swap',
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://megabox.tools'),
  title: {
    default: "MegaBox - All-in-One Online Media & Dev Toolbox | 100% Client-Side",
    template: "%s | MegaBox"
  },
  description: "Free, secure, and blazing fast online tools for Image, Audio, Video, and PDF tasks. 40+ specialized tools including converters, compressors, and editors. All processing happens 100% locally in your browser with zero server uploads.",
  keywords: [
    "image compressor", "image converter", "pdf compressor", "pdf merge", 
    "video compressor", "video converter", "audio trimmer", "audio compressor", 
    "online tools", "privacy-first", "client-side tools", "free media utilities"
  ],
  authors: [{ name: "MegaBox Team", url: "https://megabox.tools" }],
  creator: "MegaBox",
  publisher: "MegaBox",
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: "MegaBox - All-in-One Online Media & Dev Toolbox | 100% Client-Side",
    description: "Free, secure, and blazing fast online media engineering suite. 40+ tools running entirely in your browser with WebAssembly.",
    type: "website",
    url: "https://megabox.tools",
    siteName: "MegaBox",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "MegaBox - All-in-One Online Media & Dev Toolbox",
    description: "Privacy-first media engineering for everyone. 100% client-side, zero file uploads.",
  },
  icons: {
    icon: '/favicon.ico',
  },
};

import { ThemeProvider } from "@/context/ThemeContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLdWebsite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "MegaBox",
    "url": "https://megabox.tools",
    "description": "Free, secure, and blazing fast online media engineering suite. 40+ tools running entirely in your browser with WebAssembly.",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://megabox.tools/#tools",
      "query-input": "required name=search_term_string"
    }
  };

  const jsonLdOrganization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "MegaBox",
    "url": "https://megabox.tools",
    "logo": "https://megabox.tools/favicon.ico",
    "sameAs": []
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebsite) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrganization) }}
        />
      </head>
      <body className={`${poppins.variable} ${inter.variable} antialiased font-sans transition-colors duration-300`}>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var localTheme = localStorage.getItem('megabox-theme');
                  var theme = localTheme || 'light';
                  document.documentElement.setAttribute('data-theme', theme);
                } catch (e) {}
              })();
            `,
          }}
        />
        <ThemeProvider>
          <MainLayout>
            {children}
          </MainLayout>
        </ThemeProvider>
      </body>
    </html>
  );
}
