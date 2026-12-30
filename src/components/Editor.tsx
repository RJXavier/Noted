"use client";

import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import {
  ALIGNS, BORDERS, BRIGHTS, DARKS, DEFAULT_NOTE, DOTS, EFFECTS, FILLS, FONTS, HEADS, HEAD_INKS, HEAD_SIZES, Hex, LAYOUTS, LEADS,
  MAX_HEAD, MAX_MSG, MAX_PICS, Note, OCCASIONS, OPENINGS, PAPERS, Pic, SHAPES, SIZES, TEXTURES, WAYS,
  brightOf, darkOf, decodeNote, editKey, encodeNote, headline, opensAt, paperOf,
} from "@/lib/note";
import { CATEGORIES, Category, STICKERS, getSticker, isSticker } from "@/lib/stickers";
import { DESIGNS, Look, MOODS, newInks, surprise } from "@/lib/designs";
import { NoteCard, Print, inkVars } from "./NoteCard";
import { KeepButtons } from "./KeepButtons";
import { QrCode } from "./QrCode";
import { TypeOn } from "./TypeOn";
import { Saved, loadNotes, newId, removeNote, replyTo, saveNote } from "@/lib/shelf";

const TABS = [
  { id: "words", label: "Words" },
  { id: "looks", label: "Designs" },
  { id: "inks", label: "Inks" },
  { id: "pics", label: "Pictures" },
  { id: "shapes", label: "Shapes" },
  { id: "paper", label: "Paper" },
  { id: "type", label: "Lettering" },
  { id: "layout", label: "Layout" },
  { id: "open", label: "Opening" },
] as const;
type Tab = (typeof TABS)[number]["id"];

const STARTERS: Record<string, string[]> = {
  love: ["I don't say it enough, but…", "I still think about the day we…", "You do this thing where you…"],
  thanks: ["I never properly thanked you for…", "You probably don't know this, but you helped me when…", "I couldn't have done it without your…"],
  birthday: ["Cake is on me this year.", "I still laugh about your birthday when…", "I got you something. You'll have to wait until…"],
  thinking: ["No need to reply. I just wanted to say…", "I walked past our old place and…", "I heard about what happened, and…"],
  sorry: ["I was wrong about…", "I should have told you that…", "I'm sorry I missed…"],
  congrats: ["I knew you'd get it.", "I told everyone at work about…", "Drinks are on me when…"],
  anniv: ["I'd still pick you.", "Do you remember when we…", "Same restaurant as last year?"],
  missyou: ["I keep saving things up to tell you.", "The first thing we're doing when you're back is…", "Your chair is still where you left it."],
  getwell: ["Everyone's asking after you.", "I'm bringing soup on…", "Don't even think about work until…"],
  luck: ["You've done the hard part already.", "Ring me the second it's over.", "I'll be thinking of you at…"],
  wedding: ["I cried before you even got to the front.", "My one piece of advice for you both:", "Thank you for letting me be there when…"],
  baby: ["We couldn't wait to meet you.", "You have your mum's…", "One day I'll tell you about…"],
  home: ["I'm coming to help you unpack on…", "First thing to do in the new place:", "Which room is mine?"],
  bye: ["Work won't be the same without you.", "Send me your new address.", "Before you go, I wanted to say…"],
  holiday: ["Save me a seat for…", "I'm bringing the pudding.", "I wish I could be there for…"],
  newyear: ["This year we're finally going to…", "The best thing about last year was…", "Let's see more of each other. How about…"],
  just: ["I just wanted to say…", "Something reminded me of you today:", "Do you remember when…"],
};

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export default function Editor() {
  const [note, setNote] = useState<Note>(DEFAULT_NOTE);
  const [tab, setTab] = useState<Tab>("looks");
  const [sel, setSel] = useState<number | null>(null);
  const [snap, setSnap] = useState(false);
  const [cat, setCat] = useState<Category>("love");
  const [query, setQuery] = useState("");
  const [mood, setMood] = useState("all");
  const [justAdded, setJustAdded] = useState<number | null>(null);
  const [link, setLink] = useState("");
  const [copied, setCopied] = useState(false);
  const [starter, setStarter] = useState(0);
  const [asked, setAsked] = useState(false); // Send was pressed before the note was finished
  const noteRef = useRef<HTMLDivElement>(null);
  const id = useRef("");
  const stored = useRef<Note>(DEFAULT_NOTE); // what this browser already has, so opening a note doesn't count as changing it
  const [shelf, setShelf] = useState<Saved[] | null>(null); // the list of kept notes, while it's open
  const [binned, setBinned] = useState<Saved | null>(null);
  const [unsaved, setUnsaved] = useState(false);
  const warned = useRef(false);
  const current = useRef(note);
  const [past, setPast] = useState<Note[]>([]);
  const lastEdit = useRef({ key: "", at: 0 });
  const undoRef = useRef<HTMLButtonElement>(null);
  const pickedRef = useRef<HTMLDivElement>(null);
  const shopRef = useRef<HTMLElement>(null);
  const [onNote, setOnNote] = useState(false); // is there room to type on the note itself? If not, there is a box for it
  const readyRef = useRef<HTMLDivElement>(null);
  const shelfRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1121px)");
    const probe = document.createElement("div");
    try { probe.contentEditable = "plaintext-only"; } catch {}
    const look = () => setOnNote(wide.matches && probe.contentEditable === "plaintext-only");
    look();
    wide.addEventListener("change", look);
    return () => wide.removeEventListener("change", look);
  }, []);

  const show = (t: Tab) => { setTab(t); setShelf(null); setLink(""); if (t !== "pics") setSel(null); };
  const write = (what: "head" | "msg") => {
    const typing = what === "msg" && onNote;
    if (!typing) show("words");
    window.setTimeout(() => {
      const el = shopRef.current?.querySelector<HTMLElement>(typing ? ".typing" : `[name=${what}]`);
      el?.focus();
      if (typing && el) window.getSelection()?.selectAllChildren(el);
      if (typing) window.getSelection()?.collapseToEnd();
    });
  };

  const openNote = useCallback((s: Saved) => {
    id.current = s.id;
    stored.current = current.current = s.note;
    lastEdit.current = { key: "", at: 0 };
    setNote(s.note);
    setPast([]);
    setSel(null);
    setLink("");
    setShelf(null);
  }, []);
  const startNote = useCallback(() => openNote({ id: newId(), at: 0, note: DEFAULT_NOTE }), [openNote]);

  // pick up where they left off, or start the reply they asked for
  useEffect(() => {
    const got = window.location.hash.startsWith("#reply-") && decodeNote(window.location.hash.slice(7), isSticker);
    if (got) {
      saveNote({ id: newId(), at: Date.now(), note: replyTo(got) });
      window.history.replaceState(null, "", window.location.pathname);
    }
    const [newest] = loadNotes();
    if (newest) openNote(newest);
    else startNote();
  }, [openNote, startNote]);
  useEffect(() => {
    if (note === stored.current) return;
    stored.current = note;
    const failed = !saveNote({ id: id.current, at: Date.now(), note });
    // a second redraw per letter makes React give up during fast typing, so only when the answer changes
    if (failed !== warned.current) setUnsaved((warned.current = failed));
  }, [note]);

  const bin = (s: Saved) => {
    removeNote(s.id);
    setBinned(s);
    const left = loadNotes();
    if (s.id === id.current) startNote(); // closes the list, so put it back
    setShelf(left);
  };

  // every change to the note goes through here so it can be undone
  const edit = useCallback((change: (n: Note) => Note) => {
    const prev = current.current;
    const next = change(prev);
    const key = editKey(prev, next);
    if (key === null) return;
    const now = Date.now();
    const fresh = !key || key !== lastEdit.current.key || now - lastEdit.current.at > 800;
    // fast typing is still undone a few words at a time, never a whole message at once
    setPast((p) => (fresh || Math.abs(next.msg.length - (p.at(-1)?.msg.length ?? 0)) > 20 ? [...p.slice(-99), prev] : p));
    lastEdit.current = { key, at: now };
    current.current = next;
    setNote(next);
    setLink("");
  }, []);
  const undo = useCallback(() => {
    const prev = past.at(-1);
    if (!prev) return;
    setPast(past.slice(0, -1));
    lastEdit.current = { key: "", at: 0 };
    current.current = prev;
    setNote(prev);
    setLink("");
    setSel(null);
  }, [past]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.shiftKey || e.key.toLowerCase() !== "z") return;
      // text boxes keep the browser's own undo
      if (e.target instanceof Element && e.target.closest("textarea, select, input:not([type=range], [type=checkbox])")) return;
      e.preventDefault();
      undo();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [undo]);

  const set = useCallback(<K extends keyof Note>(k: K, v: Note[K]) => edit((n) => ({ ...n, [k]: v })), [edit]);
  const setPic = useCallback((i: number, patch: Partial<Pic>) =>
    edit((n) => ({ ...n, pics: n.pics.map((p, j) => (j === i ? { ...p, ...patch } : p)) })), [edit]);
  const wear = (look: Look) => { edit((n) => ({ ...n, ...look })); setSel(null); };

  const snapXY = useCallback((x: number, y: number) =>
    snap ? [Math.round(x / 5) * 5, Math.round(y / 4) * 4] : [x, y], [snap]);

  // ---- pictures ----
  const addPic = (id: string, at?: { x: number; y: number }) => {
    if (note.pics.length >= MAX_PICS) return;
    const k = note.pics.length;
    const spot = at ?? { x: [72, 28, 78, 24, 50, 66, 34][k % 7], y: [22, 70, 64, 30, 84, 44, 50][k % 7] };
    const [x, y] = snapXY(spot.x, spot.y);
    edit((n) => ({ ...n, pics: [...n.pics, { id, x, y, r: [-8, 6, -4, 10, 0][k % 5], s: 34, fx: "both" }] }));
    setSel(k);
    setJustAdded(k);
    window.setTimeout(() => setJustAdded(null), 450);
  };

  const removePic = (i: number) => {
    edit((n) => ({ ...n, pics: n.pics.filter((_, j) => j !== i) }));
    setSel(null);
    window.setTimeout(() => undoRef.current?.focus()); // the picture and its controls are gone
  };
  const duplicatePic = (i: number) => {
    if (note.pics.length >= MAX_PICS) return;
    const p = note.pics[i];
    edit((n) => ({ ...n, pics: [...n.pics, { ...p, x: clamp(p.x + 6, 0, 100), y: clamp(p.y + 5, 0, 100) }] }));
    setSel(note.pics.length);
  };
  const pickPic = (i: number) => {
    show("pics");
    setSel(i);
    window.setTimeout(() => pickedRef.current?.focus());
  };
  const putDown = () => {
    const el = noteRef.current?.querySelectorAll<HTMLElement>(".pic")[sel ?? -1];
    setSel(null);
    el?.focus();
  };
  const layer = (i: number, dir: 1 | -1) => {
    const j = i + dir;
    if (j < 0 || j >= note.pics.length) return;
    edit((n) => {
      const pics = [...n.pics];
      [pics[i], pics[j]] = [pics[j], pics[i]];
      return { ...n, pics };
    });
    setSel(j);
  };

  const onPicPointerDown = (i: number, e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    (document.activeElement as HTMLElement | null)?.blur(); // so the arrow keys move the picture
    show("pics");
    setSel(i);
    const box = noteRef.current?.getBoundingClientRect();
    if (!box) return;
    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);
    const start = note.pics[i];
    const sx = e.clientX, sy = e.clientY;
    const move = (ev: PointerEvent) => {
      const nx = clamp(start.x + ((ev.clientX - sx) / box.width) * 100, 0, 100);
      const ny = clamp(start.y + ((ev.clientY - sy) / box.height) * 100, 0, 100);
      const [x, y] = snapXY(nx, ny);
      setPic(i, { x, y });
    };
    const up = () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
  };

  // keyboard nudging for the selected picture
  useEffect(() => {
    if (sel === null) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (t instanceof Element && t.closest("input, textarea, select, [contenteditable]")) return;
      const p = note.pics[sel];
      if (!p) return;
      const step = e.shiftKey ? 5 : 1;
      const map: Record<string, () => void> = {
        ArrowLeft: () => setPic(sel, { x: clamp(p.x - step, 0, 100) }),
        ArrowRight: () => setPic(sel, { x: clamp(p.x + step, 0, 100) }),
        ArrowUp: () => setPic(sel, { y: clamp(p.y - step, 0, 100) }),
        ArrowDown: () => setPic(sel, { y: clamp(p.y + step, 0, 100) }),
        Delete: () => removePic(sel),
        Backspace: () => removePic(sel),
        Escape: putDown,
        "[": () => setPic(sel, { r: p.r - (e.shiftKey ? 1 : 15) }),
        "]": () => setPic(sel, { r: p.r + (e.shiftKey ? 1 : 15) }),
      };
      const fn = map[e.key];
      if (fn) { e.preventDefault(); fn(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const onDrop = (e: React.DragEvent) => {
    const id = e.dataTransfer.getData("text/sticker");
    const box = noteRef.current?.getBoundingClientRect();
    if (!id || !box) return;
    e.preventDefault();
    addPic(id, {
      x: clamp(((e.clientX - box.left) / box.width) * 100, 0, 100),
      y: clamp(((e.clientY - box.top) / box.height) * 100, 0, 100),
    });
  };

  // ---- send ----
  const ready = note.to.trim() && note.msg.trim() && note.from.trim();
  const missing = [!note.to.trim() && "who it's for", !note.msg.trim() && "a message", !note.from.trim() && "your name"].filter(Boolean);
  const linkFor = (n: Note) => {
    const url = new URL("n/", window.location.href);
    url.hash = encodeNote(n);
    return url.href;
  };
  const peek = link && linkFor({ ...note, on: "" }); // the same note without its date
  const seal = () => {
    if (!ready) {
      setAsked(true);
      if (note.to.trim() && !note.msg.trim()) write("msg");
      else shopRef.current?.querySelector<HTMLElement>(`[name=${note.to.trim() ? "from" : "to"}]`)?.focus();
      return;
    }
    setAsked(false);
    setSel(null);
    setLink(linkFor(note));
    setCopied(false);
    window.setTimeout(() => readyRef.current?.focus());
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(link); setCopied(true); } catch { setCopied(false); }
  };
  const canShare = typeof navigator !== "undefined" && "share" in navigator;

  const selPic = sel !== null ? note.pics[sel] : null;
  const stickers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STICKERS.filter((s) => (q ? s.label.toLowerCase().includes(q) : s.cat === cat));
  }, [cat, query]);

  const starterLine = () => {
    const list = STARTERS[note.occ];
    const line = list[starter % list.length];
    setStarter((s) => s + 1);
    set("msg", (note.msg ? note.msg.replace(/\s*$/, "") + "\n\n" + line : line).slice(0, MAX_MSG));
  };

  const auto = headline({ ...note, head: "" });
  const bright = brightOf(note), dark = darkOf(note);
  const calm = useDeferredValue(note); // the design previews catch up after typing

  // a row of choices; the pressed one is filled with ink
  const options = <K extends "how" | "tex" | "border" | "size" | "align" | "open" | "shape" | "fill" | "dots" | "hsize" | "hink" | "layout" | "lead">(k: K, list: readonly { id: Note[K]; label: string }[]) => (
    <div className="chips">
      {list.map((x) => (
        <button key={x.id} type="button" className="chip" aria-pressed={note[k] === x.id} onClick={() => set(k, x.id)}>{x.label}</button>
      ))}
    </div>
  );

  const slider = (k: "slip" | "shx" | "shy" | "shs" | "shr", label: string, min: number, max: number, step = 1) => (
    <label className="block"><span>{label}</span>
      <input type="range" min={min} max={max} step={step} value={note[k]} onChange={(e) => set(k, +e.target.value)} />
    </label>
  );
  const mixOwn = (k: "bright" | "dark" | "paper", color: string) => (
    <>
      <i style={{ backgroundColor: color }} />Your own
      <input type="color" className="sr" value={color.toLowerCase()} aria-label={`Mix your own ${k === "paper" ? "paper" : `${k} ink`}`} onChange={(e) => set(k, e.target.value as Hex)} />
    </>
  );
  const faces = (k: "font" | "hfont", list: readonly { id: string; label: string; cssVar: string; scale?: number }[]) => (
    <div className="fonts">
      {list.map((f) => (
        <button key={f.id} type="button" className="chip" aria-pressed={note[k] === f.id} onClick={() => edit((n) => ({ ...n, [k]: f.id }))}
          style={{ fontFamily: `var(${f.cssVar})`, fontSize: `${1.1 * (f.scale ?? 1.1)}rem`, fontWeight: k === "hfont" ? 400 : undefined }}>{f.label}</button>
      ))}
    </div>
  );

  return (
    <main className="shop" style={inkVars(note)} ref={shopRef}>
      <header className="top">
        <h1 className="logo">Noted</h1>
        <p className="say">
          <select value={note.occ} aria-label="What's it for?" onChange={(e) => set("occ", e.target.value as Note["occ"])}>
            {OCCASIONS.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
          </select>
          <label>for <input name="to" value={note.to} maxLength={60} size={Math.max(5, note.to.length)} placeholder="Nan" autoComplete="off" aria-label="Who it's for" onChange={(e) => set("to", e.target.value)} /></label>
          <label>from <input name="from" value={note.from} maxLength={60} size={Math.max(8, note.from.length)} placeholder="your name" autoComplete="off" aria-label="Your name" onChange={(e) => set("from", e.target.value)} /></label>
        </p>
      </header>

      <div className="tools" role="tablist" aria-label="Design">
        {TABS.map((x) => (
          <button key={x.id} id={`tab-${x.id}`} role="tab" type="button" aria-selected={!shelf && !link && tab === x.id} aria-controls="panel" onClick={() => show(x.id)}>{x.label}</button>
        ))}
      </div>

      <section className="bed" aria-label="Your note"
        onDragOver={(e) => { if (e.dataTransfer.types.includes("text/sticker")) e.preventDefault(); }}
        onDrop={onDrop}>
        <div className="sheet">
          <NoteCard
            ref={noteRef}
            note={note}
            editable
            selected={sel}
            showGrid={snap && sel !== null}
            onPicPointerDown={onPicPointerDown}
            onPicPick={pickPic}
            landing={justAdded}
            onBackgroundPointerDown={() => setSel(null)}
            onWords={write}
            typing={onNote && <TypeOn value={note.msg} max={MAX_MSG} onChange={(v) => set("msg", v)} />}
          />
        </div>
      </section>

      <section className="strip" aria-label="Choices">
        <div className="strip-top">
          <button type="button" className="link" aria-pressed={!!shelf} onClick={() => { setBinned(null); setShelf(shelf ? null : loadNotes()); window.setTimeout(() => shelfRef.current?.focus()); }}>My notes</button>
          <button ref={undoRef} type="button" className="link" onClick={undo} disabled={!past.length} title="Undo (Ctrl+Z)">Undo</button>
        </div>
        {shelf ? (
          <div className="shelf" ref={shelfRef} tabIndex={-1} role="group" aria-label="My notes">
            <div className="picked-head"><h2>My notes</h2><button type="button" className="btn" onClick={() => setShelf(null)}>Close</button></div>
            <button type="button" className="btn btn-ink" onClick={startNote}>New note</button>
            {binned && <p role="status">Deleted. <button type="button" className="link" onClick={() => { saveNote(binned); setBinned(null); setShelf(loadNotes()); }}>Put it back</button></p>}
            {!shelf.length && <p>Notes you write are kept here, in this browser only.</p>}
            <ul>
              {shelf.map((s) => (
                <li key={s.id}>
                  <div inert><NoteCard note={s.note} /></div>
                  <div>
                    <strong>{headline(s.note).dark} {headline(s.note).bright}</strong>
                    <span>{s.id === id.current ? "Open now" : new Date(s.at).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" })}</span>
                    <div className="chips">
                      <button type="button" className="link" onClick={() => openNote(s)}>Open</button>
                      <button type="button" className="link" onClick={() => { const copy = { id: newId(), at: Date.now(), note: { ...s.note, on: "" } }; saveNote(copy); openNote(copy); }}>Copy</button>
                      <button type="button" className="link" onClick={() => bin(s)}>Delete</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : link ? (
          <div className="ready" ref={readyRef} tabIndex={-1} role="group" aria-label="Your note is ready">
            <h2>Your link is ready</h2>
            <p>Send this link to {note.to}. Anyone who has it can read the note, and it can&apos;t be changed once sent.</p>
            <input readOnly value={link} onFocus={(e) => e.target.select()} aria-label="Your note's link" />
            <button type="button" className="go" onClick={copy}>{copied ? "Copied" : "Copy link"}</button>
            <div className="row">
              <a className="btn" href={peek} target="_blank" rel="noopener">See it open</a>
              {canShare && <button type="button" className="btn" onClick={() => navigator.share({ title: `A note for ${note.to}`, url: link }).catch(() => {})}>Share</button>}
            </div>
            {note.on && <p>{note.to} can open it from {opensAt(note.on)?.toLocaleDateString(undefined, { day: "numeric", month: "long" })}. &quot;See it open&quot; skips the wait for you.</p>}
            <QrCode url={link} to={note.to} />
            <button type="button" className="link" onClick={() => setLink("")}>Keep designing</button>
          </div>
        ) : (
            <div className="panel" id="panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
              {tab === "words" && (
                <>
                  <label className="field"><span>Headline</span>
                    <input name="head" value={note.head} maxLength={MAX_HEAD} placeholder={`${auto.dark} ${auto.bright}`} autoComplete="off" onChange={(e) => set("head", e.target.value)} />
                  </label>
                  <div className="field">
                    <label htmlFor="msg">Message</label>
                    {onNote ? <p id="msg">Type it straight onto the note.</p>
                      : <textarea id="msg" name="msg" value={note.msg} maxLength={MAX_MSG} placeholder="Write your message here" onChange={(e) => set("msg", e.target.value)} />}
                    <p className="under"><button type="button" className="link" onClick={starterLine}>Give me a first line</button><span>{note.msg.length}/{MAX_MSG}</span></p>
                  </div>
                  <label className="field"><span>Sign-off</span>
                    <input name="sign" value={note.sign} maxLength={MAX_HEAD} placeholder="All my love," autoComplete="off" onChange={(e) => set("sign", e.target.value)} />
                  </label>
                </>
              )}

              {tab === "looks" && (
                <>
                  <div className="grid2">
                    <button type="button" className="btn" onClick={() => wear(surprise())}>Surprise me</button>
                    <button type="button" className="btn" onClick={() => edit((n) => ({ ...n, ...newInks() }))}>New colours</button>
                  </div>
                  <div className="chips" role="group" aria-label="Moods">
                    {[{ id: "all", label: "All" }, ...MOODS].map((m) => (
                      <button key={m.id} type="button" className="chip" aria-pressed={mood === m.id} onClick={() => setMood(m.id)}>{m.label}</button>
                    ))}
                  </div>
                  <div className="looks">
                    {DESIGNS.filter((d) => mood === "all" || d.mood === mood).map((d) => (
                      <div key={d.id} className="look">
                        <div inert><NoteCard note={{ ...calm, ...d.look, msg: calm.msg || "Your words go here." }} /></div>
                        <button type="button" onClick={() => wear(d.look)}>{d.label}</button>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {tab === "inks" && (
                <>
                  {([["bright", "Bright ink", BRIGHTS, bright], ["dark", "Dark ink", DARKS, dark]] as const).map(([k, label, list, now]) => (
                    <fieldset key={k}>
                      <legend>{label}: {note[k][0] === "#" ? "your own" : now.label.toLowerCase()}</legend>
                      <div className="inks">
                        {list.map((x) => (
                          <button key={x.id} type="button" aria-label={x.label} title={x.label} aria-pressed={note[k] === x.id} onClick={() => edit((n) => ({ ...n, [k]: x.id }))}><i style={{ backgroundColor: x.color }} /></button>
                        ))}
                      </div>
                      <label className="mix" data-on={note[k][0] === "#" || undefined}>{mixOwn(k, now.color)}</label>
                    </fieldset>
                  ))}
                  <label className="block"><span>Wobble</span><small>How far apart the two inks print</small>
                    <input type="range" min={0} max={10} value={note.slip} onChange={(e) => set("slip", +e.target.value)} />
                  </label>
                  <fieldset><legend>Picture print</legend>{options("dots", DOTS)}</fieldset>
                </>
              )}

              {tab === "shapes" && (
                <>
                  <fieldset>
                    <legend>Big shape</legend>
                    <div className="shapes">
                      {SHAPES.map((s) => (
                        <button key={s.id} type="button" aria-pressed={note.shape === s.id} onClick={() => edit((n) => ({ ...n, shape: s.id, shx: 0, shy: 0, shs: 100, shr: 0 }))}>
                          <span className="shape-art"><span className="note-shape" data-shape={s.id} data-fill={note.fill}><i /></span></span>{s.label}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  {note.shape !== "none" && (
                    <>
                      {!["stripes", "checks", "zigzag", "polka"].includes(note.shape) && <fieldset><legend>Fill</legend>{options("fill", FILLS)}</fieldset>}
                      {slider("shs", "Size", 20, 200, 5)}
                      {slider("shx", "Left and right", -60, 60)}
                      {slider("shy", "Up and down", -60, 60)}
                      {slider("shr", "Turn", -180, 180, 5)}
                    </>
                  )}
                </>
              )}

              {tab === "pics" && (selPic ? (
                <div className="picked" ref={pickedRef} tabIndex={-1} role="group" aria-label={`${getSticker(selPic.id)?.label} picture`}>
                  <div className="picked-head"><h2>{getSticker(selPic.id)?.label}</h2><button type="button" className="btn" onClick={putDown}>Done</button></div>
                  <fieldset><legend>Print it in</legend>
                    <div className="chips">
                      {EFFECTS.map((fx) => (
                        <button key={fx.id} type="button" className="chip" aria-pressed={selPic.fx === fx.id} onClick={() => setPic(sel!, { fx: fx.id })}>{fx.label}</button>
                      ))}
                    </div>
                  </fieldset>
                  <label className="block"><span>Size</span>
                    <input type="range" min={8} max={90} value={selPic.s} onChange={(e) => setPic(sel!, { s: +e.target.value })} />
                  </label>
                  <label className="block"><span>Turn</span>
                    <input type="range" min={-180} max={180} step={5} value={selPic.r} onChange={(e) => setPic(sel!, { r: +e.target.value })} />
                  </label>
                  <div className="grid2">
                    <button type="button" className="btn" onClick={() => layer(sel!, -1)} disabled={sel === 0}>Send back</button>
                    <button type="button" className="btn" onClick={() => layer(sel!, 1)} disabled={sel === note.pics.length - 1}>Bring forward</button>
                    <button type="button" className="btn" onClick={() => duplicatePic(sel!)} disabled={note.pics.length >= MAX_PICS}>Duplicate</button>
                    <button type="button" className="btn" onClick={() => setPic(sel!, { flip: !selPic.flip })}>Flip</button>
                    <button type="button" className="btn" onClick={() => setPic(sel!, { x: 50 })}>Centre</button>
                    <button type="button" className="btn" onClick={() => removePic(sel!)}>Remove</button>
                  </div>
                  <p>Drag it on the note. Arrow keys nudge it, [ and ] turn it.</p>
                </div>
              ) : (
                <>
                  <input type="search" className="find" value={query} placeholder={`Find one of ${STICKERS.length} pictures`} aria-label="Find a picture" onChange={(e) => setQuery(e.target.value)} />
                  <div className="chips" role="group" aria-label="Picture sets">
                    {CATEGORIES.map((c) => (
                      <button key={c.id} type="button" className="chip" aria-pressed={!query.trim() && cat === c.id} onClick={() => { setCat(c.id); setQuery(""); }}>{c.label}</button>
                    ))}
                  </div>
                  <div className="pics">
                    {stickers.map((s) => (
                      <button key={s.id} type="button" title={`Add ${s.label}`} aria-label={`Add ${s.label}`}
                        draggable onDragStart={(e) => e.dataTransfer.setData("text/sticker", s.id)}
                        onClick={() => addPic(s.id)} disabled={note.pics.length >= MAX_PICS}>
                        <Print id={s.id} dots={note.dots} />
                      </button>
                    ))}
                  </div>
                  <p>
                    {!stickers.length ? `No picture called "${query.trim()}".` : note.pics.length >= MAX_PICS
                      ? `That's the limit of ${MAX_PICS} pictures.`
                      : `Press a picture to add it, or drag it across. ${note.pics.length} of ${MAX_PICS} used.`}
                  </p>
                  <label className="check"><input type="checkbox" checked={snap} onChange={(e) => setSnap(e.target.checked)} /> Snap to a grid</label>
                </>
              ))}

              {tab === "paper" && (
                <>
                  <fieldset>
                    <legend>Colour</legend>
                    <div className="papers">
                      {PAPERS.map((p) => (
                        <button key={p.id} type="button" aria-pressed={note.paper === p.id} onClick={() => set("paper", p.id)}><i style={{ backgroundColor: p.bg }} />{p.label}</button>
                      ))}
                      <label data-on={note.paper[0] === "#" || undefined}>{mixOwn("paper", paperOf(note).bg)}</label>
                    </div>
                  </fieldset>
                  <fieldset><legend>Surface</legend>{options("tex", TEXTURES)}</fieldset>
                </>
              )}

              {tab === "layout" && (
                <>
                  <fieldset><legend>Where the words go</legend>{options("layout", LAYOUTS)}</fieldset>
                  <fieldset><legend>Line up</legend>{options("align", ALIGNS)}</fieldset>
                  <fieldset><legend>Edge</legend>{options("border", BORDERS)}</fieldset>
                </>
              )}

              {tab === "type" && (
                <>
                  <fieldset><legend>Headline</legend>{faces("hfont", HEADS)}</fieldset>
                  <fieldset><legend>Headline size</legend>{options("hsize", HEAD_SIZES)}</fieldset>
                  <fieldset><legend>Headline ink</legend>{options("hink", HEAD_INKS)}</fieldset>
                  <fieldset><legend>Message</legend>{faces("font", FONTS)}</fieldset>
                  <fieldset><legend>Message size</legend>{options("size", SIZES)}</fieldset>
                  <fieldset><legend>Line spacing</legend>{options("lead", LEADS)}</fieldset>
                </>
              )}

              {tab === "open" && (
                <>
                  <p>{note.to.trim() || "They"} will be told &quot;You&apos;ve been Noted!&quot;, then open your note.</p>
                  <fieldset><legend>How it opens</legend>{options("how", WAYS)}</fieldset>
                  <label className="field"><span>Keep it shut until</span>
                    <input type="date" value={note.on} min={today()} onChange={(e) => set("on", e.target.value)} />
                    <small>They&apos;ll see a countdown. It&apos;s a surprise, not a lock: someone technical could read it early.</small>
                  </label>
                  <fieldset><legend>What comes with it</legend>{options("open", OPENINGS)}</fieldset>
                </>
              )}
            </div>
        )}

        <div className="out">
          {unsaved && <p className="fault" role="alert">This browser isn&apos;t keeping your notes. Send a link before you leave.</p>}
          <div className="keep"><KeepButtons noteRef={noteRef} note={note} /></div>
          <p className="needs" role="status">{!link && !shelf && asked && !ready ? `Still needs ${missing.join(", ").replace(/, ([^,]*)$/, " and $1")}.` : ""}</p>
          {!link && !shelf && <button type="button" className="go" onClick={seal}>Send it</button>}
        </div>
      </section>
    </main>
  );
}
