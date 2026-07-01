import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dragon et Phénix - Crac'h",
  description: "L'excellence végétale pour votre jardin : plantes rares, arbres fruitiers et ornement.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full">
      <body className={`${inter.variable} ${lora.variable} font-sans antialiased min-h-full flex flex-col`}>{children}</body>
    </html>
  );
}
