import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Chidiogo Mbama | Digital Media Specialist & Multimedia Storyteller",
    template: "%s | Chidiogo Mbama",
  },
  description:
    "A multimedia storyteller and digital media specialist using motion, narrative, and creative technology to build experiences that connect, engage, and inspire.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://chidiogombama.com"
  ),
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
  },
  openGraph: {
    title: "Chidiogo Mbama | Digital Media Specialist",
    description:
      "Multimedia storyteller using motion, narrative, and creative technology to build experiences that connect and inspire.",
    url: "/",
    siteName: "Chidiogo Mbama Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chidiogo Mbama | Digital Media Specialist",
    description:
      "Multimedia storyteller using motion, narrative, and creative technology to build experiences that connect and inspire.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable}`}>
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
      </head>
      <body className="min-h-screen flex flex-col font-sans antialiased">
        <Header />
        <main className="flex-1 pt-16 md:pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
