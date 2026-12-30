"use client";

import { useMemo } from "react";
import { encode } from "uqr";

const QUIET = 4; // the blank edge a scanner needs, in squares

export function QrCode({ url, to }: { url: string; to: string }) {
  // past version 25 the squares get too small for a phone to read off a gift tag
  const qr = useMemo(() => {
    try { return encode(url, { ecc: "L", border: QUIET, maxVersion: 25 }); } catch { return null; }
  }, [url]);
  if (!qr) return <p>This note is too long for a QR code. A shorter message or fewer pictures will fit.</p>;

  const save = () => {
    const px = Math.ceil(1200 / qr.size);
    const c = document.createElement("canvas");
    c.width = c.height = qr.size * px;
    const g = c.getContext("2d");
    if (!g) return;
    g.fillStyle = "#fff";
    g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = "#000";
    qr.data.forEach((row, y) => row.forEach((on, x) => { if (on) g.fillRect(x * px, y * px, px, px); }));
    const a = document.createElement("a");
    a.href = c.toDataURL("image/png");
    a.download = "noted-code.png";
    a.click();
  };

  return (
    <div className="qr">
      <svg viewBox={`0 0 ${qr.size} ${qr.size}`} role="img" aria-label={`QR code that opens the note for ${to}`} shapeRendering="crispEdges">
        <rect width={qr.size} height={qr.size} fill="#fff" />
        <path d={qr.data.flatMap((row, y) => row.flatMap((on, x) => (on ? [`M${x} ${y}h1v1h-1z`] : []))).join("")} />
      </svg>
      <div>
        <p>Stick this on a gift or inside a card. Scanning it opens the note.</p>
        <button type="button" className="btn" onClick={save}>Save code</button>
      </div>
    </div>
  );
}
