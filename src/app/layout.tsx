import type { Metadata, Viewport } from "next";
import "./fonts.css";
import "./globals.css";
import "./note.css";

export const metadata: Metadata = {
  title: "Noted",
  description: "Write a note for someone you love, print it in two inks, and send it as a link.",
  openGraph: {
    title: "Noted",
    description: "Write a note for someone you love and send it as a link.",
  },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/figtree-2.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/anton-3.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  );
}
