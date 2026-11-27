import "./globals.css";
import { siteData } from "../lib/siteData";
import Chatbot from "../components/Chatbot";

export const metadata = {
  title: siteData.meta.title,
  description: siteData.meta.description,
  keywords: siteData.meta.keywords,
  authors: [{ name: siteData.meta.author }],
  creator: siteData.meta.author,
  publisher: siteData.meta.author,
  metadataBase: new URL("https://infotaksolutions.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteData.meta.title,
    description: "Professional technology solutions and digital transformation services",
    url: "https://infotaksolutions.com",
    siteName: "InfoTak Solutions",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/infotak-silutions-chennai-logo.png",
        width: 1200,
        height: 630,
        alt: "InfoTak Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteData.meta.title,
    description: "Professional technology solutions and digital transformation services",
    creator: "@infotaksolutions",
  },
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
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "InfoTak Solutions",
    url: "https://infotaksolutions.com",
    logo: "https://infotaksolutions.com/infotak-silutions-chennai-logo.png",
    founder: {
      "@type": "Person",
      name: "Harshini S",
      jobTitle: "Founder & Chief Executive Officer",
      image: "https://infotaksolutions.com/harshini-s-founder-infotak-soutions.jpg",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-9884861447",
      contactType: "customer service",
      email: "infotaksolutions@gmail.com",
    },
    sameAs: [
      "https://www.linkedin.com/company/infotak-solutions-prvt-lmtd/",
    ],
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-white text-corp-900 antialiased selection:bg-brand-navy selection:text-white">
        {children}
        <Chatbot />
      </body>
    </html>
  );
}
