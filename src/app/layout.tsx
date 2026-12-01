import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://nexora-technologies-three.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "NEXORA TECHNOLOGIES | Building Digital Experiences",
    template: "%s | NEXORA TECHNOLOGIES",
  },

  description:
    "NEXORA TECHNOLOGIES creates modern websites, digital experiences, brand identities and creative solutions that help businesses grow.",

  applicationName: "NEXORA TECHNOLOGIES",

  alternates: {
    canonical: "/",
  },

  keywords: [
    "NEXORA TECHNOLOGIES",
    "Website Development",
    "Web Design",
    "Full-Stack Development",
    "UI UX Design",
    "Graphic Design",
    "Brand Identity",
    "Digital Solutions",
    "Website Developer in Nigeria",
    "Business Websites",
    "Lagos Web Development",
  ],

  authors: [
    {
      name: "NEXORA TECHNOLOGIES",
    },
  ],

  creator: "NEXORA TECHNOLOGIES",
  publisher: "NEXORA TECHNOLOGIES",

  category: "Technology",

  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteUrl,
    siteName: "NEXORA TECHNOLOGIES",
    title: "NEXORA TECHNOLOGIES | Building Digital Experiences",
    description:
      "We create, design and deliver modern digital experiences that power businesses and bring ideas to life.",
    images: [
      {
        url: "/images/nexora-hero-clean.png",
        width: 1200,
        height: 630,
        alt: "NEXORA TECHNOLOGIES — Building Digital Experiences",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "NEXORA TECHNOLOGIES",
    description:
      "Building Digital Experiences. Powering the Future.",
    images: ["/images/nexora-hero-clean.png"],
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "NEXORA TECHNOLOGIES",
  url: siteUrl,
  logo: `${siteUrl}/images/nexora-logo.png`,
  description:
    "NEXORA TECHNOLOGIES creates modern websites, digital experiences, brand identities and creative digital solutions that help businesses grow.",
  slogan: "Building Digital Experiences. Powering the Future.",
  email: "nexora.build26@gmail.com",
  telephone: "+2348057587342",
  sameAs: [
    siteUrl,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

        {children}
      </body>
    </html>
  );
}