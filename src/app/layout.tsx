import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { MainLayout } from "@/components/Layout/MainLayout";

const poppins = Poppins({
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  subsets: ["latin"],
  variable: "--font-poppins",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "MegaBox - All-in-One Online Media & Dev Toolbox | 100% Client-Side",
  description: "Free, secure, and blazing fast online tools for Image, Audio, Video, and Developer tasks. 30+ specialized tools including converters, compressors, and reverse processing. All data stays local.",
  keywords: ["image converter", "video compressor", "audio reverse", "ICO generator", "JSON formatter", "online tools", "privacy-first", "nextjs", "ffmpeg wasm"],
  authors: [{ name: "MegaBox Team" }],
  openGraph: {
    title: "MegaBox - Professional Media Suite in your Browser",
    description: "High-performance media processing without server uploads. Secure and free.",
    type: "website",
    url: "https://megabox.tools",
  },
  twitter: {
    card: "summary_large_image",
    title: "MegaBox - 30+ Web Utilities",
    description: "Privacy-first media engineering for everyone.",
  },
};

import { ThemeProvider } from "@/context/ThemeContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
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
