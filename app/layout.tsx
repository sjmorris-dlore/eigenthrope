import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import TopNav from "@/app/components/TopNav";
import DevBanner from "@/app/components/DevBanner";
import { EpisodeProvider } from "@/app/components/EpisodeContext";
import { Analytics } from "@vercel/analytics/next";
import { HOME_DESCRIPTION, HOME_TITLE, SHARE_TITLE, SITE_NAME, SITE_URL } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website", url: "/", siteName: SITE_NAME, locale: "en_US",
    title: SHARE_TITLE, description: HOME_DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: SHARE_TITLE, description: HOME_DESCRIPTION },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" type="image/png" href="/favicon-96x96.png?v=20260628" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=20260628" />
        <link rel="shortcut icon" href="/favicon.ico?v=20260628" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=20260628" />
        <link rel="manifest" href="/site.webmanifest?v=20260628" />
        {/* Runs before React hydrates — prevents flash of wrong theme */}
        <script dangerouslySetInnerHTML={{ __html: `
          (function() {
            try {
              var stored = localStorage.getItem('eigenthrope-theme');
              var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
              if (stored === 'dark' || (!stored && prefersDark)) {
                document.documentElement.classList.add('dark');
              }
            } catch(e) {}
          })();
        `}} />
      </head>
      <body className="flex min-h-full flex-col overflow-x-clip pt-20">
        <EpisodeProvider>
          <DevBanner />
          <TopNav />
          {children}
        </EpisodeProvider>
        <Analytics />
      </body>
    </html>
  );
}
