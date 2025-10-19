// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

// ✅ Metadata for SEO and head tags
export const metadata: Metadata = {
  title: "Chat App",
  description: "A modern real-time chat application built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* 
        suppressHydrationWarning:
        This tells React to ignore small mismatches (like attributes added by extensions)
      */}
      <body>{children}</body>
    </html>
  );
}
