import type { Metadata, Viewport } from "next";
import "./fonts.css";
import "./globals.css";
import "./note.css";

export const metadata: Metadata = {
  title: "Little Notes",
  description: "Write a note for someone you love, print it in two inks, and send it as a private link.",
  openGraph: {
    title: "Little Notes",
    description: "Write a note for someone you love and send it as a private link.",
  },
};

export const viewport: Viewport = { themeColor: "#e7ebea" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/familjen-grotesk-3.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/bagel-fat-one-92.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  );
}
