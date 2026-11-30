
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NEXORA TECHNOLOGIES | Building Digital Experiences",
    template: "%s | NEXORA TECHNOLOGIES",
  },

  description:
    "NEXORA TECHNOLOGIES creates modern websites, digital experiences, brand identities and creative solutions that help businesses grow.",

  applicationName: "NEXORA TECHNOLOGIES",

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
    siteName: "NEXORA TECHNOLOGIES",
    title: "NEXORA TECHNOLOGIES | Building Digital Experiences",
    description:
      "We create, design and deliver modern digital experiences that power businesses and bring ideas to life.",
  },

  twitter: {
    card: "summary_large_image",
    title: "NEXORA TECHNOLOGIES",
    description:
      "Building Digital Experiences. Powering the Future.",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
