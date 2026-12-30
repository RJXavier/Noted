import type { Metadata, Viewport } from "next";
import Reader from "@/components/Reader";

const title = "You've been Noted!";
const description = "Someone wrote you a note. Open it to read it.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function NotePage() {
  return <Reader />;
}
