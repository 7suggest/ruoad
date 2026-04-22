import type { Metadata, Viewport } from "next";
import { Work_Sans } from "next/font/google";
import TopNavBar from "@/components/TopNavBar";

import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ClientProviders from "@/components/ClientProviders";
import "./globals.css";

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Ruoad | Integrated Facility Management",
  description: "Integrated Facility Management & Maintenance Solutions in Saudi Arabia",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${workSans.variable}`}>
      <body className={`bg-background text-on-background antialiased selection:bg-primary selection:text-on-primary min-h-screen flex flex-col font-body`}>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <ClientProviders>
          <TopNavBar />
          <main className="flex-1 flex flex-col">
            {children}
          </main>
          <Footer />
          <FloatingWhatsApp />
        </ClientProviders>
      </body>
    </html>
  );
}
