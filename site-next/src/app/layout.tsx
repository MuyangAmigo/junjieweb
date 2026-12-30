import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import { siteOrigin, siteUrl, withBasePath } from "@/lib/base-path";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-sans",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  // Required so the image paths below resolve to absolute URLs — crawlers
  // reject relative ones. Note that Next does *not* apply `basePath` to
  // metadata URLs, so those paths are prefixed explicitly via `withBasePath`.
  metadataBase: new URL(siteOrigin),
  title: {
    default: "Junjie Li, Senior Product Manager at Microsoft",
    template: "%s | Junjie Li",
  },
  description:
    "Senior Product Manager at Microsoft CoreAI. Building AI developer tools used by over 1M developers.",
  authors: [{ name: "Junjie Li" }],
  keywords: ["product manager", "Microsoft", "AI Toolkit", "developer tools", "VS Code", "CoreAI"],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Junjie Li",
    title: "Junjie Li, Senior Product Manager at Microsoft",
    description: "Building AI developer tools used by over 1M developers.",
    images: [
      {
        url: withBasePath("/images/ai-toolkit-hero-new.png"),
        width: 1920,
        height: 1280,
        alt: "AI Toolkit for VS Code",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Junjie Li, Senior Product Manager at Microsoft",
    description: "Building AI developer tools used by over 1M developers.",
    images: [withBasePath("/images/ai-toolkit-hero-new.png")],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plexSans.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem('theme');if(t==='light')document.documentElement.classList.add('light')})();`,
          }}
        />
      </head>
      <body className="font-sans antialiased flex flex-col min-h-screen">
        {children}
      </body>
    </html>
  );
}
