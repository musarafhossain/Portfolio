import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { getBuildContent } from "@/lib/server-content";
import { DEFAULT_OG_IMAGE, SITE_URL, absoluteUrl, splitKeywords, twitterHandle } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// SEO values come from /admin → Settings → SEO (read when the site is built).
// See docs/08-SEO-Performance-Plan.md.
export async function generateMetadata(): Promise<Metadata> {
  const { seo, profile } = await getBuildContent();
  const title = seo.title || profile.name;
  const description = seo.description || profile.tagline;
  const ogImage = absoluteUrl(seo.ogImage || DEFAULT_OG_IMAGE);
  const handle = twitterHandle(seo.twitter);
  const other: Record<string, string> = {};
  if (seo.bingVerification) other["msvalidate.01"] = seo.bingVerification;

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s · ${profile.name}` },
    description,
    applicationName: profile.name,
    keywords: splitKeywords(seo.keywords),
    authors: [{ name: profile.name, url: SITE_URL }],
    creator: profile.name,
    publisher: profile.name,
    category: "technology",
    alternates: { canonical: "/" },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    icons: {
      icon: [{ url: "/icon.png", type: "image/png", sizes: "512x512" }],
      apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
    },
    formatDetection: { email: false, address: false, telephone: false },
    openGraph: {
      type: "profile",
      url: "/",
      siteName: profile.name,
      locale: "en_US",
      title,
      description,
      firstName: profile.name.split(/\s+/)[0],
      lastName: profile.name.split(/\s+/).slice(1).join(" ") || undefined,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
      site: handle,
      creator: handle,
    },
    verification: {
      google: seo.googleVerification || undefined,
      other: Object.keys(other).length ? other : undefined,
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#07060b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
