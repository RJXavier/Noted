"use client";

import { useEffect, useRef, useState } from "react";
import { rubSound } from "@/lib/sound";

const COLS = 10, ROWS = 12, ENOUGH = 0.6; // share of the sheet to rub before the rest appears by itself

// Blank paper over the note. Rubbing wears it away, so the ink seems to come up under your finger.
export function Rub({ paper, ink, onDone }: { paper: string; ink: string; onDone: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const seen = useRef(new Set<number>());
  const last = useRef<{ x: number; y: number } | null>(null);
  const heard = useRef(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const c = ref.current!, g = c.getContext("2d")!;
    const k = Math.min(2, window.devicePixelRatio || 1);
    const w = (c.width = c.offsetWidth * k), h = (c.height = c.offsetHeight * k);
    g.fillStyle = paper;
    g.fillRect(0, 0, w, h);
    g.fillStyle = ink;
    g.font = `${w * 0.075}px ${getComputedStyle(c).fontFamily}`;
    g.textAlign = "center";
    g.fillText("Rub the page", w / 2, h / 2);
  }, [paper, ink]);

  useEffect(() => {
    if (!gone) return;
    const t = window.setTimeout(onDone, 450);
    return () => window.clearTimeout(t);
  }, [gone, onDone]);

  const rub = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!last.current || gone) return;
    const c = ref.current!, g = c.getContext("2d")!, box = c.getBoundingClientRect();
    const to = { x: (e.clientX - box.left) / box.width, y: (e.clientY - box.top) / box.height };
    const from = last.current;
    g.globalCompositeOperation = "destination-out";
    g.lineCap = "round";
    g.lineWidth = c.width * 0.18;
    g.beginPath();
    g.moveTo(from.x * c.width, from.y * c.height);
    g.lineTo(to.x * c.width + 0.01, to.y * c.height);
    g.stroke();
    last.current = to;
    const steps = Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) * 20) + 1;
    for (let i = 0; i <= steps; i++) {
      const x = Math.floor((from.x + ((to.x - from.x) * i) / steps) * COLS), y = Math.floor((from.y + ((to.y - from.y) * i) / steps) * ROWS);
      if (x < 0 || y < 0 || x >= COLS || y >= ROWS) continue;
      seen.current.add(y * COLS + x);
      if (x + 1 < COLS) seen.current.add(y * COLS + x + 1); // the finger is about two squares wide
    }
    if (performance.now() - heard.current > 110) { heard.current = performance.now(); rubSound(); }
    if (seen.current.size >= COLS * ROWS * ENOUGH) setGone(true);
  };

  return (
    <canvas ref={ref} className={`rub${gone ? " is-gone" : ""}`} aria-hidden="true"
      onPointerDown={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.setPointerCapture(e.pointerId);
        last.current = { x: (e.clientX - box.left) / box.width, y: (e.clientY - box.top) / box.height };
        rub(e);
      }}
      onPointerMove={rub}
      onPointerUp={() => { last.current = null; }}
      onPointerCancel={() => { last.current = null; }} />
  );
}
