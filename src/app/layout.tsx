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

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${BRAND_INFO.company} — ${BRAND_INFO.tagline}`,
    template: `%s | ${BRAND_INFO.company}`,
  },
  description:
    "MGG Web Studio is a creative digital agency founded by P. Charan Tej Goud, crafting professional websites, 3D web experiences, e-commerce platforms, custom applications, mobile apps, SEO, GEO, and brand design.",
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
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: BRAND_INFO.company,
    title: `${BRAND_INFO.company} — ${BRAND_INFO.tagline}`,
    description:
      "From professional websites and immersive 3D experiences to applications, creative design and digital growth solutions, we turn your ideas into powerful digital experiences.",
    images: [
      {
        url: "/images/mgg-logo.png",
        width: 300,
        height: 300,
        alt: "MGG Web Studio Official Logo",
      },
      {
        url: "/images/hero-studio.jpg",
        width: 1280,
        height: 720,
        alt: "MGG Web Studio — Creative Digital Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND_INFO.company} — ${BRAND_INFO.tagline}`,
    description:
      "Professional websites, 3D web experiences, applications, creative design, SEO and GEO optimization by MGG Web Studio.",
    images: ["/images/mgg-logo.png"],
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
        url: `${siteUrl}/`,
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
      },
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: BRAND_INFO.company,
        slogan: BRAND_INFO.tagline,
        url: `${siteUrl}/`,
        logo: `${siteUrl}/images/mgg-logo.png`,
        email: BRAND_INFO.email,
        telephone: BRAND_INFO.phoneDisplay,
        sameAs: [
          "https://instagram.com/mggwebstudio",
          "https://instagram.com/mggcharan",
        ],
        founder: {
          "@type": "Person",
          name: BRAND_INFO.founder,
          jobTitle: "Founder",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: BRAND_INFO.phoneDisplay,
          email: BRAND_INFO.email,
          contactType: "customer service",
          availableLanguage: ["English"],
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#service`,
        name: BRAND_INFO.company,
        url: `${siteUrl}/`,
        image: `${siteUrl}/images/mgg-logo.png`,
        description:
          "Creative digital agency offering website development, 3D websites, e-commerce, web and mobile applications, game development, SEO, GEO, video editing, logo design, and graphic design.",
        provider: {
          "@id": `${siteUrl}/#organization`,
        },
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
