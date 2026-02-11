import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedBackground } from "@/components/shared/AnimatedBackground";
import { ScrollProgress, CommandPalette } from "@/components/layout/GlobalPolish";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { GsapProvider } from "@/components/gsap/GsapProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://samiulbasir.com"),
  title: "Samiul Basir | AI Product Builder",
  description: "CEO of Formzed. I build AI-native products fast.",
  openGraph: {
    title: "Samiul Basir | AI Product Builder",
    description: "CEO of Formzed. Shipping high-performance SaaS applications with modern tools.",
    url: "https://samiulbasir.com",
    siteName: "Samiul Basir Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Samiul Basir | AI Product Builder",
    description: "CEO of Formzed. I build AI-native products fast.",
    creator: "@samiulbasir",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${sora.variable} antialiased bg-background text-foreground overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-200`}
      >
        <MotionProvider>
          <GsapProvider>
            <ScrollProgress />
            <CommandPalette />
            <AnimatedBackground />
            <Navbar />
            {children}
            <Footer />
          </GsapProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
