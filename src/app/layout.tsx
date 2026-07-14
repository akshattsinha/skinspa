import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import PageTransitionProvider from "@/components/PageTransitionProvider";
import PageRevealWrapper from "@/components/PageRevealWrapper";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Skinspa Korea | Premium Skincare Clinic & Aesthetics",
  description: "Advanced Korean skincare treatments designed to restore healthy, radiant, and youthful glass skin. Certified experts using cutting-edge medical beauty tech in a luxury setting.",
  keywords: "Korean skincare, glass skin, Hydrafacial, skin spa, Seoul facial, acne treatment, chemical peel, anti-aging, laser therapy",
  authors: [{ name: "Skinspa Korea" }],
  openGraph: {
    title: "Skinspa Korea | Premium Skincare Clinic & Aesthetics",
    description: "Advanced Korean skincare treatments designed to restore healthy, radiant, and youthful glass skin.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory-bg text-charcoal font-sans">
        <PageTransitionProvider>
          <Header />
          <PageRevealWrapper>
            <main className="flex-grow">{children}</main>
            <Footer />
          </PageRevealWrapper>
          <WhatsAppButton />
        </PageTransitionProvider>
      </body>
    </html>
  );
}
