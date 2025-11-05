import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Connor Hammond - AI-Enhanced iOS Developer",
  description: "iOS Developer building production apps with SwiftUI, React Native, and AI-powered workflows. 5+ apps launched on the App Store.",
  keywords: ["iOS Developer", "SwiftUI", "React Native", "AI Developer", "Mobile Apps", "Connor Hammond"],
  authors: [{ name: "Connor Hammond" }],
  openGraph: {
    title: "Connor Hammond - AI-Enhanced iOS Developer",
    description: "iOS Developer building production apps with SwiftUI, React Native, and AI-powered workflows.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#0a0a0a" />
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
