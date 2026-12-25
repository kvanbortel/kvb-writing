import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/Header";
import { SkipLink } from "@/components/SkipLink";
import { SITE_NAME, SITE_ORIGIN } from "@/lib/site";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "@/lib/metadata";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: ["writer", "author", "fantasy", "novels", "creative writing", "storytelling", "fiction"],
  creator: "Kayla Van Bortel",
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
};

/**
 * Root Layout Component
 * 
 * Application-wide layout wrapper featuring:
 * - HTML document structure
 * - Font loading (Geist Sans and Mono)
 * - Site-wide metadata defaults (per-page tags come from pageMetadata)
 * - Google Analytics integration
 * - Skip link for accessibility
 * - Header and footer components
 * - Dark mode compatibility
 * 
 * @component
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="apple-mobile-web-app-title" content="Kayla Writes" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-6N6DG6XJWC"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-6N6DG6XJWC');
          `}
        </Script>
        <SkipLink />
        <Header />
        <div id="main-content" tabIndex={-1} className="outline-none">
          {children}
        </div>
        <footer className="py-8 text-center text-sm text-gray-500" role="contentinfo">
          <p>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
