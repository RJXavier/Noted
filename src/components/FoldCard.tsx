"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Note } from "@/lib/note";
import { NoteCard } from "./NoteCard";

const PANEL = 1.24; // tallest a page can be, against its width, on a quarter of US Letter (A4 has more room)

// One sheet, printed on one side and folded twice. Each quarter is a page; the inside pair prints upside down.
export function FoldCard({ note, onDone }: { note: Note; onDone: () => void }) {
  const inside = useRef<HTMLDivElement>(null);
  const done = useRef(onDone);
  useEffect(() => {
    const finish = () => done.current();
    window.addEventListener("afterprint", finish);
    // everything on a note scales with its width, so a long message fits by being narrower
    const box = inside.current!;
    const tall = box.offsetHeight / box.offsetWidth;
    box.style.width = `${Math.min(88, (PANEL / tall) * 100)}%`;
    window.print();
    return () => window.removeEventListener("afterprint", finish);
  }, []);
  const words: Note = { ...note, shape: "none", pics: [], layout: "mid", ...(note.msg.length > 400 && { size: "s", lead: "tight" }) };
  return createPortal(
    <div className="fold" aria-hidden="true">
      <div className="fold-in">
        <div />
        <div><div className="fold-fit" ref={inside}><NoteCard note={words} part="inside" /></div></div>
      </div>
      <div className="fold-out">
        <div className="fold-back">Made with Noted</div>
        <div><div className="fold-fit"><NoteCard note={note} part="front" /></div></div>
      </div>
    </div>,
    document.body,
  );
}
