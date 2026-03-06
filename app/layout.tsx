// app/layout.tsx
"use client";

import LazyMotionProvider from "@/providers/lazyMotionProvider";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <LazyMotionProvider>{children}</LazyMotionProvider>
      </body>
    </html>
  );
}
