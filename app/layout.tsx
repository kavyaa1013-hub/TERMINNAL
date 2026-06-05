import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TERMINN — Built Beyond Limits",
  description:
    "Premium luxury streetwear. Clothing and jewelry crafted for those who refuse to conform.",
  keywords: ["TERMINN", "streetwear", "luxury fashion", "clothing", "jewelry"],
  openGraph: {
    title: "TERMINN — Built Beyond Limits",
    description: "Premium luxury streetwear and jewelry.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
