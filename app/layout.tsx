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
  title: "Connor Hammond | Senior Software Engineer · Native iOS & Mobile",
  description: "Senior software engineer specializing in native iOS, SwiftUI, UIKit, React Native-to-native migrations, and end-to-end mobile ownership with AI-assisted engineering.",
  keywords: ["Senior Software Engineer", "iOS Developer", "SwiftUI", "UIKit", "React Native", "AI-Assisted Engineering", "Connor Hammond"],
  authors: [{ name: "Connor Hammond" }],
  openGraph: {
    title: "Connor Hammond | Senior Software Engineer · Native iOS & Mobile",
    description: "Native iOS depth, React Native-to-native migrations, and mobile ownership from architecture through release.",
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
