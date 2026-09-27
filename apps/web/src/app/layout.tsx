import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Torn Recruitment & Marketplace Platform",
  description: "Discovery, recruitment, matching, verification, and marketplace layer for Torn",
  icons: {
    icon: "/logo.jpg",
    shortcut: "/logo.jpg",
    apple: "/logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#090a0c] text-[#e4e4e7]">{children}</body>
    </html>
  );
}
