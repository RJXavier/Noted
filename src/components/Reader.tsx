"use client";

import { CSSProperties, useEffect, useMemo, useRef, useState } from "react";
import { DEFAULT_NOTE, Note, decodeNote } from "@/lib/note";
import { isSticker, stickerUrl } from "@/lib/stickers";
import { NoteCard, noteStyle } from "./NoteCard";
import { KeepButtons } from "./KeepButtons";

type Stage = "loading" | "sealed" | "opening" | "open" | "invalid";

export default function Reader() {
  const [note, setNote] = useState<Note | null>(null);
  const [stage, setStage] = useState<Stage>("loading");
  const noteRef = useRef<HTMLDivElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  // the button and the note replace each other, so hand keyboard focus across
  useEffect(() => {
    if (stage === "open") paperRef.current?.focus({ preventScroll: true });
    else if (stage === "sealed" && wasOpen.current) buttonRef.current?.focus();
    wasOpen.current = stage === "open";
  }, [stage]);

  useEffect(() => {
    const read = () => {
      const n = decodeNote(window.location.hash.slice(1), isSticker);
      setNote(n);
      setStage(n ? "sealed" : "invalid");
      if (n) document.title = `A note for ${n.to || "you"}`;
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const open = () => {
    if (stage !== "sealed") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStage("opening");
    window.setTimeout(() => setStage("open"), reduce ? 0 : 1100);
  };

  if (stage === "loading") return <main className="shop reader" />;

  if (stage === "invalid" || !note) {
    return (
      <main className="shop reader" style={noteStyle(DEFAULT_NOTE)}>
        <div className="lost">
          <h1>This one didn&apos;t print</h1>
          <p>The link looks incomplete. Chat apps sometimes cut it short. Ask the sender to copy it again.</p>
          <a className="go" href="../">Write a note</a>
        </div>
      </main>
    );
  }

  return (
    <main className="shop reader" style={noteStyle(note)}>
      {stage === "open" && <Celebration kind={note.open} />}
      <div className="reader-sheet">
        {stage === "sealed" ? (
          <div className="note-box">
            <div className="note blank">
              <h1>A note for {note.to || "you"}</h1>
              <button ref={buttonRef} type="button" onClick={open}>Print it</button>
              <p>from {note.from || "someone"}</p>
            </div>
          </div>
        ) : (
          <>
            {/* the bright layer goes down first, then the finished note wipes over it, which looks like the dark ink landing */}
            <div className="pass" aria-hidden="true"><NoteCard note={note} layer="a" /></div>
            {stage === "open" && (
              <div className="pass pass-2" ref={paperRef} tabIndex={-1} role="group" aria-label={`Note from ${note.from || "someone"}`}>
                <NoteCard ref={noteRef} note={note} />
              </div>
            )}
          </>
        )}
      </div>
      <p className="sr" role="status">{stage === "opening" ? "Printing your note" : ""}</p>
      {stage === "open" && (
        <div className="keep">
          <a className="btn btn-ink" href="../">Write one back</a>
          <KeepButtons noteRef={noteRef} />
          <button type="button" className="btn" onClick={() => setStage("sealed")}>Print it again</button>
        </div>
      )}
    </main>
  );
}

// what drifts past, and whether it floats up instead of falling
const DRIFT: Partial<Record<Note["open"], { pic: string; up?: boolean }>> = {
  petals: { pic: "petal" }, hearts: { pic: "heart", up: true }, stars: { pic: "star" },
  snow: { pic: "snowflake" }, leaves: { pic: "maple" }, balloons: { pic: "balloon", up: true },
};

function Celebration({ kind }: { kind: Note["open"] }) {
  const bits = useMemo(() => {
    if (kind === "envelope") return [];
    const n = kind === "confetti" ? 70 : 26;
    return Array.from({ length: n }, (_, i) => ({
      left: Math.random() * 100,
      delay: Math.random() * (kind === "confetti" ? 0.5 : 2.4),
      dur: (kind === "confetti" ? 2.2 : 5) + Math.random() * 2,
      drift: (Math.random() - 0.5) * 30,
      spin: (Math.random() - 0.5) * 720,
      size: kind === "confetti" ? 6 + Math.random() * 6 : 20 + Math.random() * 20,
      color: i % 3 ? "var(--bright)" : "var(--dark)",
    }));
  }, [kind]);

  if (!bits.length) return null;
  return (
    <div className={`celebrate celebrate-${kind}${DRIFT[kind]?.up ? " is-up" : ""}`} aria-hidden="true">
      {bits.map((b, i) => (
        <span key={i} className="bit" style={{
          left: `${b.left}%`, animationDelay: `${b.delay}s`, animationDuration: `${b.dur}s`,
          "--drift": `${b.drift}vw`, "--spin": `${b.spin}deg`, "--size": `${b.size}px`, "--c": b.color,
          maskImage: DRIFT[kind] && `url("${stickerUrl(DRIFT[kind].pic)}")`,
        } as CSSProperties} />
      ))}
    </div>
  );
}
