import type { Metadata, Viewport } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import { BRAND_INFO, SERVICES } from "@/data/studio";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://mggwebstudio.pages.dev";

const seoDescription =
  "MGG Web Studio — Custom websites, 3D web, apps & SEO by P. Charan Tej Goud. Call/WhatsApp: +91 7981614690 | Email: mggwebstudio@gmail.com";

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: BRAND_INFO.company,
  title: {
    default: `${BRAND_INFO.company} — Where Ideas Become Digital Experiences`,
    template: `%s | ${BRAND_INFO.company}`,
  },
  description: seoDescription,
  keywords: [
    "MGG Web Studio",
    "P. Charan Tej Goud",
    "Web Development Studio",
    "Creative Digital Agency",
    "3D Website Development",
    "E-commerce Development",
    "Web Applications",
    "Mobile Applications",
    "Game Development",
    "SEO Optimization",
    "GEO Optimization",
    "Logo Design",
    "Graphic Design",
    "Video Editing",
  ],
  authors: [{ name: BRAND_INFO.founder }],
  creator: BRAND_INFO.company,
  publisher: BRAND_INFO.company,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.png", type: "image/png", sizes: "96x96" },
      { url: "/icon.png", type: "image/png", sizes: "144x144" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://mggwebstudio.pages.dev",
    siteName: BRAND_INFO.company,
    title: `${BRAND_INFO.company} — Where Ideas Become Digital Experiences`,
    description: seoDescription,
    images: [
      {
        url: "https://mggwebstudio.pages.dev/images/og-banner.jpg",
        secureUrl: "https://mggwebstudio.pages.dev/images/og-banner.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "MGG Web Studio — Where Ideas Become Digital Experiences",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND_INFO.company} — Where Ideas Become Digital Experiences`,
    description: seoDescription,
    images: ["https://mggwebstudio.pages.dev/images/og-banner.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: BRAND_INFO.company,
        alternateName: ["MGG", "MGG Web Studio Agency"],
        url: `${siteUrl}/`,
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
      },
      {
        "@type": ["ProfessionalService", "Organization"],
        "@id": `${siteUrl}/#organization`,
        name: BRAND_INFO.company,
        slogan: BRAND_INFO.tagline,
        url: `${siteUrl}/`,
        logo: `${siteUrl}/images/mgg-logo.png`,
        image: `${siteUrl}/images/og-banner.jpg`,
        telephone: "+91-7981614690",
        email: BRAND_INFO.email,
        areaServed: "Hyderabad, Telangana, India",
        sameAs: [
          "https://www.instagram.com/mggwebstudio",
          "https://www.instagram.com/mggcharan",
          // TODO: Add Google Maps URL to sameAs once GBP is live
        ],
        founder: {
          "@type": "Person",
          name: BRAND_INFO.founder,
          jobTitle: "Founder",
          image: `${siteUrl}/images/p-charan-tej-goud-mgg-web-studio-founder.jpg`,
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+91-7981614690",
            contactType: "customer service",
            email: BRAND_INFO.email,
            availableLanguage: ["English", "Telugu", "Hindi"],
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "MGG Web Studio Digital Services",
          itemListElement: SERVICES.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.description,
            },
          })),
        },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-screen bg-[#080808] text-[#F7F7F8] antialiased">
        {children}
      </body>
    </html>
  );
}
