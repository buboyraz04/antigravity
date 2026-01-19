import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LoadingScreen } from "@/components/LoadingScreen";
import "./globals.css";

const baseUrl = "https://www.labumi.com.ph";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1a1a2e",
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "LABUMI Philippines | Official Korean Skin Care & Beauty Products",
    template: "%s | LABUMI Philippines",
  },
  description: "LABUMI Philippines (LABUMI PH) - Official Korean Skincare Distributor. Achieve korean glass skin with premium skin care products, korean beauty tips, and authentic K-beauty makeup. Perfect glass skin routine for Pinoy skin. Pure Radiance, Gently Unveiled.",
  keywords: [
    "LABUMI", "labumi ph", "labumi philippines",
    "Korean skincare", "korean skin care", "skin care",
    "korean glow", "korean beauty tips", "korean tips",
    "korean make up", "korean makeup", "korean products",
    "glass skin", "korean glass skin", "glass skin product", "glass skin routine",
    "how to achieve glass skin", "skincare for oily skin philippines",
    "skincare for pinoy skin", "anti acne products",
    "K-beauty", "K-beauty Philippines",
    "BLEA", "Sea Buckthorn", "brightening", "anti-aging"
  ],
  authors: [{ name: "LABUMI Philippines" }],
  creator: "LABUMI Philippines",
  publisher: "LABUMI Philippines",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "LABUMI Philippines | Official Korean Skincare",
    description: "Pure Radiance, Gently Unveiled. Premium Korean skincare now in the Philippines. Shop authentic BLEA products.",
    url: baseUrl,
    siteName: "LABUMI Philippines",
    locale: "en_PH",
    type: "website",
    images: [
      {
        url: "/images/labumi-hero-packaging.png",
        width: 1200,
        height: 630,
        alt: "LABUMI Philippines - Premium Korean Skincare",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LABUMI Philippines | Official Korean Skincare",
    description: "Pure Radiance, Gently Unveiled. Premium Korean skincare now in the Philippines.",
    images: ["/images/labumi-hero-packaging.png"],
  },
  alternates: {
    canonical: baseUrl,
  },
  category: "Beauty & Skincare",
};

// Organization JSON-LD Schema
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "LABUMI Philippines",
  alternateName: ["L'ABUMI PH", "LABUMI PH", "labumi ph", "labumi philippines"],
  url: baseUrl,
  logo: `${baseUrl}/images/labumi-logo.png`,
  description: "Official Philippine distributor of L'ABUMI Korean skincare products featuring BLEA collection with Sea Buckthorn ingredients.",
  foundingDate: "2024",
  address: {
    "@type": "PostalAddress",
    addressCountry: "PH",
  },
  sameAs: [
    "https://shopee.ph/labumi_ph",
    "https://www.lazada.com.ph/shop/labumi",
    "https://www.tiktok.com/@labumi.ph",
  ],
  brand: {
    "@type": "Brand",
    name: "BLEA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Google Search Console Verification */}
        <meta name="google-site-verification" content="4xREJcdQonncoY9NYKZ1Scs59-0RP547DG6EAKr5zUo" />
        {/* Organization JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-J3MN8Z8WC2"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-J3MN8Z8WC2');
          `}
        </Script>
      </head>
      <body suppressHydrationWarning>
        <LoadingScreen />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
