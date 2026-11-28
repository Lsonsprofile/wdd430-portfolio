
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Emmanuel Ndogo | Portfolio",
    template: "%s | Emmanuel Ndogo",
  },
  description:
    "A full-stack developer portfolio built with Next.js and PostgreSQL.",
  metadataBase: new URL("https://wdd430-portfolio-7xkl.vercel.app"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const currentYear = 2026;

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Suspense
          fallback={
            <header className="bg-blue-600 text-white py-4">
              <div className="max-w-4xl mx-auto px-4">
                Loading navigation...
              </div>
            </header>
          }
        >
          <Header />
        </Suspense>

        <main className="flex-grow">{children}</main>

        <Footer year={currentYear} />
      </body>
    </html>
  );
}
