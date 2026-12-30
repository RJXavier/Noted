"use client";

import { CSSProperties, PointerEvent as RPointerEvent, ReactNode, forwardRef } from "react";
import { FONTS, HEADS, LEADS, Note, Pic, SIZES, brightOf, darkOf, find, headLead, headSize, headline, lightness, paperOf } from "@/lib/note";
import { getSticker, plateUrl, stickerUrl } from "@/lib/stickers";

type Props = {
  note: Note;
  layer?: "a" | "b"; // print only the bright (a) or dark (b) ink
  part?: "front" | "inside"; // for the fold-up card: everything but the message, or only the message
  editable?: boolean;
  selected?: number | null;
  landing?: number | null;
  showGrid?: boolean;
  onPicPointerDown?: (i: number, e: RPointerEvent<HTMLDivElement>) => void;
  onPicPick?: (i: number) => void;
  onBackgroundPointerDown?: () => void;
  typing?: ReactNode; // the message box laid over the printed words
  onWords?: (what: "head" | "msg") => void; // the writer pressed some words
};

export const inkVars = (n: Note) => ({
  "--bright": brightOf(n).color,
  "--dark": darkOf(n).color,
  // pale inks can't carry words alone, so their lettering gets a dark-ink edge
  "--edge": lightness(brightOf(n).color) > 0.36 ? "0.045em 0.045em 0 var(--dark)" : "none",
}) as CSSProperties;

// the bright ink as it looks once it has soaked into this paper
const multiply = (a: string, b: string) =>
  `rgb(${[1, 3, 5].map((i) => Math.round((parseInt(a.slice(i, i + 2), 16) * parseInt(b.slice(i, i + 2), 16)) / 255)).join(" ")})`;

export function noteStyle(n: Note): CSSProperties {
  const font = find(FONTS, n.font);
  const head = find(HEADS, n.hfont);
  return {
    ...inkVars(n),
    "--paper": paperOf(n).bg,
    "--mixed": multiply(brightOf(n).color, paperOf(n).bg),
    "--note-font": `var(${font.cssVar})`,
    "--note-scale": String(find(SIZES, n.size).rem * font.scale),
    "--head-size": headSize(n),
    "--slip": n.slip,
    "--head-lead": headLead(n),
    "--head-font": `var(${head.cssVar})`,
    "--track": head.id === "bagel" ? "-0.03em" : "0",
    "--lead": find(LEADS, n.lead).of,
    "--shx": n.shx, "--shy": n.shy, "--shs": n.shs, "--shr": n.shr,
  } as CSSProperties;
}

export const NoteCard = forwardRef<HTMLDivElement, Props>(function NoteCard(
  { note, layer, part, editable, selected, landing, showGrid, onPicPointerDown, onPicPick, onBackgroundPointerDown, typing, onWords },
  ref,
) {
  const paras = note.msg.trim() ? note.msg.split(/\n{2,}/) : [];
  const head = headline(note);
  const words = (
    <>
      {paras.length ? (
        paras.map((p, i) => (
          <p key={i}>
            {p.split("\n").map((line, j) => (
              <span key={j}>
                {j > 0 && <br />}
                {/* while typing, a new line takes up room before it has words */}
                {line || (editable && i === paras.length - 1 ? "\u200b" : "")}
              </span>
            ))}
          </p>
        ))
      ) : (
        <p>Your words will print here.</p>
      )}
      <p className="note-from">{note.sign.trim() && <>{note.sign}<br /></>}{note.from.trim() || "Me"}</p>
    </>
  );

  return (
    <div className="note-box">
    <div
      ref={ref}
      className="note"
      data-layer={layer}
      data-part={part}
      data-paper={note.paper}
      data-tex={note.tex}
      data-border={note.border}
      data-align={note.align}
      data-layout={note.layout}
      data-grid={showGrid ? "on" : undefined}
      style={noteStyle(note)}
      onPointerDown={(e) => {
        if (!(e.target as HTMLElement).closest(".pic")) onBackgroundPointerDown?.();
      }}
      onClick={onWords && ((e) => {
        if ((e.target as HTMLElement).closest(".pic, .typing")) return;
        const on = (q: string) => {
          const b = e.currentTarget.querySelector(q)!.getBoundingClientRect();
          return e.clientX >= b.left && e.clientX <= b.right && e.clientY >= b.top && e.clientY <= b.bottom;
        };
        if (on(".note-copy")) onWords("msg");
        else if (on(".note-head")) onWords("head");
      })}
    >
      <div className="note-shape ink-a" data-shape={note.shape} data-fill={note.fill} aria-hidden="true"><i /></div>
      {note.pics.map((p, i) => (
        <PicView
          key={i}
          pic={p}
          dots={note.dots}
          selected={editable && selected === i}
          landing={landing === i}
          editable={editable}
          onPointerDown={onPicPointerDown ? (e) => onPicPointerDown(i, e) : undefined}
          onPick={onPicPick ? () => onPicPick(i) : undefined}
        />
      ))}
      <div className="note-body">
        <p className="note-head">
          {note.hink === "bright" ? <span className="ink-a">{head.dark} {head.bright}</span>
            : note.hink === "dark" ? <span className="ink-b">{head.dark} {head.bright}</span>
            : <>
              {head.dark && <span className="ink-b">{head.dark} </span>}
              {head.bright && <span className="ink-a">{head.bright}</span>}
            </>}
        </p>
        <div className="note-copy">
          {/* same words with a fat outline: lifts the dark dots off around each letter so the message stays readable */}
          <div className="note-words knock" aria-hidden="true">{words}</div>
          <div className="note-words ink-b">{words}</div>
          {typing}
        </div>
      </div>
    </div>
    </div>
  );
});

const mask = (url: string) => ({ "--src": `url("${url}")` }) as CSSProperties;

// A picture as ink: one plate per layer, coloured by the page.
export function Print({ id, dots, fx = "both", flip }: { id: string; dots: string; fx?: Pic["fx"]; flip?: boolean }) {
  return (
    <span className={`print${flip ? " is-flipped" : ""}`}>
      {fx === "cut" && <span className="backing"><i style={mask(stickerUrl(id))} /></span>}
      {fx !== "dark" && fx !== "shade" && <i className="ink-a" style={mask(fx === "solid" ? stickerUrl(id) : plateUrl(id, fx === "swap" ? "b" : "a", dots))} />}
      {fx !== "bright" && <i className="ink-b" style={mask(fx === "shade" ? stickerUrl(id) : plateUrl(id, fx === "swap" ? "a" : "b", dots))} />}
    </span>
  );
}

function PicView({
  pic, dots, selected, landing, editable, onPointerDown, onPick,
}: {
  pic: Pic;
  dots: string;
  selected?: boolean;
  landing?: boolean;
  editable?: boolean;
  onPointerDown?: (e: RPointerEvent<HTMLDivElement>) => void;
  onPick?: () => void;
}) {
  const st = getSticker(pic.id);
  if (!st) return null;
  return (
    <div
      className={`pic pic-${pic.fx}${selected ? " is-selected" : ""}${landing ? " is-landing" : ""}`}
      style={{
        left: `${pic.x}%`,
        top: `${pic.y}%`,
        width: `${pic.s}%`,
        transform: `translate(-50%, -50%) rotate(${pic.r}deg)`,
      }}
      onPointerDown={onPointerDown}
      onKeyDown={onPick ? (e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        onPick();
      } : undefined}
      role={editable ? "button" : "img"}
      tabIndex={editable ? 0 : undefined}
      aria-pressed={editable ? !!selected : undefined}
      aria-label={editable ? `${st.label} picture` : st.label}
    >
      <Print id={pic.id} dots={dots} fx={pic.fx} flip={pic.flip} />
    </div>
  );
}
