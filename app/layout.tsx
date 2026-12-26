
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Case Vacanza La Bandera",
  description: "Guida per gli ospiti - Case Vacanza La Bandera",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="it"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="w-full bg-white border-b border-stone-200">
            <div className="mx-auto max-w-md px-5 py-3">
              <a
                href="https://gallurabooking.com/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-900"
              >
                <span aria-hidden="true">←</span>
                Visita il sito ufficiale
              </a>
            </div>
        </div>
        {children}
      </body>
    </html>
  );
}
