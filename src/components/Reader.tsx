"use client";

import { CSSProperties, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DEFAULT_NOTE, Note, darkOf, decodeNote, opensAt, paperOf } from "@/lib/note";
import { isQuiet, rollerSound, setQuiet, stampSound } from "@/lib/sound";
import { isSticker, stickerUrl } from "@/lib/stickers";
import { NoteCard, noteStyle } from "./NoteCard";
import { KeepButtons } from "./KeepButtons";
import { Rub } from "./Rub";

type Stage = "loading" | "early" | "sealed" | "opening" | "rub" | "open" | "invalid";

const early = (n: Note) => (opensAt(n.on)?.getTime() ?? 0) > Date.now();

export default function Reader() {
  const [note, setNote] = useState<Note | null>(null);
  const [stage, setStage] = useState<Stage>("loading");
  const [quiet, hush] = useState(false);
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
    hush(isQuiet());
    const read = () => {
      const n = decodeNote(window.location.hash.slice(1), isSticker);
      setNote(n);
      setStage(!n ? "invalid" : early(n) ? "early" : "sealed");
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const open = () => {
    if (stage !== "sealed" || !note) return;
    if (note.how === "rub") { setStage("rub"); return; }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStage("opening");
    if (reduce) stampSound(); else rollerSound();
    window.setTimeout(() => {
      setStage("open");
      if (reduce) return;
      rollerSound();
      window.setTimeout(stampSound, 950);
    }, reduce ? 0 : 1100);
  };
  const rubbed = useCallback(() => { setStage("open"); stampSound(); }, []);
  const inTime = useCallback(() => setStage("sealed"), []);

  const sound = <button type="button" className={stage === "open" || stage === "rub" ? "btn" : "link"} aria-pressed={!quiet} onClick={() => { setQuiet(!quiet); hush(!quiet); }}>{quiet ? "Sound is off" : "Sound is on"}</button>;

  if (stage === "loading") return <main className="shop reader" style={{ background: "#fff" }} />;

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

  const rub = note.how === "rub";
  if (stage === "early" || stage === "sealed") {
    return (
      <main className={`shop hello${stage === "early" ? " is-early" : ""}`} style={noteStyle(note)}>
        <h1><span>You&apos;ve</span> <span>been</span> <span>Noted!</span></h1>
        {stage === "early" && <Countdown to={opensAt(note.on)!} onDone={inTime} />}
        <div className="hello-foot">
          <p>{note.to ? `For ${note.to}, from` : "From"} {note.from || "someone"}</p>
          {sound}
          {stage === "sealed" && <button ref={buttonRef} type="button" className="go" onClick={open}>{rub ? "Open it" : "Print it"}</button>}
        </div>
      </main>
    );
  }
  return (
    <main className="shop reader" style={noteStyle(note)}>
      {stage === "open" && <Celebration kind={note.open} />}
      <div className="reader-sheet">
          <>
            {/* the bright layer goes down first, then the finished note wipes over it, which looks like the dark ink landing */}
            {!rub && <div className="pass" aria-hidden="true"><NoteCard note={note} layer="a" /></div>}
            {(stage === "open" || stage === "rub") && (
              <div className={rub ? "pass-2" : "pass pass-2"} ref={paperRef} tabIndex={-1} role="group" aria-label={`Note from ${note.from || "someone"}`} inert={stage === "rub"}>
                <NoteCard ref={noteRef} note={note} />
              </div>
            )}
            {stage === "rub" && <Rub paper={paperOf(note).bg} ink={darkOf(note).color} onDone={rubbed} />}
          </>
      </div>
      <p className="sr" role="status">{stage === "opening" ? "Printing your note" : ""}</p>
      <div className="keep">
        {stage === "rub" && <button type="button" className="btn" onClick={rubbed}>Show it all</button>}
        {stage === "open" && (
          <>
            <a className="btn btn-ink" href={`../#reply-${window.location.hash.slice(1)}`}>Write one back</a>
            <KeepButtons noteRef={noteRef} note={note} />
            <button type="button" className="btn" onClick={() => setStage("sealed")}>{rub ? "Open it again" : "Print it again"}</button>
          </>
        )}
        {stage !== "opening" && sound}
      </div>
    </main>
  );
}

const plural = (n: number, unit: string) => `${n} ${unit}${n === 1 ? "" : "s"}`;

function Countdown({ to, onDone }: { to: Date; onDone: () => void }) {
  const at = to.getTime();
  const [left, setLeft] = useState(() => at - Date.now());
  useEffect(() => {
    const t = window.setInterval(() => {
      const ms = at - Date.now();
      setLeft(ms);
      if (ms <= 0) onDone();
    }, 1000);
    return () => window.clearInterval(t);
  }, [at, onDone]);
  const s = Math.max(0, Math.ceil(left / 1000));
  const d = Math.floor(s / 86400), h = Math.floor(s / 3600) % 24, m = Math.floor(s / 60) % 60;
  return (
    <div className="wait">
      <strong>{d ? plural(d, "day") : h ? plural(h, "hour") : m ? plural(m, "minute") : plural(s, "second")}</strong>
      <span>{d ? `${plural(h, "hour")} and ${plural(m, "minute")} more, until` : "to go, until"} {to.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })}</span>
    </div>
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
      color: i % 3 ? "var(--paper)" : "var(--dark)", // the page is already the bright ink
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
