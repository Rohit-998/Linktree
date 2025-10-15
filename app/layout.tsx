import type { Metadata } from "next";
import { PT_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";

const ptSans = PT_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GDG RBU Club — Links",
  description:
    "Official links for GDG RBU Club — events, community, projects and contact",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${ptSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
