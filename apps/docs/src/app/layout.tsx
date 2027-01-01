import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeScript } from "@opencode-ds/ui/components/theme-script";
import { Toaster } from "@opencode-ds/ui/components/toaster";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "OpenCode Console — Design System",
  description: "Unofficial design system measured from the live OpenCode Console: tokens, components and motion.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-color-scheme="dark" suppressHydrationWarning className={`${inter.variable} h-full`}>
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-full">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
