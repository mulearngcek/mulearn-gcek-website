import type { Metadata, Viewport } from "next";
import { Archivo, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/content/site";
import { origin } from "@/lib/origin";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo" });
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: origin ? new URL(origin) : undefined,
  title: { default: siteConfig.name, template: "%s · " + siteConfig.name },
  description: siteConfig.description,
  icons: {
    icon: { url: "/brand/favicon.png", sizes: "32x32", type: "image/png" },
  },
  openGraph: {
    siteName: siteConfig.name,
    description: siteConfig.description,
    type: "website",
    locale: "en_IN",
    images: origin ? ["/brand/share.png"] : undefined,
  },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#f8f7f0" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={archivo.variable + " " + jakarta.variable}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3"
        >
          Skip to content
        </a>
        <Header />
        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 focus:outline-none"
        >
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
