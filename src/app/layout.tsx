import type { Metadata } from "next";
import { Barlow } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "GANESH | AI ENGINEER",
  description: "AI Engineering Master's student specializing in agentic workflows.",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* THIS LINE FORCES TAILWIND TO WORK */}
        <Script src="https://cdn.tailwindcss.com" strategy="beforeInteractive" />
      </head>
      <body className={`${barlow.className} bg-black text-white antialiased overflow-x-hidden`}>
        <Navigation />
        <main className="min-h-screen bg-black text-white">{children}</main>
        <Footer />
      </body>
    </html>
  );
}