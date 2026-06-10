import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/app/components/providers/ThemeProvider";
import SmoothScroll from "@/app/components/layout/SmoothScroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jaguar F-Type | Performance & Elegance",
  description:
    "Explore the Jaguar F-Type — a masterpiece of engineering performance and elegant design. Experience the 5.0L Supercharged V8 in stunning 3D.",
  keywords: [
    "Jaguar",
    "F-Type",
    "luxury car",
    "sports car",
    "3D experience",
    "V8",
    "performance",
  ],
  openGraph: {
    title: "Jaguar F-Type | Performance & Elegance",
    description:
      "Experience the Jaguar F-Type in stunning 3D. 575HP of pure exhilaration.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" className={`${inter.variable} antialiased`}>
      <body className="min-h-screen">
        <ThemeProvider>
          <SmoothScroll>
            {children}
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
