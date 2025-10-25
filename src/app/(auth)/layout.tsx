// app/layout.tsx
import type { Metadata } from "next";


// ✅ Metadata for SEO and head tags
export const metadata: Metadata = {
  title: "authentication -ChatApp",
  description: "A modern real-time chat application built with Next.js",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
