"use client";

import { RefObject, useCallback, useState } from "react";
import { flushSync } from "react-dom";
import { Note } from "@/lib/note";
import { notePng } from "@/lib/snapshot";
import { FoldCard } from "./FoldCard";

export function KeepButtons({ noteRef, note }: { noteRef: RefObject<HTMLDivElement | null>; note: Note }) {
  const [state, setState] = useState<"idle" | "busy" | "failed">("idle");
  const [folding, setFolding] = useState(false);
  const unfold = useCallback(() => setFolding(false), []);

  const save = async () => {
    if (!noteRef.current || state === "busy") return;
    setState("busy");
    try {
      const url = URL.createObjectURL(await notePng(noteRef.current));
      const a = document.createElement("a");
      a.href = url;
      a.download = "noted.png";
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
      <button type="button" className="btn" onClick={() => { flushSync(unfold); window.print(); }} aria-label="Print on paper">On paper</button>
      <button type="button" className="btn" onClick={() => { flushSync(unfold); setFolding(true); }} title="Prints on one side of one sheet. Fold it in half twice.">Fold-up card</button>
      {folding && <FoldCard note={note} onDone={unfold} />}
      {state === "failed" && <p className="fault" role="alert">This browser couldn&apos;t make the picture. Printing on paper still works, or take a screenshot.</p>}
    </>
  );
}
