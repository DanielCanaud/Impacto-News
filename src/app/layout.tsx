import type { Metadata } from "next";
import { Inter, Merriweather } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/ui/ScrollToTop";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-merriweather",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Impacto News — Notícias que importam",
    template: "%s | Impacto News",
  },
  description:
    "Portal de notícias com cobertura completa de política, economia, tecnologia e muito mais.",
  keywords: ["notícias", "jornalismo", "política", "economia", "tecnologia"],
  authors: [{ name: "Impacto News" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Impacto News",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${merriweather.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
