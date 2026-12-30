"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { tidy, typedHtml } from "@/lib/caret";

const span = (el: HTMLElement): [number, number] => {
  const s = window.getSelection();
  if (!s?.rangeCount || !el.contains(s.anchorNode)) return [0, 0];
  const r = s.getRangeAt(0), before = document.createRange();
  before.setStart(el, 0);
  before.setEnd(r.startContainer, r.startOffset);
  const from = before.toString().length;
  return [from, from + r.toString().length];
};

const place = (el: HTMLElement, at: number) => {
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let node = walk.nextNode() as Text | null, last: Text | null = null, left = at;
  while (node) {
    // after a line break the caret belongs to the start of the next piece
    if (left < node.length || (left === node.length && !node.data.endsWith("\n"))) break;
    left -= node.length;
    last = node;
    node = walk.nextNode() as Text | null;
  }
  const s = window.getSelection();
  if (node) s?.collapse(node, left);
  else if (el.lastElementChild?.firstChild?.nodeName === "BR") s?.collapse(el.lastElementChild, 0);
  else if (last) s?.collapse(last, last.length);
};

const draw = (el: HTMLElement, text: string, at: number | null) => {
  const html = typedHtml(text);
  if (el.innerHTML === html) return;
  el.innerHTML = html;
  if (at !== null) place(el, Math.min(at, text.length));
};

// Invisible words lying exactly over the printed ones. You type into these and the note prints what they say.
export function TypeOn({ value, max, onChange }: { value: string; max: number; onChange: (v: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const composing = useRef(false); // an accent or a Japanese word half typed: leave the browser's text alone

  const take = (raw: string, at: number) => {
    const text = tidy(raw).slice(0, max);
    draw(ref.current!, text, tidy(raw.slice(0, at)).length);
    onChange(text);
  };

  useLayoutEffect(() => {
    const el = ref.current!;
    if (!composing.current) draw(el, tidy(value), document.activeElement === el ? span(el)[0] : null);
  }, [value]);

  useEffect(() => {
    const el = ref.current!;
    const before = (e: InputEvent) => {
      if (e.inputType.startsWith("history")) { e.preventDefault(); return; } // the editor has its own undo
      if (e.inputType === "insertFromDrop") { e.preventDefault(); return; }
      // browsers turn line breaks into tags that would get lost, so put those in ourselves
      const enter = e.inputType === "insertLineBreak" || e.inputType === "insertParagraph";
      const text = enter ? "\n" : (e.data ?? e.dataTransfer?.getData("text/plain") ?? "").replace(/\r\n?/g, "\n");
      if (!text.includes("\n") || composing.current) return;
      e.preventDefault();
      const [from, to] = span(el), was = el.textContent ?? "";
      take(was.slice(0, from) + text + was.slice(to), from + text.length);
    };
    el.addEventListener("beforeinput", before);
    return () => el.removeEventListener("beforeinput", before);
  });

  const read = () => take(ref.current!.textContent ?? "", span(ref.current!)[0]);
  return (
    <div ref={ref} className="note-words typing" contentEditable="plaintext-only" suppressContentEditableWarning
      role="textbox" aria-multiline="true" aria-label="Message" aria-placeholder="Write your message here"
      data-empty={value ? undefined : ""}
      onInput={() => { if (!composing.current) read(); }}
      onCompositionStart={() => { composing.current = true; }}
      onCompositionEnd={() => { composing.current = false; read(); }}
      onBlur={() => { if (value !== value.trimEnd()) onChange(value.trimEnd()); }}
      onKeyDown={(e) => { if (e.key === "Escape") e.currentTarget.blur(); }} />
  );
}
