import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import CursorGlow from "@/components/CursorGlow";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const siteUrl = "https://vaylight.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Vaylight — Fast, Affordable, AI-Built Websites",
  description:
    "Vaylight builds fast, affordable, AI-built websites for businesses doing real work that deserves to be found online. Get your website live in days, not months.",
  openGraph: {
    title: "Vaylight — Fast, Affordable, AI-Built Websites",
    description:
      "Real work deserves to be found. Vaylight builds fast, affordable, AI-built websites for businesses that need to get online quickly.",
    url: siteUrl,
    siteName: "Vaylight",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Vaylight — Fast, Affordable, AI-Built Websites",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vaylight — Fast, Affordable, AI-Built Websites",
    description:
      "Real work deserves to be found. Vaylight builds fast, affordable, AI-built websites for businesses that need to get online quickly.",
    images: ["/images/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-off-white text-charcoal">
        <CursorGlow />
        {children}
      </body>
    </html>
  );
}
