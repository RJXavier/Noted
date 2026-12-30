import type { Metadata, Viewport } from "next";
import Reader from "@/components/Reader";

export const metadata: Metadata = {
  title: "Someone wrote you a note",
  description: "Someone wrote you a little note. Press the button to print it.",
  openGraph: { title: "Someone wrote you a note", description: "Press the button to print it." },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#e7ebea" };

export default function NotePage() {
  return <Reader />;
}
