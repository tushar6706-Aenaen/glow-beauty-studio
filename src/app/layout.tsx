import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Jost } from "next/font/google";
import "./globals.css";
import { buildMetadata } from "@/lib/seo";
import { buildLocalBusinessSchema, buildWebSiteSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { EdgeMark } from "@/components/common/EdgeMark";
import { business } from "@/config/business";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#faf8f4",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = buildMetadata({
  title: `${business.name} | Beauty Salon in ${business.address.area}, ${business.address.city}`,
  description: `${business.name} is a premium beauty studio in ${business.address.area}, ${business.address.city}, offering hair styling, facials, threading, waxing, manicure & pedicure, and bridal makeup. Book your appointment today.`,
  path: "/",
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bodoni.variable} ${jost.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-ivory text-espresso">
        <JsonLd data={buildLocalBusinessSchema()} />
        <JsonLd data={buildWebSiteSchema()} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded focus:bg-espresso focus:px-4 focus:py-2 focus:text-porcelain"
        >
          Skip to content
        </a>
        <EdgeMark />
        <AnnouncementBar />
        <Header />
        <main id="main-content" className="flex-1 pb-16 md:pb-0">
          {children}
        </main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
