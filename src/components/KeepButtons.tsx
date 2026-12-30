"use client";

import { RefObject, useState } from "react";
import { notePng } from "@/lib/snapshot";

export function KeepButtons({ noteRef }: { noteRef: RefObject<HTMLDivElement | null> }) {
  const [state, setState] = useState<"idle" | "busy" | "failed">("idle");

  const save = async () => {
    if (!noteRef.current || state === "busy") return;
    setState("busy");
    try {
      const url = URL.createObjectURL(await notePng(noteRef.current));
      const a = document.createElement("a");
      a.href = url;
      a.download = "little-note.png";
      a.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
      setState("idle");
    } catch (e) {
      console.error("Saving the note as a picture failed", e);
      setState("failed");
    }
  };

  return (
    <>
      <button type="button" className="btn" onClick={save} aria-busy={state === "busy"}>
        {state === "busy" ? "Saving…" : "Save picture"}
      </button>
      <button type="button" className="btn" onClick={() => window.print()} aria-label="Print on paper">On paper</button>
      {state === "failed" && <p className="fault" role="alert">This browser couldn&apos;t make the picture. Printing on paper still works, or take a screenshot.</p>}
    </>
  );
}
